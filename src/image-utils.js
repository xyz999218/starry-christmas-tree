export const MAX_CAPTION_LENGTH = 14;
export const MAX_UPLOAD_BYTES = 30 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 120 * 1024 * 1024;

/** Canvas and world dimensions of a photo star ornament. */
export const PHOTO_STAR = {
  worldSize: 0.48,
  canvasSize: 640,
  outerRadius: 296,
  innerRadius: 154,
};

const FONT_STACK = '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Segoe UI", sans-serif';
const IMAGE_EXTENSION = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;
const VIDEO_EXTENSION = /\.(mp4|m4v|webm|mov|ogv)$/i;

/** Some browsers hand files to us without a MIME type; fall back to the extension. */
export function isImageFile(file) {
  if (!file) return false;
  if (typeof file.type === 'string' && file.type.startsWith('image/')) return true;
  return IMAGE_EXTENSION.test(file.name || '');
}

export function isVideoFile(file) {
  if (!file) return false;
  if (typeof file.type === 'string' && file.type.startsWith('video/')) return true;
  return VIDEO_EXTENSION.test(file.name || '');
}

export function isMediaFile(file) {
  return isImageFile(file) || isVideoFile(file);
}

export function newId(prefix = 'photo') {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('图片无法读取'));
    image.src = src;
  });
}

export function cleanCaption(filename) {
  let name = String(filename || '')
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) return '藏在星星里的回忆';
  if (/^(img|dsc|dcim|pxl|screenshot|wx camera|mmexport|mvimg)[\s-]*\d+/i.test(name)) {
    return '藏在星星里的回忆';
  }
  if (name.length > MAX_CAPTION_LENGTH) {
    name = `${name.slice(0, MAX_CAPTION_LENGTH - 1)}…`;
  }
  return name;
}

/** Crop to a square (cover) and return a browser-friendly image data URL. */
export async function fileToPhoto(file, { maxSize = 1200 } = {}) {
  if (!file) throw new Error('没有选择文件');
  if (!isImageFile(file)) throw new Error('这不是一张图片');
  if (file.size > MAX_UPLOAD_BYTES) throw new Error('图片有点大（超过 30 MB）');

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await loadImage(objectUrl);
    const iw = image.naturalWidth || image.width;
    const ih = image.naturalHeight || image.height;
    const side = Math.min(iw, ih);
    const output = Math.min(maxSize, side);
    const canvas = document.createElement('canvas');
    canvas.width = output;
    canvas.height = output;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      image,
      (iw - side) / 2,
      (ih - side) / 2,
      side,
      side,
      0,
      0,
      output,
      output,
    );
    return {
      kind: 'photo',
      src: canvas.toDataURL('image/jpeg', 0.88),
      caption: cleanCaption(file.name),
      createdAt: Date.now(),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function waitForMediaEvent(element, name, timeoutMs) {
  return new Promise((resolve, reject) => {
    let timer = 0;
    const cleanup = () => {
      element.removeEventListener(name, onDone);
      element.removeEventListener('error', onError);
      window.clearTimeout(timer);
    };
    const onDone = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('视频无法读取'));
    };
    element.addEventListener(name, onDone, { once: true });
    element.addEventListener('error', onError, { once: true });
    timer = window.setTimeout(() => {
      cleanup();
      reject(new Error('视频读取超时'));
    }, timeoutMs);
  });
}

function drawSquareCover(ctx, source, sourceWidth, sourceHeight, output) {
  const side = Math.min(sourceWidth, sourceHeight);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(
    source,
    (sourceWidth - side) / 2,
    (sourceHeight - side) / 2,
    side,
    side,
    0,
    0,
    output,
    output,
  );
}

/**
 * Read a video file in the browser, grab a frame for its star thumb, and keep
 * the original Blob for playback. The original file is never re-encoded.
 */
export async function fileToVideo(file, { maxSize = 1200 } = {}) {
  if (!file) throw new Error('没有选择文件');
  if (!isVideoFile(file)) throw new Error('这不是一段视频');
  if (file.size > MAX_VIDEO_BYTES) throw new Error('视频有点大（超过 120 MB）');

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.preload = 'auto';
  video.muted = true;
  video.playsInline = true;
  video.src = objectUrl;

  try {
    if (video.readyState < 2) {
      await waitForMediaEvent(video, 'loadeddata', 18000);
    }
    if (video.readyState < 2) {
      await waitForMediaEvent(video, 'loadeddata', 8000);
    }

    const duration = Number.isFinite(video.duration) && video.duration > 0.2
      ? video.duration
      : 0;
    // Pick a frame a little way in so the cover is not the fade-in or a black
    // first frame. Files made by MediaRecorder may report no finite duration;
    // use their first decoded frame rather than waiting on a seek.
    const targetTime = duration > 0
      ? Math.min(1.5, Math.max(0.05, duration * 0.12))
      : 0;
    if (video.readyState >= 1 && targetTime > 0) {
      try {
        const seeked = waitForMediaEvent(video, 'seeked', 2500).catch(() => {});
        video.currentTime = targetTime;
        await seeked;
      } catch (error) {
        // Use the first decoded frame if seeking is unsupported.
      }
    }
    if (!video.videoWidth || !video.videoHeight) {
      throw new Error('视频画面无法读取');
    }

    const side = Math.min(video.videoWidth, video.videoHeight);
    const output = Math.min(maxSize, side);
    const canvas = document.createElement('canvas');
    canvas.width = output;
    canvas.height = output;
    const ctx = canvas.getContext('2d');
    drawSquareCover(ctx, video, video.videoWidth, video.videoHeight, output);

    return {
      kind: 'video',
      src: canvas.toDataURL('image/jpeg', 0.88),
      caption: cleanCaption(file.name),
      createdAt: Date.now(),
      videoBlob: file,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}

export async function fileToMedia(file) {
  if (isVideoFile(file)) return fileToVideo(file);
  if (isImageFile(file)) return fileToPhoto(file);
  throw new Error('这不是图片或视频');
}

function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function starPath(ctx, cx, cy, outer, inner, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = rotation + (i * Math.PI) / points;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawSparkle(ctx, x, y, size, color = 'rgba(255,247,224,0.95)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 4; i += 1) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, -size * 0.58, size * 0.1, size * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPhotoInsideStar(ctx, image) {
  const size = PHOTO_STAR.canvasSize;
  const cx = size / 2;
  const cy = size / 2;
  const R = PHOTO_STAR.outerRadius;
  const r = PHOTO_STAR.innerRadius;

  // Soft star-shaped halo behind the frame.
  ctx.save();
  ctx.shadowColor = 'rgba(255, 206, 128, 0.75)';
  ctx.shadowBlur = 32;
  starPath(ctx, cx, cy, R + 4, r + 2);
  ctx.fillStyle = 'rgba(255, 225, 172, 0.55)';
  ctx.fill();
  ctx.restore();

  // Golden star frame.
  const frameGradient = ctx.createLinearGradient(80, 40, 580, 610);
  frameGradient.addColorStop(0, '#fff9ec');
  frameGradient.addColorStop(0.42, '#ffe5ae');
  frameGradient.addColorStop(0.74, '#e7b468');
  frameGradient.addColorStop(1, '#fff2d2');
  ctx.save();
  ctx.shadowColor = 'rgba(255, 192, 104, 0.55)';
  ctx.shadowBlur = 18;
  starPath(ctx, cx, cy, R, r);
  ctx.fillStyle = frameGradient;
  ctx.fill();
  ctx.restore();

  // The photo lives inside a slightly smaller star.
  const photoOuter = R - 24;
  const photoInner = r - 12;
  const iw = image.naturalWidth || image.width;
  const ih = image.naturalHeight || image.height;
  const side = Math.min(iw, ih);

  ctx.save();
  starPath(ctx, cx, cy, photoOuter, photoInner);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(
    image,
    (iw - side) / 2,
    (ih - side) / 2,
    side,
    side,
    0,
    0,
    size,
    size,
  );

  // A cool-to-warm veil makes the photo feel lit by starlight.
  const veil = ctx.createLinearGradient(0, 40, 0, 610);
  veil.addColorStop(0, 'rgba(255, 236, 196, 0.16)');
  veil.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
  veil.addColorStop(1, 'rgba(34, 34, 92, 0.16)');
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, size, size);

  ctx.restore();

  // A crisp inner star outline around the photo.
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(255, 246, 224, 0.95)';
  ctx.lineWidth = 7;
  starPath(ctx, cx, cy, photoOuter, photoInner);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(130, 84, 35, 0.5)';
  ctx.lineWidth = 2;
  starPath(ctx, cx, cy, photoOuter + 5, photoInner + 3);
  ctx.stroke();
  ctx.restore();

  // Fine outer line and small glints.
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 250, 235, 0.75)';
  ctx.lineWidth = 2.5;
  starPath(ctx, cx, cy, R - 5, r - 2);
  ctx.stroke();
  ctx.restore();

  drawSparkle(ctx, 320, 22, 17, 'rgba(255, 249, 230, 0.95)');
  drawSparkle(ctx, 88, 214, 12, 'rgba(255, 231, 175, 0.85)');
  drawSparkle(ctx, 558, 238, 13, 'rgba(210, 234, 255, 0.9)');
  drawSparkle(ctx, 610, 430, 9, 'rgba(255, 238, 200, 0.8)');
  drawSparkle(ctx, 152, 552, 10, 'rgba(255, 219, 170, 0.8)');
  drawSparkle(ctx, 452, 604, 8, 'rgba(206, 230, 255, 0.8)');
}

/** A small glass play button drawn in the middle of a video star. */
function drawVideoPlayBadge(ctx) {
  const cx = 320;
  const cy = 320;
  ctx.save();
  const glass = ctx.createRadialGradient(cx - 12, cy - 18, 4, cx, cy, 54);
  glass.addColorStop(0, 'rgba(255, 246, 224, 0.38)');
  glass.addColorStop(1, 'rgba(6, 10, 24, 0.78)');
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.arc(cx, cy, 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 238, 196, 0.9)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 250, 237, 0.97)';
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy - 23);
  ctx.lineTo(cx + 27, cy);
  ctx.lineTo(cx - 12, cy + 23);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Draw a photo star: a photo cropped inside a luminous five-point star. */
export function drawPhotoStar(image, { video = false } = {}) {
  const { canvasSize: size } = PHOTO_STAR;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  drawPhotoInsideStar(ctx, image);
  if (video) drawVideoPlayBadge(ctx);
  return canvas;
}

/** A dreamy fallback star used only when a bundled sample image is missing. */
export function drawFallbackPhoto() {
  const { canvasSize: size } = PHOTO_STAR;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const background = ctx.createLinearGradient(0, 0, size, size);
  background.addColorStop(0, '#1d2f66');
  background.addColorStop(0.46, '#48307a');
  background.addColorStop(1, '#15566a');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 200; i += 1) {
    const x = (i * 197.3 + 31) % size;
    const y = (i * 89.7 + 17) % size;
    const radius = 0.8 + ((i * 7) % 4) * 0.55;
    ctx.fillStyle = `rgba(255,255,255,${0.1 + ((i * 13) % 5) * 0.045})`;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  starPath(ctx, size / 2, size / 2, 130, 56);
  ctx.fillStyle = 'rgba(255, 229, 176, 0.9)';
  ctx.fill();

  roundedRectPath(ctx, 170, 460, 300, 84, 42);
  ctx.fillStyle = 'rgba(5, 9, 24, 0.55)';
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 249, 237, 0.88)';
  ctx.font = `500 28px ${FONT_STACK}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('这里藏着一段回忆', size / 2, 503);

  return canvas;
}
