/**
 * Ten hand-tuned meteor identities for newly uploaded memories. Every field is
 * deliberately small and data-only so the FX renderer can interpret new looks
 * without growing branches. `createMeteorStyleBag` gives each round a random
 * order containing all ten styles once, avoiding back-to-back repeats.
 */

const WARM = ['#ffe6b0', '#ffbf7a', '#ffe19a', '#ffa86d', '#ffffff'];
const ROSE = ['#ffe0ec', '#ff9cc4', '#ffc9ae', '#ffe6b8', '#ffffff'];
const ICE = ['#eefdff', '#b4efff', '#8dceff', '#ffffff', '#d2e5ff'];
const AURORA = ['#b8ffe0', '#8ee6ff', '#c2b2ff', '#ffffff', '#86ffc0'];
const EMBER = ['#ffe3b8', '#ffa257', '#ff6c48', '#ffd078', '#ffffff'];
const PRISM = ['#ffa7dc', '#ffe59c', '#9ceaFF', '#b6ffd6', '#ddc8ff', '#ffffff'];
const SILVER = ['#ffffff', '#edf4ff', '#ced9ff', '#fff4df'];
const VIOLET = ['#efe2ff', '#c2adff', '#9b9cff', '#8fdcff', '#ffffff'];
const STARDUST = ['#fff4c2', '#ffe08c', '#ffd0a6', '#b2f7d5', '#a5dcff', '#ffa9d6', '#ffffff'];

const DEFAULT_STYLE = {
  headTexture: 'glow',
  headOpacity: 0.95,
  heads: [{ offset: 0, color: '#fff5df', size: 0.95 }],
  trails: [{ offset: 0, color: '#fff2d2', opacity: 0.88, width: 0.19, length: 2.45 }],
  trailLengthSpread: 0.9,
  trailWidthSpread: 0.07,
  duration: { base: 1.05, spread: 0.35 },
  start: {
    distance: 6.2,
    distanceSpread: 2.6,
    height: 5.4,
    heightSpread: 2.8,
    depth: 0.8,
    depthSpread: 1.6,
  },
  path: {
    lift: 0.55,
    liftSpread: 0.2,
    sway: 0.35,
    swaySpread: 0.15,
    wiggle: 0,
    wiggleSpread: 0.2,
    waves: 1,
  },
  flash: { color: '#ffe6b4', scale: 0.45, life: 0.6 },
  burst: {
    count: 28,
    colors: WARM,
    size: 0.16,
    life: 0.95,
    lifeSpread: 0.2,
    gravity: 2.2,
    speedMin: 0.9,
    speedMax: 2.2,
    spread: 0.25,
    upBias: 0.5,
  },
  ring: null,
  sparks: null,
};

function style(overrides) {
  return {
    ...DEFAULT_STYLE,
    ...overrides,
    duration: { ...DEFAULT_STYLE.duration, ...(overrides.duration || {}) },
    start: { ...DEFAULT_STYLE.start, ...(overrides.start || {}) },
    path: { ...DEFAULT_STYLE.path, ...(overrides.path || {}) },
    flash: { ...DEFAULT_STYLE.flash, ...(overrides.flash || {}) },
    burst: { ...DEFAULT_STYLE.burst, ...(overrides.burst || {}) },
  };
}

export const METEOR_STYLES = Object.freeze([
  style({
    id: 'gilded',
    label: '金辉',
  }),
  style({
    id: 'rose',
    label: '玫瑰双尾',
    headTexture: 'glow',
    heads: [{ offset: 0, color: '#ffe9f1', size: 0.9 }],
    trails: [
      { offset: -0.14, color: '#ff9cc4', opacity: 0.8, width: 0.13, length: 2.25 },
      { offset: 0.14, color: '#ffd0ae', opacity: 0.8, width: 0.13, length: 2.25 },
    ],
    path: { sway: 0.42 },
    burst: { count: 34, colors: ROSE, life: 1.05 },
    flash: { color: '#ffc3d7' },
  }),
  style({
    id: 'ice',
    label: '冰晶长尾',
    headTexture: 'star',
    heads: [{ offset: 0, color: '#f2fdff', size: 1.0 }],
    trails: [
      { offset: 0, color: '#a9e8ff', opacity: 0.75, width: 0.12, length: 3.55 },
      { offset: 0.06, color: '#ffffff', opacity: 0.5, width: 0.05, length: 3.95 },
    ],
    duration: { base: 1.25, spread: 0.3 },
    start: { distance: 7.0, height: 6.8 },
    path: { lift: 0.8, liftSpread: 0.25, sway: 0.22 },
    burst: { count: 36, colors: ICE, life: 1.25, gravity: 1.2, size: 0.13 },
    flash: { color: '#c9f4ff' },
    sparks: {
      count: 4,
      colors: ['#ffffff', '#b4efff', '#8dceff'],
      sizeMin: 0.035,
      sizeMax: 0.075,
      backMin: 0.5,
      backMax: 1.4,
      lateral: 0.14,
      opacity: 0.5,
    },
  }),
  style({
    id: 'twins',
    label: '双生星',
    heads: [
      { offset: -0.2, color: '#ffe3a6', size: 0.8 },
      { offset: 0.2, color: '#b9ecff', size: 0.8 },
    ],
    trails: [
      { offset: -0.2, color: '#ffdca0', opacity: 0.85, width: 0.13, length: 2.35 },
      { offset: 0.2, color: '#9bdcff', opacity: 0.85, width: 0.13, length: 2.35 },
    ],
    path: { lift: 0.65, sway: 0.3 },
    burst: { count: 34, colors: ['#ffe3a6', '#b9ecff', '#ffffff', '#ffd3a1'], life: 1.0 },
    flash: { color: '#fff0d0' },
  }),
  style({
    id: 'aurora',
    label: '极光螺旋',
    heads: [{ offset: 0, color: '#effff8', size: 0.9 }],
    trails: [
      { offset: -0.16, color: '#7dffc8', opacity: 0.8, width: 0.1, length: 2.85 },
      { offset: 0, color: '#7fdcff', opacity: 0.8, width: 0.1, length: 2.85 },
      { offset: 0.16, color: '#b7a4ff', opacity: 0.8, width: 0.1, length: 2.85 },
    ],
    path: { lift: 0.7, sway: 0.5, wiggle: 0.4, waves: 2 },
    duration: { base: 1.1, spread: 0.25 },
    burst: { count: 38, colors: AURORA, life: 1.05 },
    flash: { color: '#b7ffe3' },
  }),
  style({
    id: 'ember',
    label: '红宝余烬',
    heads: [{ offset: 0, color: '#ffe3c2', size: 1.0 }],
    trails: [{ offset: 0, color: '#ff8150', opacity: 0.9, width: 0.22, length: 2.0 }],
    path: { lift: 0.45, sway: 0.3 },
    burst: {
      count: 40,
      colors: EMBER,
      gravity: 3.0,
      speedMin: 1.15,
      speedMax: 2.6,
      life: 1.0,
    },
    flash: { color: '#ffb07a' },
    sparks: {
      count: 6,
      colors: ['#ffd58c', '#ff9a54', '#ff6c48', '#ffe0b0'],
      sizeMin: 0.05,
      sizeMax: 0.13,
      backMin: 0.3,
      backMax: 1.5,
      lateral: 0.12,
      opacity: 0.6,
    },
  }),
  style({
    id: 'prism',
    label: '幻彩棱镜',
    heads: [{ offset: 0, color: '#ffffff', size: 0.85 }],
    trails: [
      { offset: -0.14, color: '#ff9ed6', opacity: 0.72, width: 0.08, length: 2.55 },
      { offset: 0, color: '#ffe18e', opacity: 0.72, width: 0.08, length: 2.55 },
      { offset: 0.14, color: '#8fe6ff', opacity: 0.72, width: 0.08, length: 2.55 },
    ],
    path: { lift: 0.6, sway: 0.4, wiggle: 0.2, waves: 2 },
    duration: { base: 0.9, spread: 0.25 },
    burst: { count: 36, colors: PRISM, life: 1.0 },
    flash: { color: '#fff5d6' },
  }),
  style({
    id: 'silver',
    label: '银丝月环',
    headTexture: 'star',
    heads: [{ offset: 0, color: '#ffffff', size: 0.92 }],
    trails: [{ offset: 0, color: '#dfe9ff', opacity: 0.8, width: 0.15, length: 2.9 }],
    path: { lift: 0.7, sway: 0.25 },
    duration: { base: 1.15, spread: 0.3 },
    burst: { count: 32, colors: SILVER, life: 1.05, gravity: 1.8 },
    flash: { color: '#eef5ff' },
    ring: { color: '#e8f2ff', scale: 0.78, opacity: 0.7, spin: 1.6 },
  }),
  style({
    id: 'violet',
    label: '紫罗兰旋涡',
    heads: [{ offset: 0, color: '#f0e2ff', size: 0.92 }],
    trails: [
      { offset: -0.16, color: '#c8a6ff', opacity: 0.8, width: 0.14, length: 2.9 },
      { offset: 0.16, color: '#8ea0ff', opacity: 0.8, width: 0.14, length: 2.9 },
    ],
    path: { lift: 0.75, sway: 0.45, wiggle: 0.35, waves: 2 },
    duration: { base: 1.2, spread: 0.25 },
    burst: { count: 36, colors: VIOLET, life: 1.1, gravity: 1.5 },
    flash: { color: '#e5d4ff' },
  }),
  style({
    id: 'stardust',
    label: '星屑花火',
    headTexture: 'star',
    heads: [{ offset: 0, color: '#fff4c8', size: 0.9 }],
    trails: [{ offset: 0, color: '#ffd79a', opacity: 0.8, width: 0.14, length: 2.4 }],
    path: { lift: 0.55, sway: 0.35 },
    burst: {
      count: 52,
      colors: STARDUST,
      size: 0.13,
      life: 1.1,
      gravity: 1.8,
      speedMin: 1.0,
      speedMax: 2.8,
      spread: 0.27,
    },
    flash: { color: '#fff2c4', scale: 0.6, life: 0.7 },
    sparks: {
      count: 8,
      colors: ['#fff1b8', '#b2f7d5', '#a5dcff', '#ffa9d6'],
      sizeMin: 0.04,
      sizeMax: 0.115,
      backMin: 0.45,
      backMax: 1.9,
      lateral: 0.24,
      opacity: 0.72,
    },
  }),
]);

export const METEOR_EFFECT_COUNT = METEOR_STYLES.length;

/**
 * Draw from a shuffled bag of effect indexes. Each round contains all ten
 * once, and the first draw of a new round never repeats the previous effect.
 */
export function createMeteorStyleBag(random = Math.random) {
  let bag = [];
  let last = -1;

  function refill() {
    bag = Array.from({ length: METEOR_STYLES.length }, (_, index) => index);
    for (let i = bag.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag.length > 1 && bag[bag.length - 1] === last) {
      const j = Math.floor(random() * (bag.length - 1));
      [bag[bag.length - 1], bag[j]] = [bag[j], bag[bag.length - 1]];
    }
  }

  return {
    next() {
      if (bag.length === 0) refill();
      last = bag.pop();
      return last;
    },
    reset() {
      bag = [];
      last = -1;
    },
  };
}
