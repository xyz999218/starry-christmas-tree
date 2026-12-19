import * as THREE from 'three';

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function finish(canvas, { srgb = true } = {}) {
  const texture = new THREE.CanvasTexture(canvas);
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  return texture;
}

/** Soft, round glow used for halos and light pools. */
export function createGlowTexture(size = 256) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const gradient = ctx.createRadialGradient(c, c, 0, c, c, c);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.12, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.28, 'rgba(255,255,255,0.58)');
  gradient.addColorStop(0.55, 'rgba(255,255,255,0.16)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas);
}

/** A small four-point glint for the brightest stars. */
export function createStarSparkTexture(size = 256) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const halo = ctx.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, 'rgba(255,255,255,1)');
  halo.addColorStop(0.08, 'rgba(255,255,255,0.8)');
  halo.addColorStop(0.22, 'rgba(190,215,255,0.18)');
  halo.addColorStop(1, 'rgba(160,190,255,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.globalCompositeOperation = 'lighter';
  function ray(rotation, length, width, alpha) {
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(rotation);
    const g = ctx.createLinearGradient(-length, 0, length, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-length, 0);
    ctx.quadraticCurveTo(0, -width, length, 0);
    ctx.quadraticCurveTo(0, width, -length, 0);
    ctx.fill();
    ctx.restore();
  }
  ray(0, c * 0.98, c * 0.07, 0.95);
  ray(Math.PI / 2, c * 0.98, c * 0.07, 0.95);
  ray(Math.PI / 4, c * 0.42, c * 0.035, 0.5);
  ray(-Math.PI / 4, c * 0.42, c * 0.035, 0.5);
  return finish(canvas);
}

/** A segmented golden halo that marks the photo star currently chosen by OK. */
export function createSelectionRingTexture(size = 256) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const radius = size * 0.415;

  ctx.save();
  ctx.translate(c, c);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,0.96)';
  ctx.shadowColor = 'rgba(255,224,170,0.95)';
  ctx.shadowBlur = size * 0.035;
  ctx.lineWidth = size * 0.013;

  // Four open arcs keep the star shape readable inside the mark.
  for (let i = 0; i < 4; i += 1) {
    const start = i * (Math.PI / 2) + 0.22;
    ctx.beginPath();
    ctx.arc(0, 0, radius, start, start + Math.PI / 2 - 0.44);
    ctx.stroke();
  }

  // A small glint at each cardinal point turns the halo into a reticle.
  ctx.fillStyle = 'rgba(255,255,255,0.98)';
  for (let i = 0; i < 4; i += 1) {
    const angle = i * (Math.PI / 2);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(size * 0.022, 0);
    ctx.lineTo(0, size * 0.011);
    ctx.lineTo(-size * 0.022, 0);
    ctx.lineTo(0, -size * 0.011);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  return finish(canvas);
}

/** Twelve fine golden rays that slowly turn behind the tree topper. */
export function createStarRaysTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  ctx.globalCompositeOperation = 'lighter';

  const halo = ctx.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, 'rgba(255,232,170,0.95)');
  halo.addColorStop(0.12, 'rgba(255,214,125,0.45)');
  halo.addColorStop(0.36, 'rgba(255,196,96,0.1)');
  halo.addColorStop(1, 'rgba(255,180,70,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const long = i % 2 === 0;
    const length = long ? c * 0.96 : c * 0.58;
    const width = long ? c * 0.045 : c * 0.03;
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, 'rgba(255,240,200,0.7)');
    g.addColorStop(0.35, 'rgba(255,216,140,0.28)');
    g.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -width);
    ctx.quadraticCurveTo(length * 0.5, -width * 0.2, length, 0);
    ctx.quadraticCurveTo(length * 0.5, width * 0.2, 0, width);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  return finish(canvas);
}

export function createMoonTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const halo = ctx.createRadialGradient(c, c, size * 0.12, c, c, size * 0.5);
  halo.addColorStop(0, 'rgba(195,215,255,0.38)');
  halo.addColorStop(0.35, 'rgba(140,175,255,0.13)');
  halo.addColorStop(0.7, 'rgba(100,130,230,0.04)');
  halo.addColorStop(1, 'rgba(80,100,200,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  const r = size * 0.17;
  const disc = ctx.createRadialGradient(c - r * 0.28, c - r * 0.3, r * 0.1, c, c, r);
  disc.addColorStop(0, '#fffdf3');
  disc.addColorStop(0.55, '#f2ebd9');
  disc.addColorStop(0.86, '#ded9ca');
  disc.addColorStop(1, '#c8c8c6');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fill();

  // A few soft sea-like markings.
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.clip();
  const marks = [
    [0.28, 0.22, 0.3, 0.2, 0.18],
    [-0.32, 0.3, 0.24, 0.3, 0.15],
    [0.1, -0.34, 0.34, 0.22, 0.13],
    [-0.34, -0.22, 0.18, 0.16, 0.12],
    [0.4, -0.1, 0.18, 0.26, 0.1],
  ];
  for (const [x, y, rx, ry, alpha] of marks) {
    ctx.fillStyle = `rgba(120,128,145,${alpha})`;
    ctx.beginPath();
    ctx.ellipse(c + x * r, c + y * r, rx * r, ry * r, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  return finish(canvas);
}

export function createSnowflakeTexture(size = 96) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, c);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.26, 'rgba(244,249,255,0.96)');
  g.addColorStop(0.5, 'rgba(220,236,255,0.42)');
  g.addColorStop(1, 'rgba(190,220,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas);
}

export function createShootingStarTexture(width = 512, height = 64) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, width, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.35, 'rgba(180,215,255,0.22)');
  g.addColorStop(0.78, 'rgba(240,247,255,0.85)');
  g.addColorStop(0.93, 'rgba(255,255,255,1)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(width / 2, height / 2, width / 2, height * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  const flare = ctx.createRadialGradient(width * 0.93, height / 2, 0, width * 0.93, height / 2, height * 0.8);
  flare.addColorStop(0, 'rgba(255,255,255,0.95)');
  flare.addColorStop(0.45, 'rgba(200,225,255,0.2)');
  flare.addColorStop(1, 'rgba(180,210,255,0)');
  ctx.fillStyle = flare;
  ctx.fillRect(0, 0, width, height);
  return finish(canvas);
}

/** A soft cluster of coloured gas clouds used as a galaxy halo behind the tree. */
export function createNebulaTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'lighter';

  const blobs = [
    { x: 0.5, y: 0.48, r: 0.46, color: 'rgba(86, 72, 214, 0.5)' },
    { x: 0.32, y: 0.5, r: 0.34, color: 'rgba(34, 158, 178, 0.36)' },
    { x: 0.68, y: 0.46, r: 0.33, color: 'rgba(190, 82, 178, 0.31)' },
    { x: 0.56, y: 0.33, r: 0.29, color: 'rgba(52, 104, 250, 0.32)' },
    { x: 0.43, y: 0.64, r: 0.36, color: 'rgba(132, 72, 218, 0.24)' },
    { x: 0.5, y: 0.5, r: 0.2, color: 'rgba(255, 188, 114, 0.12)' },
  ];

  for (const blob of blobs) {
    const cx = size * blob.x;
    const cy = size * blob.y;
    const radius = size * blob.r;
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, blob.color);
    gradient.addColorStop(0.45, blob.color.replace(/[\d.]+\)$/, '0.18)'));
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  // A dusting of tiny embedded stars.
  for (let i = 0; i < 260; i += 1) {
    const angle = (i * 2.399963) % (Math.PI * 2);
    const radius = size * (0.08 + ((i * 37) % 100) / 100 * 0.38);
    const x = size * 0.5 + Math.cos(angle) * radius;
    const y = size * 0.5 + Math.sin(angle) * radius * 0.72;
    const r = 0.5 + ((i * 7) % 5) * 0.32;
    ctx.fillStyle = `rgba(255, 248, 232, ${0.18 + ((i * 11) % 5) * 0.06})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalCompositeOperation = 'source-over';
  return finish(canvas);
}

export function createGroundGlowTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, c);
  g.addColorStop(0, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.22, 'rgba(255,244,220,0.4)');
  g.addColorStop(0.55, 'rgba(255,225,180,0.1)');
  g.addColorStop(1, 'rgba(255,210,150,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas);
}

/** A soft vertical light streak used for fairy-light glints. */
export function createSoftBeamTexture(width = 128, height = 512) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, height);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.45, 'rgba(255,244,215,0.22)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.5)');
  g.addColorStop(0.8, 'rgba(255,228,170,0.1)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(width / 2, height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  return finish(canvas);
}
