export const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const lerp = (a, b, t) => a + (b - a) * t;

export const mod = (n, m) => ((n % m) + m) % m;

/** Frame-rate independent exponential smoothing. */
export const damp = (current, target, lambda, delta) =>
  current + (target - current) * (1 - Math.exp(-lambda * delta));

/** Shortest signed angular difference from `from` to `to`. */
export function shortestAngle(from, to) {
  let diff = mod(to - from + Math.PI, TAU) - Math.PI;
  if (diff === -Math.PI) diff = Math.PI;
  return diff;
}

export function dampAngle(current, target, lambda, delta) {
  return current + shortestAngle(current, target) * (1 - Math.exp(-lambda * delta));
}

export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function pickOne(list, random) {
  return list[Math.floor(random() * list.length) % list.length];
}

export function easeOutCubic(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}
