import * as THREE from 'three';
import { mulberry32 } from './utils.js';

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

function hash2D(ix, iy, seed = 1) {
  const s = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise2D(x, y, seed = 1) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);
  return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
}

function fbm2D(x, y, seed = 1, octaves = 4) {
  let value = 0;
  let amplitude = 0.5;
  let total = 0;
  for (let i = 0; i < octaves; i += 1) {
    value += amplitude * valueNoise2D(x, y, seed + i * 13.17);
    total += amplitude;
    x = x * 2.07 + 11.3;
    y = y * 2.07 + 7.9;
    amplitude *= 0.5;
  }
  return value / total;
}

/** Seamlessly tileable pseudo-noise built from integer-frequency sine waves. */
function periodicNoise2D(u, v, seed = 1, terms = 6, maxFrequency = 4) {
  let value = 0;
  let total = 0;
  for (let i = 0; i < terms; i += 1) {
    const kx = 1 + Math.floor(hash2D(i, 1, seed) * maxFrequency);
    const ky = 1 + Math.floor(hash2D(i, 2, seed) * maxFrequency);
    const phase = hash2D(i, 3, seed) * Math.PI * 2;
    const amplitude = 1 / (1 + i * 0.24);
    value += Math.sin((u * kx + v * ky) * Math.PI * 2 + phase) * amplitude;
    total += amplitude;
  }
  return value / total;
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

/**
 * Procedural full Moon: shaded sphere, broad basalt maria, bright highlands,
 * ray craters and a soft lunar halo. The dark/light pattern is intentionally
 * reminiscent of the near side of the real Moon.
 */
export function createMoonTexture(size = 768) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const R = size * 0.315;
  const image = ctx.createImageData(size, size);
  const data = image.data;

  // Fine lunar "seas" laid out roughly like the near side of the Moon.
  const maria = [
    [-0.34, -0.08, 0.34, 0.37, -0.3, 0.74],
    [-0.10, -0.33, 0.23, 0.18, 0.2, 0.58],
    [0.15, -0.28, 0.24, 0.16, -0.1, 0.56],
    [0.34, -0.08, 0.16, 0.29, 0.22, 0.54],
    [0.42, 0.20, 0.13, 0.19, 0.38, 0.43],
    [-0.20, 0.16, 0.20, 0.21, 0.45, 0.45],
    [0.09, 0.38, 0.22, 0.18, 0.1, 0.4],
    [-0.55, 0.23, 0.16, 0.24, -0.35, 0.38],
    [0.54, 0.01, 0.09, 0.14, 0.15, 0.34],
  ].map(([mx, my, rx, ry, rotation, weight]) => ({
    mx, my, rx, ry, weight, cos: Math.cos(rotation), sin: Math.sin(rotation),
  }));

  const light = [-0.4, -0.46, 0.79];
  const lightLength = Math.hypot(...light);
  const [lx, ly, lz] = light.map((v) => v / lightLength);

  for (let y = 0; y < size; y += 1) {
    const ny = (y + 0.5 - c) / R;
    for (let x = 0; x < size; x += 1) {
      const nx = (x + 0.5 - c) / R;
      const rr = nx * nx + ny * ny;
      if (rr > 1) continue;
      const radius = Math.sqrt(rr);
      const nz = Math.sqrt(Math.max(0, 1 - rr));
      const index = (y * size + x) * 4;

      const warpX = nx + (fbm2D(nx * 3.0 + 3.7, ny * 3.0 + 1.9, 21, 3) - 0.5) * 0.16;
      const warpY = ny + (fbm2D(nx * 3.0 + 8.1, ny * 3.0 + 5.6, 24, 3) - 0.5) * 0.16;
      let mariaMask = 0;
      for (const m of maria) {
        const dx = warpX - m.mx;
        const dy = warpY - m.my;
        const u = (dx * m.cos + dy * m.sin) / m.rx;
        const v = (-dx * m.sin + dy * m.cos) / m.ry;
        mariaMask += m.weight * Math.exp(-1.55 * (u * u + v * v));
      }
      mariaMask = Math.min(1, mariaMask * 1.24);
      mariaMask = mariaMask * mariaMask * (3 - 2 * mariaMask);

      const broad = fbm2D(nx * 7.5 + 4.2, ny * 7.5 + 9.4, 33, 4);
      const fine = fbm2D(nx * 26 + 1.7, ny * 26 + 2.8, 41, 3);
      const pores = fbm2D(nx * 64 + 8.3, ny * 64 + 4.1, 47, 2);
      const highland = [232, 227, 214];
      const mare = [104, 114, 129];
      const shade = 0.94 + (broad - 0.5) * 0.2 + (fine - 0.5) * 0.14 + (pores - 0.5) * 0.09;
      const seaMix = mariaMask * 0.76;
      let r = (highland[0] * (1 - seaMix) + mare[0] * seaMix) * shade;
      let g = (highland[1] * (1 - seaMix) + mare[1] * seaMix) * shade;
      let b = (highland[2] * (1 - seaMix) + mare[2] * seaMix) * shade;

      // Bright ejecta rays from Tycho and a smaller Copernicus-like burst.
      const tychoX = nx + 0.045;
      const tychoY = ny - 0.37;
      const dTycho = Math.hypot(tychoX, tychoY);
      if (dTycho > 0.025 && dTycho < 1.1) {
        const angle = Math.atan2(tychoY, tychoX);
        const ray = Math.pow(Math.max(0, Math.sin(angle * 25 + Math.sin(angle * 5.2) * 0.8)), 24)
          * Math.exp(-dTycho * 2.8) * 0.36;
        r += 220 * ray; g += 215 * ray; b += 196 * ray;
      }
      const copX = nx - 0.23;
      const copY = ny - 0.12;
      const dCop = Math.hypot(copX, copY);
      if (dCop > 0.018 && dCop < 0.6) {
        const angle = Math.atan2(copY, copX);
        const ray = Math.pow(Math.max(0, Math.sin(angle * 13 + 1.3)), 16) * Math.exp(-dCop * 5.2) * 0.17;
        r += 220 * ray; g += 210 * ray; b += 180 * ray;
      }
      const glint = Math.pow(fbm2D(nx * 42 + 3.1, ny * 42 + 7.7, 57, 2), 7) * 0.38;
      r += 150 * glint; g += 150 * glint; b += 145 * glint;

      const diffuse = Math.max(0, nx * lx + ny * ly + nz * lz);
      const earthshine = 0.035;
      const brightness = (0.29 + 0.69 * Math.pow(diffuse, 0.57)) * (0.84 + 0.16 * nz) + earthshine;
      const alpha = Math.max(0, Math.min(1, (1 - radius) * R / 1.35 + 0.5));
      data[index] = Math.min(255, r * brightness);
      data[index + 1] = Math.min(255, g * brightness);
      data[index + 2] = Math.min(255, b * brightness);
      data[index + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(image, 0, 0);

  // Tiny shadowed crater bowls and bright rims. These overlays use source-atop
  // so they only touch the opaque lunar disc and never square off the sprite.
  const random = mulberry32(0x0a11c0de);
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 125; i += 1) {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * R * 0.93;
    const x = c + Math.cos(angle) * distance;
    const y = c + Math.sin(angle) * distance;
    const crater = R * (0.007 + Math.pow(random(), 2.2) * 0.05);
    const gx = x - crater * 0.16;
    const gy = y - crater * 0.18;
    const gradient = ctx.createRadialGradient(gx, gy, crater * 0.05, x, y, crater);
    gradient.addColorStop(0, 'rgba(26,32,44,0.26)');
    gradient.addColorStop(0.58, 'rgba(35,41,52,0.11)');
    gradient.addColorStop(0.82, 'rgba(255,247,227,0.17)');
    gradient.addColorStop(1, 'rgba(255,247,227,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(x, y, crater, crater * (0.72 + random() * 0.36), random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tychoX = c - 0.045 * R;
  const tychoY = c + 0.37 * R;
  for (let i = 0; i < 30; i += 1) {
    const angle = (i / 30) * Math.PI * 2 + (random() - 0.5) * 0.2;
    const length = R * (0.25 + random() * 0.72);
    ctx.strokeStyle = `rgba(255,248,226,${0.015 + random() * 0.02})`;
    ctx.lineWidth = Math.max(1, R * (0.0025 + random() * 0.012));
    ctx.beginPath();
    ctx.moveTo(tychoX, tychoY);
    ctx.lineTo(tychoX + Math.cos(angle) * length, tychoY + Math.sin(angle) * length);
    ctx.stroke();
  }
  let core = ctx.createRadialGradient(tychoX, tychoY, 0, tychoX, tychoY, R * 0.055);
  core.addColorStop(0, 'rgba(255,249,229,0.62)');
  core.addColorStop(0.25, 'rgba(255,247,224,0.25)');
  core.addColorStop(1, 'rgba(255,245,215,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(tychoX, tychoY, R * 0.055, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // A soft, cool halo behind the disc (normal blending, so the surface keeps
  // its contrast instead of being washed out by additive overdraw).
  ctx.globalCompositeOperation = 'destination-over';
  const halo = ctx.createRadialGradient(c, c, R * 0.82, c, c, size * 0.5);
  halo.addColorStop(0, 'rgba(194,214,255,0.32)');
  halo.addColorStop(0.38, 'rgba(138,170,245,0.16)');
  halo.addColorStop(0.72, 'rgba(100,130,225,0.05)');
  halo.addColorStop(1, 'rgba(80,100,200,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';

  return finish(canvas);
}

export function createSnowflakeTexture(size = 128) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  ctx.translate(c, c);
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(210,230,255,0.95)';
  ctx.shadowBlur = size * 0.055;
  const arm = size * 0.36;
  for (let i = 0; i < 6; i += 1) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    ctx.strokeStyle = 'rgba(250,253,255,0.97)';
    ctx.lineWidth = Math.max(1.4, size * 0.034);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(arm, 0);
    ctx.stroke();
    ctx.lineWidth = Math.max(1, size * 0.023);
    for (const [at, length, angle] of [[0.42, 0.24, 0.92], [0.66, 0.2, 0.86], [0.84, 0.12, 0.78]]) {
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(arm * at, 0);
        ctx.lineTo(arm * (at + Math.cos(angle) * length), side * arm * Math.sin(angle) * length);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  const core = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.13);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.36, 'rgba(240,248,255,0.85)');
  core.addColorStop(1, 'rgba(220,236,255,0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  return finish(canvas);
}

/** Moonlit, gently sparkling snow texture for the ground. */
export function createSnowGroundTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const data = image.data;
  const tau = Math.PI * 2;
  const seed = 73;
  for (let y = 0; y < size; y += 1) {
    const v = y / size;
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      // Periodic waves keep the tiled ground seamless.
      const waves = Math.sin(u * tau * 3 + Math.sin(v * tau * 2) * 0.8) * 0.5
        + Math.sin(v * tau * 4 + Math.sin(u * tau * 3) * 0.6) * 0.34;
      const clouds = periodicNoise2D(u, v, seed, 6, 4) * 0.55;
      const grain = periodicNoise2D(u, v, seed + 9, 6, 17) * 0.5;
      const sparkleHash = hash2D(x, y, seed + 37);
      let base = 171 + waves * 3 + clouds * 30 + grain * 18;
      if (sparkleHash > 0.9965) base += (sparkleHash - 0.9965) * 9000;
      const index = (y * size + x) * 4;
      data[index] = Math.max(0, Math.min(255, base * 0.87));
      data[index + 1] = Math.max(0, Math.min(255, base * 0.95));
      data[index + 2] = Math.max(0, Math.min(255, base * 1.1));
      data[index + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const random = mulberry32(0x5e0f5a7);
  for (let i = 0; i < 1100; i += 1) {
    const x = random() * size;
    const y = random() * size;
    const r = 0.35 + Math.pow(random(), 3) * 1.6;
    ctx.fillStyle = `rgba(238,247,255,${0.3 + random() * 0.58})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas);
}

/** Subtle moonlit snow drift relief (tangent-space normal map). */
export function createSnowNormalTexture(size = 512) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const heights = new Float32Array(size * size);
  const tau = Math.PI * 2;
  const seed = 61;
  const heightAt = (u, v) => {
    const dunes = Math.sin(u * tau * 2 + Math.sin(v * tau * 1.5) * 0.9) * 0.2
      + Math.sin(v * tau * 1.3 + Math.sin(u * tau * 2) * 0.7) * 0.12;
    const clouds = periodicNoise2D(u, v, seed, 6, 4) * 0.78;
    const fine = periodicNoise2D(u, v, seed + 3, 4, 13) * 0.18;
    return dunes + clouds + fine;
  };
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      heights[y * size + x] = heightAt(x / size, y / size);
    }
  }
  const image = ctx.createImageData(size, size);
  const data = image.data;
  const strength = 24;
  for (let y = 0; y < size; y += 1) {
    const up = (y - 1 + size) % size;
    const down = (y + 1) % size;
    for (let x = 0; x < size; x += 1) {
      const left = (x - 1 + size) % size;
      const right = (x + 1) % size;
      const dx = (heights[y * size + right] - heights[y * size + left]) * strength;
      const dy = (heights[down * size + x] - heights[up * size + x]) * strength;
      let nx = -dx;
      let ny = dy;
      let nz = 1;
      const length = Math.hypot(nx, ny, nz);
      nx /= length;
      ny /= length;
      nz /= length;
      const index = (y * size + x) * 4;
      data[index] = Math.round((nx * 0.5 + 0.5) * 255);
      data[index + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[index + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[index + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, { srgb: false });
}

/** Fine wrapping-paper grain used as a cheap bump map on the gifts. */
export function createPaperGrainTexture(size = 256) {
  const canvas = makeCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(size, size);
  const data = image.data;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const fine = (hash2D(x, y, 19) - 0.5) * 62;
      const fibres = Math.sin(x * 0.55 + Math.sin(y * 0.08) * 2.2) * 9
        + Math.sin(y * 0.31 + x * 0.09) * 7;
      const coarse = (valueNoise2D(x * 0.045, y * 0.045, 23) - 0.5) * 44;
      const value = Math.max(0, Math.min(255, 128 + fine + fibres + coarse));
      const index = (y * size + x) * 4;
      data[index] = value;
      data[index + 1] = value;
      data[index + 2] = value;
      data[index + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = finish(canvas, { srgb: false });
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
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

/**
 * A tiny equirectangular "night sky + fairy lights" environment used for
 * reflections on glass baubles and metallic ribbons. It is not displayed
 * directly; the real sky is the shader dome.
 */
export function createReflectionTexture(width = 1024, height = 512) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#070c1d');
  sky.addColorStop(0.28, '#152752');
  sky.addColorStop(0.46, '#493b76');
  sky.addColorStop(0.53, '#885e88');
  sky.addColorStop(0.63, '#3f5c8e');
  sky.addColorStop(0.8, '#8ba7ce');
  sky.addColorStop(1, '#52709b');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'lighter';
  const glows = [
    [0.13, 0.33, 0.09, 'rgba(255,224,168,0.78)'],
    [0.31, 0.45, 0.12, 'rgba(255,126,110,0.4)'],
    [0.47, 0.25, 0.11, 'rgba(138,188,255,0.42)'],
    [0.62, 0.42, 0.13, 'rgba(255,196,98,0.42)'],
    [0.74, 0.36, 0.09, 'rgba(126,226,255,0.4)'],
    [0.86, 0.48, 0.14, 'rgba(184,130,255,0.36)'],
    [0.58, 0.16, 0.06, 'rgba(230,238,255,0.72)'],
  ];
  for (const [x, y, radius, color] of glows) {
    const px = x * width;
    const py = y * height;
    const r = radius * height;
    const g = ctx.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, color);
    g.addColorStop(0.45, color.replace(/[\d.]+\)$/, '0.18)'));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(px - r, py - r, r * 2, r * 2);
  }
  ctx.globalCompositeOperation = 'source-over';
  const texture = finish(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  return texture;
}

/** A soft, wispy snow-mist bank used to give the horizon some air and depth. */
export function createMistTexture(width = 512, height = 128) {
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(width, height);
  const data = image.data;
  for (let y = 0; y < height; y += 1) {
    const t = y / (height - 1);
    const bank = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.04)), 1.4)
      * (1 - 0.36 * Math.max(0, t - 0.68) / 0.32);
    for (let x = 0; x < width; x += 1) {
      const u = x / (width - 1);
      const n1 = fbm2D(u * 5.2 + 0.8, t * 2.6 + 1.4, 83, 4);
      const n2 = fbm2D(u * 13 + 4.1, t * 6.2 + 0.7, 89, 2);
      const wisps = Math.pow(Math.max(0, Math.min(1, (n1 - 0.25) * 1.6)), 1.3) * (0.58 + n2 * 0.6);
      const edge = Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.12);
      const alpha = Math.max(0, Math.min(1, edge * bank * wisps * 0.92));
      const index = (y * width + x) * 4;
      data[index] = 188;
      data[index + 1] = 207;
      data[index + 2] = 237;
      data[index + 3] = Math.round(alpha * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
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
