import { HandGestureMapper } from './gesture-mapping.js';

// 30 fps gives the mapper fresh landmarks without forcing the browser to run
// a full model inference on every 60 fps render frame. The worker also reports
// the real inference cost, so slow machines automatically reduce the rate.
const GPU_INTERVAL_MS = 30;
const CPU_INTERVAL_MS = 55;
const WORKER_START_TIMEOUT_MS = 15000;
const CPU_START_TIMEOUT_MS = 24000;
const FRAME_CAPTURE_WIDTH = 320;
const FRAME_CAPTURE_HEIGHT = 240;
const SLOW_GPU_MS = 90;
const SLOW_GPU_STREAK = 6;
const FRAME_STALL_MS = 2500;

function errorWithCode(message, code) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function withTimeout(promise, ms, message, code) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = window.setTimeout(() => reject(errorWithCode(message, code)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timer));
}

export function describeCameraError(error) {
  if (!error) return '摄像头暂时无法使用，请稍后再试。';
  if (error.code === 'gesture-model') {
    return '手势模型没有加载成功。请确认网络能访问本站，刷新页面后再试，或先用下方按钮和拖动操作。';
  }
  if (error.code === 'gesture-model-timeout') {
    return '手势模型加载超时了。第一次打开要下载约 18 MB 的模型和识别引擎；请检查网络，刷新或再点一次「开启手势」，也可以先用按钮和拖动。';
  }
  if (error.code === 'camera-unsupported') {
    return '这个浏览器不支持调用摄像头，请换用较新的 Edge、Chrome、Firefox 或 Safari。';
  }
  if (error.code === 'camera-play-timeout') {
    return '摄像头已经授权，但画面没有开始播放。请关掉其他占用摄像头的程序后再试一次。';
  }
  switch (error.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return '摄像头权限没有开启。请点击浏览器地址栏左侧的摄像头/锁图标，把摄像头设为「允许」，然后刷新页面再试。';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return '没有找到可用的摄像头。请确认摄像头已连接，或在系统设置中启用它。';
    case 'NotReadableError':
    case 'TrackStartError':
      return '摄像头正被其他程序占用，关掉它后再试一次。';
    case 'OverconstrainedError':
      return '摄像头不支持当前分辨率，换一个摄像头试试。';
    case 'NotSupportedError':
      return '当前浏览器或打开方式不支持摄像头接口。请用 HTTPS 地址在较新的 Edge、Chrome 或 Safari 中打开。';
    case 'AbortError':
      return '摄像头启动被中断了，再试一次。';
    default:
      return '摄像头暂时无法使用，请稍后再试，或先用下方按钮和拖动来操作。';
  }
}

/**
 * Owns the webcam and MediaPipe worker. The model runs off the UI thread so
 * a slow GPU/CPU can never freeze the Christmas scene or the camera start UI.
 * Every frame stays local in this tab; nothing is uploaded.
 */
export class CameraGestureController {
  constructor({ video, canvas, onFrame, onPhase, onVideoSize, onError }) {
    this.video = video;
    this.canvas = canvas;
    this.onFrame = onFrame || (() => {});
    this.onPhase = onPhase || (() => {});
    this.onVideoSize = onVideoSize || (() => {});
    this.onError = onError || (() => {});
    this.onStatus = null;

    this.mapper = new HandGestureMapper();
    this.running = false;
    this.starting = false;
    this.phase = 'idle';
    this.stream = null;
    this.worker = null;
    this.workerReady = false;
    this.workerDelegate = null;
    this.workerInitPromise = null;
    this.workerStatus = '';
    this.recovering = false;
    this.startPromise = null;
    this.session = 0;
    this.frameSeq = 0;
    this.inFlight = null;
    this.lastDetectAt = 0;
    this.lastInferenceMs = 0;
    this.detectIntervalMs = GPU_INTERVAL_MS;
    this.lastVideoTime = -1;
    this.lastMapAt = 0;
    this.slowGpuFrames = 0;
    this.lastRecoveryAt = 0;
    this.delegate = null;
    this.previewEnabled = true;
    this.videoWidth = 0;
    this.videoHeight = 0;
    // Reusable small DOM canvas: works with drawImage(video) in Chrome,
    // Edge, Firefox and Safari (some Safari versions reject the resize
    // options accepted by createImageBitmap(video)).
    this.captureCanvas = document.createElement('canvas');
    this.captureCanvas.width = FRAME_CAPTURE_WIDTH;
    this.captureCanvas.height = FRAME_CAPTURE_HEIGHT;
    this.captureCtx = this.captureCanvas.getContext('2d');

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

  // -------------------------------------------------------------------------
  // Worker lifecycle
  // -------------------------------------------------------------------------

  _disposeWorker() {
    if (this.worker) {
      this.worker.onmessage = null;
      this.worker.onerror = null;
      try {
        this.worker.terminate();
      } catch {
        // already gone
      }
    }
    this.worker = null;
    this.workerReady = false;
    this.workerDelegate = null;
    this.delegate = null;
    this.workerStatus = '';
    this.inFlight = null;
  }

  _spawnWorker(forceCpu, timeoutMs) {
    this._disposeWorker();
    let worker;
    try {
      // Classic worker: MediaPipe's WASM loader uses importScripts(), which
      // module workers do not support. Vite bundles the worker as one IIFE.
      worker = new Worker(new URL('./gesture-worker.js', import.meta.url));
    } catch (error) {
      return Promise.reject(errorWithCode(error?.message || 'gesture worker failed', 'gesture-model'));
    }
    this.worker = worker;
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled || this.worker !== worker) return;
        settled = true;
        reject(errorWithCode('gesture model startup timeout', 'gesture-model-timeout'));
      }, timeoutMs);
      const finish = (error) => {
        if (settled || this.worker !== worker) return;
        settled = true;
        window.clearTimeout(timer);
        if (error) reject(error);
        else resolve();
      };
      worker.onmessage = (event) => {
        if (this.worker !== worker) return;
        const message = event.data || {};
        if (message.type === 'ready') {
          this.workerReady = true;
          this.workerDelegate = message.delegate;
          this.delegate = message.delegate;
          this.workerStatus = '';
          finish();
        } else if (message.type === 'init-error') {
          finish(errorWithCode(message.error || 'gesture model init failed', 'gesture-model'));
        } else if (message.type === 'status') {
          this.workerStatus = message.message || '';
          this.onStatus?.(this.workerStatus, message.stage);
        } else if (message.type === 'result') {
          this._handleResult(message);
        } else if (message.type === 'frame-error') {
          this._handleFrameError(message);
        }
      };
      worker.onerror = (event) => {
        finish(errorWithCode(event?.message || 'gesture worker script failed', 'gesture-model'));
      };
      worker.onmessageerror = () => {
        finish(errorWithCode('gesture worker message failed', 'gesture-model'));
      };
      worker.postMessage({
        type: 'init',
        baseUri: new URL('./', document.baseURI).href,
        forceCpu: Boolean(forceCpu),
      });
    });
  }

  /**
   * Start loading the model. It is safe to call this long before the user
   * clicks the camera: the worker downloads and warms the graph in the
   * background, so clicking "开始手势" usually opens immediately.
   */
  ensureWorker({ forceCpu = false } = {}) {
    if (this.worker && this.workerReady && (!forceCpu || this.workerDelegate === 'CPU')) {
      return Promise.resolve();
    }
    if (this.workerInitPromise && !forceCpu) return this.workerInitPromise;

    const run = (async () => {
      try {
        await this._spawnWorker(forceCpu, forceCpu ? CPU_START_TIMEOUT_MS : WORKER_START_TIMEOUT_MS);
      } catch (error) {
        this._disposeWorker();
        if (forceCpu) throw error;
        // A hung/slow GPU driver or a worker-init failure: retry once using
        // the CPU/WASM path. The model/wasm files are already cached by then.
        this.onStatus?.('正在切换兼容模式（CPU）…', 'cpu');
        await this._spawnWorker(true, CPU_START_TIMEOUT_MS);
      }
    })();
    this.workerInitPromise = run;
    const clear = () => {
      if (this.workerInitPromise === run) this.workerInitPromise = null;
    };
    run.then(clear, clear);
    return run;
  }

  /** Background prefetch; do not compete with page startup or limited data. */
  prewarm() {
    if (this.running || this.starting || this.workerReady) return;
    const connection = navigator.connection;
    if (connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || ''))) return;
    this.ensureWorker().catch(() => {});
  }

  _handleResult(message) {
    const flight = this.inFlight;
    if (!flight || flight.seq !== message.seq) return;
    this.inFlight = null;
    if (!this.running) return;

    const inferenceMs = Number.isFinite(message.inferenceMs) ? message.inferenceMs : 0;
    this.lastInferenceMs = inferenceMs;
    const isCpu = this.workerDelegate === 'CPU';
    const floor = isCpu ? CPU_INTERVAL_MS : GPU_INTERVAL_MS;
    const adaptive = Math.max(floor, inferenceMs * (isCpu ? 1.7 : 1.25));
    this.detectIntervalMs = Math.min(180, Math.max(floor, adaptive));

    // If a GPU starts fast but steadily takes too long under the WebGL scene,
    // move inference to WASM automatically instead of making every gesture lag.
    if (!isCpu && inferenceMs > SLOW_GPU_MS) {
      this.slowGpuFrames += 1;
      if (this.slowGpuFrames >= SLOW_GPU_STREAK) {
        this.slowGpuFrames = 0;
        this._switchToCpu('gpu-slow');
      }
    } else if (!isCpu) {
      this.slowGpuFrames = 0;
    }

    const now = performance.now();
    const deltaSeconds = this.lastMapAt
      ? Math.min(0.12, (now - this.lastMapAt) / 1000)
      : 1 / 30;
    this.lastMapAt = now;
    const gesture = this.mapper.update(message.landmarks || null, deltaSeconds);
    this.onFrame(gesture, {
      worker: true,
      delegate: this.workerDelegate,
      inferenceMs,
    });
  }

  _handleFrameError(message) {
    const flight = this.inFlight;
    if (!flight || flight.seq !== message.seq) return;
    this.inFlight = null;
    if (!this.running) return;
    if (this.workerDelegate === 'GPU') this._switchToCpu('gpu-frame-error');
    else this._recoverCpuWorker('frame-error');
  }

  _switchToCpu(reason) {
    if (this.recovering) return;
    this.recovering = true;
    this.inFlight = null;
    this.mapper.reset();
    this.lastDetectAt = 0;
    this.slowGpuFrames = 0;
    this.ensureWorker({ forceCpu: true })
      .then(() => {
        if (!this.running) return;
        this.detectIntervalMs = CPU_INTERVAL_MS;
        this.lastMapAt = 0;
      })
      .catch((error) => {
        this.onError(errorWithCode(`${error?.message || 'CPU worker failed'} (${reason})`, 'gesture-model'));
      })
      .finally(() => {
        this.recovering = false;
      });
  }

  _recoverCpuWorker(reason) {
    if (this.recovering || performance.now() - this.lastRecoveryAt < 5000) return;
    this.lastRecoveryAt = performance.now();
    this.recovering = true;
    this.inFlight = null;
    this.mapper.reset();
    this.lastDetectAt = 0;
    this._disposeWorker();
    this.ensureWorker({ forceCpu: true })
      .then(() => {
        if (!this.running) return;
        this.detectIntervalMs = CPU_INTERVAL_MS;
        this.lastMapAt = 0;
      })
      .catch((error) => {
        this.onError(errorWithCode(`${error?.message || 'CPU worker failed'} (${reason})`, 'gesture-model'));
      })
      .finally(() => {
        this.recovering = false;
      });
  }

  // -------------------------------------------------------------------------
  // Camera start/stop
  // -------------------------------------------------------------------------

  async requestCameraStream() {
    const preferred = {
      audio: false,
      video: {
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 30 },
      },
    };
    try {
      return await navigator.mediaDevices.getUserMedia(preferred);
    } catch (error) {
      // Some integrated cameras reject even "ideal" constraints. A plain
      // request is much more likely to work than showing a dead-end error.
      if (error?.name === 'OverconstrainedError'
        || error?.name === 'ConstraintNotSatisfiedError'
        || error?.name === 'TypeError') {
        return await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
      }
      throw error;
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
      let modelPromise = null;
      let modelFailure = null;
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw errorWithCode('getUserMedia unavailable', 'camera-unsupported');
        }

        // Start model loading in the worker immediately, in parallel with the
        // permission prompt. It is normally already warm from prewarm().
        modelPromise = this.ensureWorker();
        modelPromise.then(() => {
          if (session !== this.session || !this.running) return;
          // The camera is already live; attach the freshly-warmed model.
          this.mapper.reset();
          this.lastDetectAt = 0;
          this.lastMapAt = 0;
          this.inFlight = null;
          this.slowGpuFrames = 0;
          this.detectIntervalMs = this.workerDelegate === 'CPU' ? CPU_INTERVAL_MS : GPU_INTERVAL_MS;
          this.onFrame(this.mapper.update(null, 1 / 30), {
            worker: true,
            delegate: this.workerDelegate,
            modelReady: true,
          });
        }, (error) => {
          modelFailure = error;
          if (session !== this.session || !this.running) return;
          // Camera opened, but the model could not start even after fallback.
          // Release the webcam and surface an actionable error rather than
          // leaving an endless loading state.
          this.stop();
          this.onError(errorWithCode(
            error?.message || 'gesture model failed',
            error?.code === 'gesture-model-timeout' ? 'gesture-model-timeout' : 'gesture-model',
          ));
        });

        stream = await this.requestCameraStream();
        if (session !== this.session) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        this.stream = stream;
        this.video.srcObject = stream;
        this.video.muted = true;
        this.video.playsInline = true;
        this.phase = 'loading';
        this.onPhase('loading');

        await withTimeout(
          Promise.resolve(this.video.play()),
          6000,
          'camera picture did not start',
          'camera-play-timeout',
        );
        if (session !== this.session) return;

        if (session !== this.session) return;
        if (modelFailure) throw modelFailure;

        this.mapper.reset();
        this.lastDetectAt = 0;
        this.lastMapAt = 0;
        this.lastVideoTime = -1;
        this.lastInferenceMs = 0;
        this.inFlight = null;
        this.slowGpuFrames = 0;
        this.frameSeq = 0;
        this.detectIntervalMs = this.workerDelegate === 'CPU' ? CPU_INTERVAL_MS : GPU_INTERVAL_MS;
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
    this.inFlight = null;
    this.clearOverlay();
    this.onPhase('stopped');
  }

  clearOverlay() {
    if (!this.canvas || !this.canvas.getContext || !this.canvas.width || !this.canvas.height) return;
    this.canvas.getContext('2d')?.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  setPreviewEnabled(enabled) {
    this.previewEnabled = Boolean(enabled);
    if (!this.previewEnabled) this.clearOverlay();
  }

  // -------------------------------------------------------------------------
  // Frame pump (main thread): capture a small bitmap, never run inference here
  // -------------------------------------------------------------------------

  update(now) {
    if (!this.running || this.recovering || !this.worker || !this.workerReady) return;
    const video = this.video;
    if (video.readyState < 2 || video.videoWidth === 0) return;

    if (this.inFlight) {
      if (now - this.inFlight.startedAt > FRAME_STALL_MS
        && performance.now() - this.lastRecoveryAt > 5000) {
        this.lastRecoveryAt = performance.now();
        if (this.workerDelegate === 'GPU') this._switchToCpu('frame-stall');
        else this._recoverCpuWorker('frame-stall');
      }
      return;
    }
    if (now - this.lastDetectAt < this.detectIntervalMs) return;
    if (video.currentTime === this.lastVideoTime) return;

    this.lastDetectAt = now;
    this.lastVideoTime = video.currentTime;
    const seq = ++this.frameSeq;
    const timestamp = now;
    this.inFlight = { seq, startedAt: now };

    const capture = async () => {
      let bitmap;
      try {
        this.captureCtx.drawImage(video, 0, 0, FRAME_CAPTURE_WIDTH, FRAME_CAPTURE_HEIGHT);
        bitmap = await createImageBitmap(this.captureCanvas);
      } catch {
        if (this.inFlight?.seq === seq) this.inFlight = null;
        return;
      }
      if (!this.running || !this.inFlight || this.inFlight.seq !== seq || !this.worker) {
        bitmap?.close?.();
        return;
      }
      try {
        this.worker.postMessage({ type: 'frame', seq, timestamp, bitmap }, [bitmap]);
      } catch {
        bitmap?.close?.();
        if (this.inFlight?.seq === seq) this.inFlight = null;
      }
    };
    capture();
  }
}
