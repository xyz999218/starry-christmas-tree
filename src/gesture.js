import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { HandGestureMapper } from './gesture-mapping.js';
import { pickRightHand } from './handedness.js';

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

// 30 fps gives the gesture mapper fresh landmarks without forcing the browser
// to run a full model inference on every 60 fps render frame. The interval is
// raised automatically when a device/delegate needs more time per inference.
const GPU_INTERVAL_MS = 30;
const CPU_INTERVAL_MS = 55;

function errorWithCode(message, code) {
  const error = new Error(message);
  error.code = code;
  return error;
}

export function describeCameraError(error) {
  if (!error) return '摄像头暂时无法使用，请稍后再试。';
  if (error.code === 'gesture-model') {
    return '手势模型没有加载成功，请刷新页面再试，或先用下方按钮和拖动来操作。';
  }
  if (error.code === 'camera-unsupported') {
    return '这个浏览器不支持调用摄像头，请换用较新的 Edge 或 Chrome。';
  }
  switch (error.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return '摄像头权限没有开启。允许浏览器使用摄像头后再试一次。';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return '没有找到可用的摄像头。';
    case 'NotReadableError':
    case 'TrackStartError':
      return '摄像头正被其他程序占用，关掉它后再试一次。';
    case 'OverconstrainedError':
      return '摄像头不支持当前分辨率，换一个摄像头试试。';
    case 'AbortError':
      return '摄像头启动被中断了，再试一次。';
    default:
      return '摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。';
  }
}

/**
 * Owns the webcam stream, the MediaPipe hand model and the landmark preview.
 * It never uploads anything: every frame is processed locally in this tab.
 */
export class CameraGestureController {
  constructor({ video, canvas, onFrame, onPhase, onVideoSize, onError }) {
    this.video = video;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onFrame = onFrame || (() => {});
    this.onPhase = onPhase || (() => {});
    this.onVideoSize = onVideoSize || (() => {});
    this.onError = onError || (() => {});

    this.mapper = new HandGestureMapper();
    this.running = false;
    this.starting = false;
    this.phase = 'idle';
    this.stream = null;
    this.model = null;
    this.vision = null;
    this.delegate = null;
    this.modelPromise = null;
    this.recovering = false;
    this.startPromise = null;
    this.session = 0;
    this.lastDetectAt = 0;
    this.lastInferenceMs = 0;
    this.detectIntervalMs = GPU_INTERVAL_MS;
    this.lastVideoTime = -1;
    this.lastMapAt = 0;
    this.lastHandPresent = false;
    this.hasDrawn = false;
    this.videoWidth = 0;
    this.videoHeight = 0;
    /** Off in this app: the camera is watched silently in the background. */
    this.previewEnabled = true;
    this.handedness = 'right';

    this._onVideoMetadata = this.handleVideoMetadata.bind(this);
    this.video.addEventListener('loadedmetadata', this._onVideoMetadata);
  }

  get active() {
    return this.running;
  }

  handleVideoMetadata() {
    const width = this.video.videoWidth || 640;
    const height = this.video.videoHeight || 480;
    if (width === this.videoWidth && height === this.videoHeight) return;
    this.videoWidth = width;
    this.videoHeight = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.onVideoSize(width, height);
  }

  async createModel(delegate) {
    const options = {
      baseOptions: {
        modelAssetPath: new URL('models/hand_landmarker.task', document.baseURI).href,
        delegate,
      },
      runningMode: 'VIDEO',
      // Detect both hands so the right hand still wins if the left is visible.
      numHands: 2,
      // Slightly stricter than the defaults: false hands from a busy webcam
      // background were briefly driving the scene, causing gesture jumps.
      minHandDetectionConfidence: 0.6,
      minHandPresenceConfidence: 0.6,
      minTrackingConfidence: 0.6,
    };
    return HandLandmarker.createFromOptions(this.vision, options);
  }

  prepareModel() {
    if (this.model) return Promise.resolve(this.model);
    if (this.modelPromise) return this.modelPromise;

    this.modelPromise = (async () => {
      try {
        if (!this.vision) {
          const wasmPath = new URL('mediapipe/wasm/', document.baseURI).href;
          this.vision = await FilesetResolver.forVisionTasks(wasmPath);
        }
        try {
          this.model = await this.createModel('GPU');
          this.delegate = 'GPU';
        } catch (gpuError) {
          // WebGL acceleration is not available everywhere; the CPU (WASM)
          // delegate is slower but just as accurate.
          this.model = await this.createModel('CPU');
          this.delegate = 'CPU';
        }
        return this.model;
      } catch (error) {
        this.modelPromise = null;
        throw errorWithCode(error?.message || 'gesture model failed', 'gesture-model');
      }
    })();

    return this.modelPromise;
  }

  async recoverToCpu() {
    if (this.recovering || this.delegate === 'CPU' || !this.vision) return;
    this.recovering = true;
    const sessionAtStart = this.session;
    try {
      const next = await this.createModel('CPU');
      if (sessionAtStart !== this.session) {
        next.close?.();
        return;
      }
      const previous = this.model;
      this.model = next;
      this.delegate = 'CPU';
      previous?.close?.();
      this.mapper.reset();
      this.lastDetectAt = 0;
      this.detectIntervalMs = CPU_INTERVAL_MS;
    } catch (error) {
      if (sessionAtStart === this.session) {
        this.onError(errorWithCode(error?.message || 'gesture model failed', 'gesture-model'));
      }
    } finally {
      this.recovering = false;
    }
  }

  async start() {
    if (this.running) return;
    if (this.starting && this.startPromise) return this.startPromise;

    this.session += 1;
    const session = this.session;
    this.starting = true;
    this.phase = 'requesting';
    this.onPhase('requesting');

    this.startPromise = (async () => {
      let stream = null;
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw errorWithCode('getUserMedia unavailable', 'camera-unsupported');
        }
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: 'user',
            width: { ideal: 640 },
            height: { ideal: 480 },
            frameRate: { ideal: 30, max: 30 },
          },
        });
        if (session !== this.session) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        this.stream = stream;
        this.video.srcObject = stream;
        this.video.muted = true;
        this.video.playsInline = true;
        await this.video.play();
        if (session !== this.session) return;

        this.phase = 'loading';
        this.onPhase('loading');
        await this.prepareModel();
        if (session !== this.session) return;

        this.mapper.reset();
        this.lastDetectAt = 0;
        this.detectIntervalMs = this.delegate === 'CPU' ? CPU_INTERVAL_MS : GPU_INTERVAL_MS;
        this.lastInferenceMs = 0;
        this.lastVideoTime = -1;
        this.lastMapAt = 0;
        this.lastHandPresent = false;
        this.hasDrawn = false;
        this.running = true;
        this.starting = false;
        this.phase = 'active';
        this.onPhase('active');
      } catch (error) {
        stream?.getTracks?.().forEach((track) => track.stop());
        if (this.stream === stream) this.stream = null;
        if (this.video.srcObject === stream) this.video.srcObject = null;
        if (session === this.session) {
          this.starting = false;
          this.phase = 'error';
          this.onPhase('error', error);
          throw error;
        }
      } finally {
        if (session === this.session) this.startPromise = null;
      }
    })();

    return this.startPromise;
  }

  stop() {
    this.session += 1;
    this.running = false;
    this.starting = false;
    this.startPromise = null;
    this.phase = 'stopped';
    this.mapper.reset();
    this.stream?.getTracks?.().forEach((track) => track.stop());
    this.stream = null;
    this.video.srcObject = null;
    this.clearOverlay();
    this.onPhase('stopped');
  }

  clearOverlay() {
    if (!this.ctx || !this.canvas.width || !this.canvas.height) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.lastHandPresent = false;
    this.hasDrawn = false;
  }

  setPreviewEnabled(enabled) {
    this.previewEnabled = Boolean(enabled);
    if (!this.previewEnabled) this.clearOverlay();
  }

  update(now) {
    if (!this.running || this.recovering || !this.model) return;
    const video = this.video;
    if (video.readyState < 2 || video.videoWidth === 0) return;
    if (now - this.lastDetectAt < this.detectIntervalMs) return;
    this.lastDetectAt = now;
    if (video.currentTime === this.lastVideoTime) return;
    this.lastVideoTime = video.currentTime;

    let results;
    const inferenceStarted = performance.now();
    try {
      results = this.model.detectForVideo(video, now);
    } catch (error) {
      // GPU delegate can fail on some drivers. Switch to WASM once and retry.
      if (this.delegate === 'GPU') this.recoverToCpu();
      return;
    }
    const inferenceCost = performance.now() - inferenceStarted;
    this.lastInferenceMs = inferenceCost;
    const floor = this.delegate === 'CPU' ? CPU_INTERVAL_MS : GPU_INTERVAL_MS;
    // Leave breathing room for rendering. A slow GPU/CPU gets a lower landmark
    // rate instead of stalling every animation frame and accumulating lag.
    const adaptive = Math.max(floor, inferenceCost * (this.delegate === 'CPU' ? 1.7 : 1.25));
    this.detectIntervalMs = Math.min(140, Math.max(floor, adaptive));

    // Only the user's right hand is allowed to drive the scene. If only the
    // left hand is in view, the mapper receives null and every gesture stops.
    const landmarks = pickRightHand(results);
    const deltaSeconds = this.lastMapAt ? (now - this.lastMapAt) / 1000 : 1 / 30;
    this.lastMapAt = now;
    const gesture = this.mapper.update(landmarks, deltaSeconds);
    if (this.previewEnabled) this.drawPreview(landmarks, gesture);
    this.onFrame(gesture, results);
  }

  drawPreview(landmarks, gesture) {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    if (!ctx || !width || !height) return;

    if (!landmarks) {
      if (this.lastHandPresent || this.hasDrawn) {
        ctx.clearRect(0, 0, width, height);
        this.hasDrawn = false;
      }
      this.lastHandPresent = false;
      return;
    }

    this.hasDrawn = true;
    this.lastHandPresent = true;
    ctx.clearRect(0, 0, width, height);
    const scale = Math.max(1, width / 640);
    const toX = (point) => point.x * width;
    const toY = (point) => point.y * height;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(255, 191, 94, 0.85)';
    ctx.shadowBlur = 9 * scale;

    // Bones.
    ctx.lineWidth = 2.4 * scale;
    for (const [from, to] of HAND_CONNECTIONS) {
      const a = landmarks[from];
      const b = landmarks[to];
      if (!a || !b) continue;
      ctx.strokeStyle = 'rgba(255, 235, 199, 0.72)';
      ctx.beginPath();
      ctx.moveTo(toX(a), toY(a));
      ctx.lineTo(toX(b), toY(b));
      ctx.stroke();
    }

    // Accent color follows what the hand is currently doing.
    const accentColor = gesture.mode === 'ok'
      ? '#ffd27a'
      : gesture.mode === 'zoom-in'
        ? '#ffd27a'
        : gesture.mode === 'zoom-out'
          ? '#ff9bc9'
          : gesture.mode === 'pan'
            ? '#a8f2c8'
            : gesture.mode === 'rotate'
              ? '#9fe8ff'
              : '#ffe1ae';
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2 * scale;
    ctx.shadowColor = accentColor;

    // Joints.
    landmarks.forEach((point, index) => {
      const radius = (index === 4 || index === 8 ? 5.2 : index === 0 ? 4.6 : 3.2) * scale;
      ctx.beginPath();
      ctx.arc(toX(point), toY(point), radius, 0, Math.PI * 2);
      ctx.fillStyle = index === 4 || index === 8 ? accentColor : 'rgba(255, 246, 230, 0.94)';
      ctx.fill();
    });

    // A reticle around the index fingertip — the point that actually steers.
    if (gesture.pointerActive) {
      const tip = landmarks[8];
      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 1.7 * scale;
      ctx.beginPath();
      ctx.arc(toX(tip), toY(tip), 12 * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
