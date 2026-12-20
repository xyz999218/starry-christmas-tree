/**
 * Runs MediaPipe HandLandmarker off the UI thread.
 *
 * The heavy Three.js scene and the webcam model used to share the same main
 * thread. On slower laptops a single synchronous detectForVideo() call could
 * stall both the scene and camera startup for hundreds of milliseconds.
 * Keeping the whole WASM/GPU graph in this worker means the page can keep
 * rendering at 60 fps even when inference takes longer on a weak machine.
 */

// Some MediaPipe builds probe `document` while initializing in a worker (the
// known iOS worker crash workaround from mediapipe issue #4694). The desktop
// CPU/WASM path does not need a real DOM.
globalThis.document = globalThis.document || {};

import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { pickRightHand } from './handedness.js';

let model = null;
let delegate = null;
let disposing = false;
let initGeneration = 0;

function safeError(error) {
  return String(error?.message || error || 'unknown worker error');
}

function createModelOptions(modelPath, selectedDelegate, overrides = {}) {
  return {
    baseOptions: {
      modelAssetPath: modelPath,
      delegate: selectedDelegate,
    },
    runningMode: 'VIDEO',
    // Detect both hands so the right hand still wins if the left is visible.
    numHands: 2,
    minHandDetectionConfidence: 0.6,
    minHandPresenceConfidence: 0.6,
    minTrackingConfidence: 0.6,
    ...overrides,
  };
}

/** Race a model creation against a timeout so a stuck GPU driver cannot hang startup forever. */
async function createWithTimeout(HandLandmarker, vision, options, timeoutMs) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`model init timeout (${timeoutMs} ms)`)), timeoutMs);
  });
  try {
    const result = await Promise.race([
      HandLandmarker.createFromOptions(vision, options),
      timeout,
    ]);
    return result;
  } finally {
    clearTimeout(timer);
  }
}

async function warmUp(handLandmarker) {
  // Make one tiny blank inference before announcing ready. The first graph run
  // is often the slowest (shader/texture setup); doing it here removes that
  // pause from the user's first real gesture.
  try {
    const canvas = new OffscreenCanvas(320, 240);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#6d7688';
      ctx.fillRect(0, 0, 320, 240);
    }
    const bitmap = await createImageBitmap(canvas);
    try {
      handLandmarker.detectForVideo(bitmap, 0);
    } finally {
      bitmap.close?.();
    }
  } catch {
    // Warm-up is optional; a real camera frame can still initialize the graph.
  }
}

async function init({ baseUri, forceCpu = false, requestId = 0 }) {
  const generation = ++initGeneration;
  try {
    self.postMessage({ type: 'status', stage: 'loading', message: '正在加载手势模型…' });
    // Vite bundles this static import into a classic worker. MediaPipe's
    // runtime loader uses importScripts() for its WASM glue, which is only
    // available in classic workers (module workers reject importScripts).
    const vision = await FilesetResolver.forVisionTasks(new URL('mediapipe/wasm/', baseUri).href);
    if (generation !== initGeneration || disposing) return;
    const modelPath = new URL('models/hand_landmarker.task', baseUri).href;

    let created = null;
    if (!forceCpu) {
      self.postMessage({ type: 'status', stage: 'gpu', message: '正在尝试显卡加速…' });
      try {
        created = await createWithTimeout(
          HandLandmarker,
          vision,
          createModelOptions(modelPath, 'GPU'),
          5000,
        );
        delegate = 'GPU';
      } catch {
        // Some drivers accept the GPU delegate but stall or are much slower
        // under the Three.js WebGL load. The CPU/WASM graph is the safe path.
        created = null;
      }
    }

    if (!created) {
      if (generation !== initGeneration || disposing) return;
      self.postMessage({ type: 'status', stage: 'cpu', message: '正在切换兼容模式（CPU）…' });
      created = await createWithTimeout(
        HandLandmarker,
        vision,
        createModelOptions(modelPath, 'CPU'),
        forceCpu ? 22000 : 16000,
      );
      delegate = 'CPU';
    }
    if (generation !== initGeneration || disposing) {
      created.close?.();
      return;
    }
    model = created;
    await warmUp(model);
    if (generation !== initGeneration || disposing) return;
    self.postMessage({ type: 'ready', delegate, requestId });
  } catch (error) {
    self.postMessage({ type: 'init-error', error: safeError(error), requestId });
  }
}

self.onmessage = async (event) => {
  const message = event.data || {};
  if (message.type === 'init') {
    disposing = false;
    await init(message);
    return;
  }
  if (message.type === 'frame') {
    const { bitmap, seq, timestamp } = message;
    if (!model || disposing) {
      bitmap?.close?.();
      self.postMessage({ type: 'frame-error', seq, error: 'model not ready' });
      return;
    }
    const started = performance.now();
    try {
      const result = model.detectForVideo(bitmap, timestamp);
      const landmarks = pickRightHand(result);
      const inferenceMs = performance.now() - started;
      // Only transfer the 21 x/y points the mapper actually needs.
      const points = landmarks
        ? landmarks.map((point) => ({ x: point.x, y: point.y }))
        : null;
      self.postMessage({ type: 'result', seq, landmarks: points, inferenceMs });
    } catch (error) {
      self.postMessage({
        type: 'frame-error',
        seq,
        error: safeError(error),
      });
    } finally {
      bitmap?.close?.();
    }
    return;
  }
  if (message.type === 'dispose') {
    disposing = true;
    initGeneration += 1;
    try {
      model?.close?.();
    } catch {
      // terminating the worker below is sufficient cleanup
    }
    model = null;
  }
};
