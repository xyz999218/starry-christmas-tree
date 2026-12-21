import * as THREE from 'three';
import { TIERS, TREE_TOP_Y, treeRadiusAt } from './tree-shape.js';
import { createGlowTexture, createStarRaysTexture } from './textures.js';
import { TAU, clamp, mulberry32 } from './utils.js';
import { createGift } from './christmas-tree.js';

/**
 * The silver particle show tree.
 *
 * Opening timeline (seconds):
 *   0.0 – 0.9  a silver six-point star floats at the bottom centre
 *   0.9 – 6.8  starlight climbs a conical spiral and settles into the tree;
 *              the white neon helix draws itself as the particles rise
 *   5.6 – 7.9  red / green / gold baubles and snowflake ornaments wake up
 *              from the lower branches to the top, one after another
 *   5.4 – 7.0  the lake ice and its expanding rings appear
 *   7.6 – 9.8  "Merry Christmas" is shown by the page
 * The tree then stays in a softly twinkling steady state.
 */
export const TREE_SHOW_DURATION = 9.8;
const SHOW = {
  growStart: 0.9,
  growEnd: 6.8,
  starEnd: 2.6,
  ornamentStart: 6.0,
  ornamentSpan: 1.85,
  topStart: 6.15,
  lakeStart: 5.85,
};

const DUST_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  attribute vec3 aStart;
  uniform float uTime;
  uniform float uViewScale;
  uniform float uShow;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float local = clamp((uShow - aDelay) / 0.22, 0.0, 1.0);
    if (local <= 0.0001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float ease = local * local * (3.0 - 2.0 * local);
    float swirl = sin(local * 3.14159265);
    vec3 pos = mix(aStart, position, ease);
    pos += vec3(
      sin(aPhase * 6.283 + uTime * 1.35 + local * 4.0),
      cos(aPhase * 4.7 + uTime * 0.9 + local * 3.0) * 0.55,
      cos(aPhase * 5.3 + uTime * 1.15 + local * 3.4)
    ) * 0.15 * swirl * (1.0 - ease * 0.5);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    float speed = 0.55 + fract(aPhase * 9.17) * 1.6;
    float twinkle = 0.5 + 0.5 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vAlpha = (0.46 + 0.54 * twinkle) * (0.52 + 0.48 * ease);
    float size = aSize * uViewScale / max(1.0, -mv.z)
      * (0.78 + 0.34 * twinkle) * (0.62 + 0.5 * ease) * 1.18;
    gl_PointSize = clamp(size, 1.4, 24.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const DUST_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = 1.0 - smoothstep(0.0, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.32, d);
    float az = atan(q.y, q.x);
    float ray = pow(max(0.0, 0.5 + 0.5 * cos(az * 4.0 + 0.2)), 12.0)
      * (1.0 - smoothstep(0.08, 1.0, d)) * smoothstep(0.02, 0.32, d);
    float alpha = clamp(pow(halo, 2.1) * 0.48 + pow(core, 2.0) * 0.95 + ray * 0.22, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const TRAIL_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aParam;
  attribute float aPhase;
  attribute float aSeed;
  uniform float uTime;
  uniform float uViewScale;
  uniform float uHead;
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    if (aParam > uHead || uHead <= 0.0001 || uFade <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float behind = max(0.0, uHead - aParam);
    float spread = (0.055 + aParam * 0.42) * smoothstep(0.0, 0.32, behind);
    vec3 pos = position + vec3(
      sin(aSeed * 19.7 + uTime * 0.9),
      cos(aSeed * 13.1 + uTime * 0.65) * 0.62,
      sin(aSeed * 23.3 + uTime * 0.75)
    ) * spread;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.1 + aSeed * 2.0) + aPhase * 6.283);
    vColor = color;
    vTwinkle = twinkle;
    vAlpha = (0.28 + 0.72 * aParam) * (0.48 + 0.52 * twinkle) * uFade;
    float headBoost = exp(-behind * 14.0) * 0.7;
    float size = aSize * (0.42 + 0.95 * aParam) * (1.0 + headBoost)
      * uViewScale / max(1.0, -mv.z) * (0.72 + 0.4 * twinkle);
    gl_PointSize = clamp(size, 1.4, 25.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const TRAIL_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTwinkle;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = 1.0 - smoothstep(0.0, 1.0, d);
    float core = 1.0 - smoothstep(0.0, 0.3, d);
    float az = atan(q.y, q.x);
    float ray = pow(max(0.0, 0.5 + 0.5 * cos(az * 4.0 + 0.2)), 10.0)
      * (1.0 - smoothstep(0.05, 1.0, d)) * smoothstep(0.03, 0.3, d);
    float alpha = clamp(pow(halo, 2.0) * 0.58 + pow(core, 2.0) * 0.96 + ray * 0.24, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const NEON_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NEON_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uOpacity;
  uniform float uCore;
  varying vec2 vUv;
  void main() {
    if (vUv.x > uReveal) discard;
    float wave = 0.72 + 0.28 * sin(vUv.x * 76.0 - uTime * 3.4);
    float soft = 0.55 + 0.45 * sin(vUv.y * 3.14159265);
    float tip = smoothstep(0.0, 0.02, vUv.x) * (1.0 - smoothstep(0.975, 1.0, vUv.x));
    vec3 col = mix(vec3(0.70, 0.85, 1.0), vec3(1.0), wave);
    float a = uOpacity * (0.45 + 0.55 * wave) * soft * tip;
    gl_FragColor = vec4(col * (0.85 + 0.35 * wave) * (uCore + 0.4), a);
  }
`;

const RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float edge = 1.0 - smoothstep(0.74, 1.0, r);
    float w1 = sin((r * 22.0 - uTime * 1.35) * 3.14159265) * 0.5 + 0.5;
    float w2 = sin((r * 14.0 - uTime * 0.86) * 3.14159265 + 1.0) * 0.5 + 0.5;
    w1 = pow(w1, 16.0);
    w2 = pow(w2, 24.0);
    float fill = exp(-r * r * 5.0) * 0.10;
    float intensity = (w1 * 0.95 + w2 * 0.58 + fill) * edge * uReveal;
    gl_FragColor = vec4(vec3(0.58, 0.80, 1.0) * intensity, intensity);
  }
`;

const RING_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SILVER = {
  white: '#f7fbff',
  silver: '#dbe9ff',
  ice: '#bcdcff',
  cool: '#9fc6ff',
  gold: '#ffe3ae',
  mint: '#d7fff4',
};

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(1e-6, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const u = clamp(t, 0, 1) - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

function createPolygonShape(points, outer, inner) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / points;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createSnowflakeTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(165, 215, 255, 0.95)';
  ctx.shadowBlur = 10;
  for (let i = 0; i < 6; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.strokeStyle = 'rgba(248, 252, 255, 0.98)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size * 0.40);
    ctx.stroke();
    ctx.lineWidth = 4.2;
    for (const [along, length] of [[0.17, 0.105], [0.28, 0.08]]) {
      const y = -size * along;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size * length, y + size * length * 0.65);
      ctx.moveTo(0, y);
      ctx.lineTo(-size * length, y + size * length * 0.65);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.40);
    ctx.lineTo(size * 0.035, -size * 0.44);
    ctx.lineTo(0, -size * 0.43);
    ctx.lineTo(-size * 0.035, -size * 0.44);
    ctx.closePath();
    ctx.fillStyle = 'rgba(250, 253, 255, 0.98)';
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(250, 253, 255, 0.95)';
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

function tierPoint(tier, t, angle) {
  const lobe = Math.cos(tier.lobes * angle + tier.phase * 1.65);
  const lobeFine = Math.cos((tier.lobes * 2 + 1) * angle + tier.phase * 0.7);
  const ruffle = 1 + 0.115 * lobe * Math.pow(t, 1.8) + 0.032 * lobeFine * Math.pow(t, 1.15);
  const theta = angle + tier.twist * t;
  const r = tier.radius * Math.pow(t, 0.92) * ruffle;
  const y = tier.baseY + tier.height * (1 - t) - 0.16 * Math.pow(t, 3) * (0.55 + 0.45 * lobe);
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
}

/** Smooth cone envelope: keeps the neon spiral elegant rather than following tier steps. */
function smoothTreeRadius(y) {
  const t = clamp((TREE_TOP_Y - y) / (TREE_TOP_Y - 1.35), 0, 1);
  return 3.18 * Math.pow(t, 0.86);
}

/**
 * The opening light ribbon. It starts at the six-point star at the bottom
 * centre and winds right-upwards in a cone, becoming the tree's helix.
 */
function introSpiralPoint(p) {
  const t = clamp(p, 0, 1);
  const y = 1.10 + t * (TREE_TOP_Y - 0.34 - 1.10);
  const radius = Math.max(0.012, smoothTreeRadius(y) * Math.pow(t, 0.35));
  const angle = -0.55 + t * TAU * 2.8;
  return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

function pushSpiralTube(rotationGroup, y0, y1, turns, radius, material, tubularSegments = 380) {
  const points = [];
  const count = 160;
  for (let i = 0; i <= count; i += 1) {
    const t = i / count;
    const y = y0 + (y1 - y0) * t;
    const angle = 0.35 + t * TAU * turns;
    const r = smoothTreeRadius(y) + 0.055;
    points.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, radius, 6, false);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 8;
  rotationGroup.add(mesh);
  return mesh;
}

export class ChristmasTree {
  constructor({ quality = 'high' } = {}) {
    this.quality = quality;
    this.root = new THREE.Group();
    this.root.name = 'neon-starlight-tree';
    this.root.position.y = 0.04;
    this.rotationGroup = new THREE.Group();
    this.rotationGroup.name = 'rotating-neon-tree';
    this.root.add(this.rotationGroup);

    // Let the boot loader fade before the six-point star's first beat.
    this.showTime = -0.75;
    this.introActive = true;
    this.showComplete = false;
    this._neonMaterials = [];
    this._ornaments = [];
    this._lights = [];
    this._starMotes = null;

    const random = mulberry32(0x5eedc0de);
    const palette = (name) => new THREE.Color(SILVER[name]);

    // ------------------------------------------------------------------
    // Silver particle tree body
    // ------------------------------------------------------------------
    const positions = [];
    const colors = [];
    const sizes = [];
    const phases = [];
    const delays = [];
    const starts = [];

    const pickColor = (weighted) => {
      const roll = random();
      let acc = 0;
      for (const [name, weight] of weighted) {
        acc += weight;
        if (roll <= acc) return palette(name);
      }
      return palette(weighted[weighted.length - 1][0]);
    };

    const pushStar = (x, y, z, color, size) => {
      const h = clamp((y - 1.25) / (TREE_TOP_Y - 1.25), 0, 1);
      const delay = clamp(0.03 + h * 0.66 + (random() - 0.5) * 0.045, 0.025, 0.78);
      const start = introSpiralPoint(delay);
      positions.push(x, y, z);
      colors.push(color.r, color.g, color.b);
      sizes.push(size);
      phases.push(random());
      delays.push(delay);
      starts.push(start.x, start.y, start.z);
    };

    const rimPal = [['white', 0.50], ['silver', 0.26], ['ice', 0.17], ['gold', 0.07]];
    const upperPal = [['silver', 0.34], ['white', 0.29], ['ice', 0.23], ['cool', 0.10], ['gold', 0.04]];
    const fillPal = [['silver', 0.35], ['white', 0.27], ['ice', 0.22], ['cool', 0.10], ['gold', 0.06]];
    const volumePal = [['silver', 0.33], ['white', 0.24], ['ice', 0.22], ['cool', 0.14], ['gold', 0.07]];
    const trunkPal = [['white', 0.52], ['silver', 0.30], ['gold', 0.18]];

    for (const tier of TIERS) {
      const rimCount = 180;
      for (let i = 0; i < rimCount; i += 1) {
        const angle = (i / rimCount) * TAU + (random() - 0.5) * 0.035;
        const p = tierPoint(tier, 0.975 + random() * 0.02, angle);
        const bright = random() > 0.9;
        pushStar(p.x, p.y + (random() - 0.5) * 0.04, p.z,
          pickColor(rimPal), (bright ? 0.085 : 0.038) + random() * (bright ? 0.048 : 0.036));
      }
      for (let i = 0; i < 150; i += 1) {
        const p = tierPoint(tier, 0.73 + random() * 0.08, random() * TAU);
        pushStar(p.x, p.y, p.z, pickColor(upperPal), 0.026 + random() * 0.039 + (random() > 0.92 ? 0.028 : 0));
      }
      for (let i = 0; i < 110; i += 1) {
        const p = tierPoint(tier, 0.46 + random() * 0.1, random() * TAU);
        pushStar(p.x, p.y, p.z, pickColor(fillPal), 0.020 + random() * 0.031);
      }
      for (let i = 0; i < 360; i += 1) {
        const p = tierPoint(tier, 0.1 + Math.pow(random(), 0.78) * 0.9, random() * TAU);
        const k = 0.96 + random() * 0.08;
        pushStar(p.x * k, p.y + (random() - 0.5) * 0.1, p.z * k,
          pickColor(fillPal), 0.014 + Math.pow(random(), 1.8) * 0.036);
      }
    }

    for (let i = 0; i < 2000; i += 1) {
      const y = 1.35 + random() * 6.72;
      const radius = treeRadiusAt(y) * (0.06 + 0.92 * Math.sqrt(random()));
      const angle = random() * TAU;
      pushStar(Math.cos(angle) * radius, y, Math.sin(angle) * radius,
        pickColor(volumePal), 0.012 + Math.pow(random(), 1.8) * 0.032);
    }

    for (let i = 0; i < 150; i += 1) {
      const y = 0.35 + random() * 1.25;
      const radius = 0.05 + Math.pow(random(), 1.6) * 0.25;
      const angle = random() * TAU;
      pushStar(Math.cos(angle) * radius, y, Math.sin(angle) * radius,
        pickColor(trunkPal), 0.018 + Math.pow(random(), 1.5) * 0.039);
    }

    // A soft continuous silver veil between the ornate tiers, so the tree
    // always reads as a full cone while the ribbon is growing.
    const veilPal = [['white', 0.50], ['silver', 0.30], ['ice', 0.18], ['gold', 0.02]];
    for (let i = 0; i < 1650; i += 1) {
      const y = 1.48 + random() * 6.34;
      const angle = random() * TAU;
      const r = smoothTreeRadius(y) * (0.82 + random() * 0.2);
      pushStar(Math.cos(angle) * r, y + (random() - 0.5) * 0.14, Math.sin(angle) * r,
        pickColor(veilPal), 0.032 + Math.pow(random(), 1.5) * 0.050);
    }

    // Larger silver-white fairy lights nestled into the branches add the
    // readable twinkle that makes the silhouette warm and alive.
    for (let i = 0; i < 680; i += 1) {
      const y = 1.55 + Math.pow(random(), 0.88) * (TREE_TOP_Y - 1.9);
      const angle = random() * TAU;
      const r = smoothTreeRadius(y) * (0.90 + random() * 0.12);
      pushStar(Math.cos(angle) * r, y, Math.sin(angle) * r,
        pickColor(i % 7 === 0 ? [['gold', 0.8], ['white', 0.2]] : [['white', 0.6], ['silver', 0.28], ['ice', 0.12]]),
        0.070 + random() * 0.060);
    }

    // Shuffle so the adaptive-quality drawRange thins every part of the tree,
    // not only the top. The shader delay still controls the bottom-to-top build.
    const particleCount = positions.length / 3;
    const order = Array.from({ length: particleCount }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const shuffled = (arr, stride) => {
      const out = new Array(arr.length);
      for (let i = 0; i < particleCount; i += 1) {
        for (let s = 0; s < stride; s += 1) out[i * stride + s] = arr[order[i] * stride + s];
      }
      return out;
    };

    this.dustCount = particleCount;
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.Float32BufferAttribute(shuffled(positions, 3), 3));
    dustGeometry.setAttribute('color', new THREE.Float32BufferAttribute(shuffled(colors, 3), 3));
    dustGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(shuffled(sizes, 1), 1));
    dustGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(shuffled(phases, 1), 1));
    dustGeometry.setAttribute('aDelay', new THREE.Float32BufferAttribute(shuffled(delays, 1), 1));
    dustGeometry.setAttribute('aStart', new THREE.Float32BufferAttribute(shuffled(starts, 3), 3));
    this.dustGeometry = dustGeometry;
    this.dustUniforms = {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
      uShow: { value: 0 },
    };
    const dustMaterial = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      uniforms: this.dustUniforms,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.dust = new THREE.Points(dustGeometry, dustMaterial);
    this.dust.name = 'silver-particle-tree';
    this.dust.frustumCulled = false;
    this.dust.renderOrder = 5;
    this.rotationGroup.add(this.dust);

    // ------------------------------------------------------------------
    // The silver-white particle light ribbon (intro)
    // ------------------------------------------------------------------
    const trailCount = 2600;
    const trailPositions = [];
    const trailColors = [];
    const trailParams = [];
    const trailSizes = [];
    const trailPhases = [];
    const trailSeeds = [];
    const trailPal = [['white', 0.52], ['silver', 0.28], ['ice', 0.20]];
    for (let i = 0; i < trailCount; i += 1) {
      // Bias slightly toward the early part of the flight, where it starts thin.
      const p = Math.pow(random(), 0.9);
      const point = introSpiralPoint(p);
      trailPositions.push(point.x, point.y, point.z);
      const color = pickColor(trailPal);
      trailColors.push(color.r, color.g, color.b);
      trailParams.push(p);
      trailSizes.push(0.022 + Math.pow(random(), 1.4) * 0.045);
      trailPhases.push(random());
      trailSeeds.push(random());
    }
    const trailGeometry = new THREE.BufferGeometry();
    trailGeometry.setAttribute('position', new THREE.Float32BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute('color', new THREE.Float32BufferAttribute(trailColors, 3));
    trailGeometry.setAttribute('aParam', new THREE.Float32BufferAttribute(trailParams, 1));
    trailGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(trailSizes, 1));
    trailGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(trailPhases, 1));
    trailGeometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(trailSeeds, 1));
    this.trailCount = trailCount;
    this.trailGeometry = trailGeometry;
    this.trailUniforms = {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
      uHead: { value: 0 },
      uFade: { value: 1 },
    };
    const trailMaterial = new THREE.ShaderMaterial({
      vertexShader: TRAIL_VERTEX,
      fragmentShader: TRAIL_FRAGMENT,
      uniforms: this.trailUniforms,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.trail = new THREE.Points(trailGeometry, trailMaterial);
    this.trail.name = 'silver-spiral-ribbon';
    this.trail.frustumCulled = false;
    this.trail.renderOrder = 7;
    this.root.add(this.trail);

    this.trailHead = new THREE.Sprite(new THREE.SpriteMaterial({
      map: createGlowTexture(256),
      color: '#f4faff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    }));
    this.trailHead.scale.setScalar(0.6);
    this.trailHead.renderOrder = 10;
    this.root.add(this.trailHead);
    this.headLight = new THREE.PointLight('#d5eaff', 0, 9, 2);
    this.root.add(this.headLight);

    // ------------------------------------------------------------------
    // White neon helix wrapped round the tree
    // ------------------------------------------------------------------
    this.neonUniforms = {
      core: { uTime: { value: 0 }, uReveal: { value: 0 }, uOpacity: { value: 0.88 }, uCore: { value: 1.0 } },
      halo: { uTime: { value: 0 }, uReveal: { value: 0 }, uOpacity: { value: 0.17 }, uCore: { value: 0.25 } },
    };
    this.neonCore = pushSpiralTube(
      this.rotationGroup, 1.45, TREE_TOP_Y - 0.32, 3.35, 0.018,
      new THREE.ShaderMaterial({
        vertexShader: NEON_VERTEX,
        fragmentShader: NEON_FRAGMENT,
        uniforms: this.neonUniforms.core,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
      440,
    );
    this.neonHalo = pushSpiralTube(
      this.rotationGroup, 1.45, TREE_TOP_Y - 0.32, 3.35, 0.055,
      new THREE.ShaderMaterial({
        vertexShader: NEON_VERTEX,
        fragmentShader: NEON_FRAGMENT,
        uniforms: this.neonUniforms.halo,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
      360,
    );

    // ------------------------------------------------------------------
    // Baubles (red / green / gold) and snowflake hanging ornaments
    // ------------------------------------------------------------------
    this.ornamentGroup = new THREE.Group();
    this.ornamentGroup.name = 'baubles-and-snowflakes';
    this.rotationGroup.add(this.ornamentGroup);

    const sphereGeometry = new THREE.SphereGeometry(1, 20, 14);
    const snowflakeTexture = createSnowflakeTexture();
    const specs = [];
    const angleOffset = random() * TAU;
    const ballColors = [
      { name: 'red', color: '#8f1e2e', emissive: '#d34a5b' },
      { name: 'green', color: '#0c5748', emissive: '#2fa987' },
      { name: 'gold', color: '#a97b3e', emissive: '#dfa856' },
    ];
    const ballCounts = [16, 15, 15];
    for (let c = 0; c < 3; c += 1) {
      for (let i = 0; i < ballCounts[c]; i += 1) {
        const y = 1.9 + Math.pow(random(), 0.82) * (TREE_TOP_Y - 2.25);
        const angle = angleOffset + random() * TAU;
        const radius = treeRadiusAt(y) * 1.04 + 0.045;
        specs.push({
          kind: 'ball', colorSpec: ballColors[c],
          x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius,
          size: (c === 2 ? 0.054 : 0.059) + random() * 0.036, phase: random() * TAU,
        });
      }
    }
    for (let i = 0; i < 22; i += 1) {
      const y = 1.85 + Math.pow(random(), 0.86) * (TREE_TOP_Y - 2.2);
      const angle = angleOffset + random() * TAU;
      const radius = treeRadiusAt(y) * 1.07 + 0.06;
      specs.push({
        kind: 'snowflake',
        x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius,
        size: 0.20 + random() * 0.12, phase: random() * TAU,
        spin: (random() - 0.5) * 0.55,
      });
    }
    // Light up the tree from the bottom branches to the top, one after another.
    specs.sort((a, b) => a.y - b.y + (random() - 0.5) * 0.45);
    specs.forEach((spec, index) => {
      const delay = SHOW.ornamentStart + (index / Math.max(1, specs.length - 1)) * SHOW.ornamentSpan;
      if (spec.kind === 'ball') {
        const material = new THREE.MeshPhysicalMaterial({
          color: spec.colorSpec.color,
          emissive: spec.colorSpec.emissive,
          emissiveIntensity: 0,
          roughness: 0.18,
          metalness: 0.58,
          clearcoat: 0.8,
          clearcoatRoughness: 0.16,
        });
        const mesh = new THREE.Mesh(sphereGeometry, material);
        mesh.position.set(spec.x, spec.y, spec.z);
        mesh.scale.setScalar(0.0001);
        mesh.rotation.set(random() * 0.6, random() * TAU, random() * 0.4);
        mesh.visible = false;
        mesh.renderOrder = 6;
        this.ornamentGroup.add(mesh);
        this._ornaments.push({
          kind: 'ball', mesh, material, baseSize: spec.size, delay, phase: spec.phase,
          twinkle: 1.0 + random() * 1.6, spin: (random() - 0.5) * 0.35, emissive: 1.15,
        });
      } else {
        const material = new THREE.SpriteMaterial({
          map: snowflakeTexture,
          color: iColor(random, '#f7fbff', '#bfe0ff'),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: true,
          blending: THREE.AdditiveBlending,
          fog: false,
        });
        const sprite = new THREE.Sprite(material);
        sprite.position.set(spec.x, spec.y, spec.z);
        sprite.scale.setScalar(0.0001);
        sprite.renderOrder = 7;
        sprite.visible = false;
        this.ornamentGroup.add(sprite);
        this._ornaments.push({
          kind: 'snowflake', mesh: sprite, material, baseSize: spec.size, delay, phase: spec.phase,
          twinkle: 0.9 + random() * 1.5, spin: spec.spin, rotation: (random() - 0.5) * 0.25,
        });
      }
    });

    // ------------------------------------------------------------------
    // White-silver tree top star with flickering rays
    // ------------------------------------------------------------------
    const topGroup = new THREE.Group();
    topGroup.name = 'top-star';
    const topGeometry = new THREE.ExtrudeGeometry(createPolygonShape(5, 0.60, 0.26), {
      depth: 0.15, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.03,
      bevelThickness: 0.03, curveSegments: 2,
    });
    topGeometry.center();
    this.topMaterial = new THREE.MeshStandardMaterial({
      color: '#d3e5ff',
      emissive: '#7ebeff',
      emissiveIntensity: 0.45,
      metalness: 0.36,
      roughness: 0.28,
    });
    this.topStarMesh = new THREE.Mesh(topGeometry, this.topMaterial);
    topGroup.add(this.topStarMesh);
    this.topRaysMaterial = new THREE.MeshBasicMaterial({
      map: createStarRaysTexture(512),
      color: '#e5f3ff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
      side: THREE.DoubleSide,
    });
    this.topRays = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 2.65), this.topRaysMaterial);
    this.topRays.position.z = -0.3;
    this.topRays.renderOrder = 9;
    topGroup.add(this.topRays);
    this.topHaloMaterial = new THREE.SpriteMaterial({
      map: createGlowTexture(256),
      color: '#cfe8ff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.topHalo = new THREE.Sprite(this.topHaloMaterial);
    this.topHalo.scale.setScalar(1.65);
    this.topHalo.position.z = 0.1;
    this.topHalo.renderOrder = 8;
    topGroup.add(this.topHalo);
    this.topCoreMaterial = new THREE.SpriteMaterial({
      map: createGlowTexture(256),
      color: '#ffffff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.topCore = new THREE.Sprite(this.topCoreMaterial);
    this.topCore.scale.setScalar(0.72);
    this.topCore.position.z = 0.25;
    this.topCore.renderOrder = 10;
    topGroup.add(this.topCore);
    this.starPivot = new THREE.Group();
    this.starPivot.position.set(0, TREE_TOP_Y + 0.5, 0);
    this.starPivot.add(topGroup);
    this.starPivot.visible = false;
    this.root.add(this.starPivot);
    this.starGroup = topGroup;
    this.star = this.topStarMesh;
    this.starRays = this.topRays;
    this.starHalo = this.topHalo;
    this.starCore = this.topCore;
    this.starLight = new THREE.PointLight('#d7edff', 0, 16, 2);
    this.starLight.position.set(0, TREE_TOP_Y + 0.45, 1.1);
    this.root.add(this.starLight);

    // ------------------------------------------------------------------
    // Lake ice and expanding light rings at the base
    // ------------------------------------------------------------------
    this.lakeReveal = 0;
    const lakeGeometry = new THREE.CircleGeometry(8.7, 96);
    this.lakeIce = new THREE.Mesh(lakeGeometry, new THREE.MeshBasicMaterial({
      color: '#04152c',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      fog: false,
    }));
    this.lakeIce.rotation.x = -Math.PI / 2;
    this.lakeIce.position.y = 0.008;
    this.lakeIce.renderOrder = 1;
    this.root.add(this.lakeIce);
    this.ringUniforms = { uTime: { value: 0 }, uReveal: { value: 0 } };
    this.lakeRings = new THREE.Mesh(lakeGeometry, new THREE.ShaderMaterial({
      vertexShader: RING_VERTEX,
      fragmentShader: RING_FRAGMENT,
      uniforms: this.ringUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    }));
    this.lakeRings.rotation.x = -Math.PI / 2;
    this.lakeRings.position.y = 0.018;
    this.lakeRings.renderOrder = 2;
    this.root.add(this.lakeRings);

    // ------------------------------------------------------------------
    // The silver six-point star at the bottom centre
    // ------------------------------------------------------------------
    this.baseStarGroup = new THREE.Group();
    this.baseStarGroup.name = 'silver-six-point-star';
    this.baseStarGroup.position.set(0, 1.28, 1.5);
    const sixGeometry = new THREE.ExtrudeGeometry(createPolygonShape(6, 0.64, 0.265), {
      depth: 0.075, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.024,
      bevelThickness: 0.024, curveSegments: 2,
    });
    sixGeometry.center();
    this.baseStarMaterial = new THREE.MeshStandardMaterial({
      color: '#dfeeff',
      emissive: '#76b4ff',
      emissiveIntensity: 1.0,
      metalness: 0.62,
      roughness: 0.24,
    });
    this.baseStarMesh = new THREE.Mesh(sixGeometry, this.baseStarMaterial);
    this.baseStarGroup.add(this.baseStarMesh);
    this.baseHaloMaterial = new THREE.SpriteMaterial({
      map: createGlowTexture(256),
      color: '#cce7ff',
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.baseHalo = new THREE.Sprite(this.baseHaloMaterial);
    this.baseHalo.scale.setScalar(2.5);
    this.baseStarGroup.add(this.baseHalo);
    this.baseCoreMaterial = new THREE.SpriteMaterial({
      map: createGlowTexture(256),
      color: '#ffffff',
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.baseCore = new THREE.Sprite(this.baseCoreMaterial);
    this.baseCore.scale.setScalar(0.8);
    this.baseStarGroup.add(this.baseCore);
    this.root.add(this.baseStarGroup);
    this.baseStarLight = new THREE.PointLight('#d2eaff', 4.2, 8, 2);
    this.baseStarLight.position.set(0, 1.25, 2.0);
    this.root.add(this.baseStarLight);

    // A few floating motes surrounding the six-point star.
    const moteCount = 82;
    const motePositions = [];
    for (let i = 0; i < moteCount; i += 1) {
      const angle = random() * TAU;
      const radius = 0.55 + Math.pow(random(), 0.8) * 1.8;
      motePositions.push(
        Math.cos(angle) * radius,
        (random() - 0.5) * 1.55,
        Math.sin(angle) * radius * 0.55 + 0.25,
      );
    }
    const moteGeometry = new THREE.BufferGeometry();
    moteGeometry.setAttribute('position', new THREE.Float32BufferAttribute(motePositions, 3));
    this.starMoteMaterial = new THREE.PointsMaterial({
      color: '#e4f3ff',
      size: 0.055,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this._starMotes = new THREE.Points(moteGeometry, this.starMoteMaterial);
    this._starMotes.position.set(0, 1.3, 1.5);
    this._starMotes.renderOrder = 6;
    this.root.add(this._starMotes);

    // ------------------------------------------------------------------
    // Gifts (kept as a warm anchor at the foot of the tree; introduced late)
    // ------------------------------------------------------------------
    this.giftGroup = new THREE.Group();
    this.giftGroup.name = 'gift-boxes';
    const giftConfigs = [
      { width: 0.9, height: 0.62, depth: 0.82, color: '#8f2435', ribbonColor: '#e3c182', position: [-2.35, 0.1, 2.2], rotation: 0.25 },
      { width: 0.7, height: 0.48, depth: 0.7, color: '#145244', ribbonColor: '#d4b578', position: [2.15, 0.08, 1.9], rotation: -0.32 },
      { width: 0.8, height: 0.55, depth: 0.64, color: '#243866', ribbonColor: '#d6d2cb', position: [-3.0, 0.04, 0.35], rotation: 0.72 },
      { width: 0.66, height: 0.44, depth: 0.68, color: '#9c7135', ribbonColor: '#7c1f2c', position: [2.8, 0.06, 0.1], rotation: -0.58 },
      { width: 0.56, height: 0.36, depth: 0.54, color: '#7d2130', ribbonColor: '#dcc7a0', position: [0.6, 0.04, 2.65], rotation: 0.18 },
      { width: 0.54, height: 0.34, depth: 0.5, color: '#1f4e68', ribbonColor: '#e6cf9f', position: [-4.05, 0.02, 1.55], rotation: 0.5 },
      { width: 0.62, height: 0.4, depth: 0.56, color: '#b48a51', ribbonColor: '#7e2332', position: [4.0, 0.04, 0.95], rotation: -0.35 },
      { width: 0.44, height: 0.3, depth: 0.42, color: '#e1d3b4', ribbonColor: '#7f2130', position: [3.48, 0.02, 2.35], rotation: 0.22 },
    ];
    for (const config of giftConfigs) this.giftGroup.add(createGift(config));
    this.giftGroup.visible = false;
    this.root.add(this.giftGroup);

    // ------------------------------------------------------------------
    // Coloured light washes (red / green / gold), awakened with the baubles
    // ------------------------------------------------------------------
    this.partyLights = [
      new THREE.PointLight('#ffc38d', 0, 17, 2),
      new THREE.PointLight('#ff9fa9', 0, 17, 2),
      new THREE.PointLight('#8fd8ff', 0, 17, 2),
    ];
    this.partyLights[0].position.set(-4.1, 4.2, 4.2);
    this.partyLights[1].position.set(4.3, 5.2, 3.4);
    this.partyLights[2].position.set(0.6, 2.5, 5.2);
    this.partyLights.forEach((light) => this.root.add(light));
  }

  setViewport(height, fovDeg, pixelRatio) {
    const viewScale = (height / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2))) * pixelRatio;
    if (this.dustUniforms) this.dustUniforms.uViewScale.value = viewScale;
    if (this.trailUniforms) this.trailUniforms.uViewScale.value = viewScale;
  }

  setQuality(level) {
    this.quality = clamp(Math.round(level), 0, 3);
    const ratios = [1, 0.84, 0.58, 0.34];
    if (this.dustGeometry) {
      this.dustGeometry.setDrawRange(0, Math.max(1, Math.floor(this.dustCount * ratios[this.quality])));
    }
    if (this.trailGeometry) {
      this.trailGeometry.setDrawRange(0, Math.max(1, Math.floor(this.trailCount * Math.min(1, ratios[this.quality] + 0.22))));
    }
    // Tiny snowflake sprites are the first ornament type to thin out in eco.
    if (this.ornamentGroup) {
      let snowIndex = 0;
      for (const ornament of this._ornaments) {
        if (ornament.kind !== 'snowflake') continue;
        ornament.cull = this.quality >= 3 && snowIndex % 2 === 1;
        snowIndex += 1;
        if (ornament.cull) ornament.mesh.visible = false;
      }
    }
  }

  startShow() {
    this.showTime = 0;
    this.introActive = true;
    this.showComplete = false;
    this._applyShowState();
  }

  finishShow() {
    this.showTime = TREE_SHOW_DURATION;
    this.introActive = false;
    this.showComplete = true;
    this._applyShowState();
  }

  getShowProgress() {
    return clamp(this.showTime / TREE_SHOW_DURATION, 0, 1);
  }

  /** 0→1 while the particle cone itself is growing (used to hang photos in sync). */
  getGrowProgress() {
    return clamp((this.showTime - SHOW.growStart) / (SHOW.growEnd - SHOW.growStart), 0, 1);
  }

  _applyShowState() {
    const st = this.showTime;
    const uShow = clamp((st - SHOW.growStart) / (SHOW.growEnd - SHOW.growStart), 0, 1);
    this.dustUniforms.uShow.value = uShow;
    this.trailUniforms.uHead.value = clamp(uShow * 1.02, 0, 1);
    this.trailUniforms.uFade.value = 1 - 0.66 * smoothstep(6.8, 8.6, st);
    const neonReveal = Math.pow(uShow, 1.55);
    this.neonUniforms.core.uReveal.value = neonReveal;
    this.neonUniforms.halo.uReveal.value = neonReveal;
    this.giftGroup.visible = st >= 6.1;
    this.starPivot.visible = st >= SHOW.topStart;
  }

  update(delta, time, camera) {
    const dt = clamp(delta, 0, 0.05);
    if (this.introActive) {
      this.showTime += dt;
      if (this.showTime >= TREE_SHOW_DURATION) {
        this.showTime = TREE_SHOW_DURATION;
        this.introActive = false;
        this.showComplete = true;
      }
    }
    const st = this.showTime;
    const growSpan = SHOW.growEnd - SHOW.growStart;
    const uShow = clamp((st - SHOW.growStart) / growSpan, 0, 1);
    const settled = smoothstep(SHOW.growEnd - 0.4, SHOW.growEnd + 0.4, st);
    const topReveal = smoothstep(SHOW.topStart, SHOW.topStart + 0.85, st);
    const lakeReveal = smoothstep(SHOW.lakeStart, SHOW.lakeStart + 1.25, st);

    this.dustUniforms.uTime.value = time;
    this.dustUniforms.uShow.value = uShow;
    this.trailUniforms.uTime.value = time;
    this.trailUniforms.uHead.value = clamp(uShow * 1.02, 0, 1);
    this.trailUniforms.uFade.value = 1 - 0.66 * smoothstep(6.8, 8.6, st);

    const reveal = Math.pow(uShow, 1.55);
    this.neonUniforms.core.uTime.value = time;
    this.neonUniforms.halo.uTime.value = time;
    this.neonUniforms.core.uReveal.value = reveal;
    this.neonUniforms.halo.uReveal.value = reveal;
    this.giftGroup.visible = st >= 6.1;
    this.starPivot.visible = st >= SHOW.topStart;

    // The trail head is a real glowing comet; it vanishes as the tree closes.
    const headP = clamp(uShow * 1.02, 0, 1);
    if (uShow > 0.005 && uShow < 1.01) {
      const head = introSpiralPoint(Math.min(1, headP));
      const fade = (1 - smoothstep(0.94, 1.005, headP));
      this.trailHead.position.copy(head);
      this.trailHead.scale.setScalar(0.5 + headP * 1.15);
      this.trailHead.material.opacity = fade * (0.7 + 0.3 * Math.sin(time * 7.0));
      this.headLight.position.set(head.x, head.y, head.z + 0.2);
      this.headLight.intensity = fade * (4.5 + headP * 8.5);
    } else {
      this.trailHead.material.opacity = 0;
      this.headLight.intensity = 0;
    }

    // Bottom six-point star: floats, breathes and then gives its light to the tree.
    const starFade = 1 - smoothstep(0.06, 0.44, uShow);
    const starBob = Math.sin(time * 1.55) * 0.10;
    this.baseStarGroup.position.y = 1.28 + starBob + (1 - starFade) * 0.3;
    this.baseStarGroup.scale.setScalar(Math.max(0.0001, starFade * (0.96 + Math.sin(time * 1.9) * 0.045)));
    this.baseStarGroup.visible = st < SHOW.starEnd && starFade > 0.005;
    this.baseStarMesh.rotation.z = Math.sin(time * 0.65) * 0.11;
    this.baseStarMesh.rotation.y = Math.sin(time * 0.45) * 0.12;
    this.baseStarMaterial.emissiveIntensity = (0.64 + Math.sin(time * 1.95) * 0.24) * Math.max(0.05, starFade);
    this.baseHaloMaterial.opacity = (0.10 + Math.sin(time * 1.55) * 0.03) * starFade;
    this.baseHalo.scale.setScalar(1.82 + Math.sin(time * 1.35) * 0.24);
    this.baseCoreMaterial.opacity = (0.17 + Math.sin(time * 2.6) * 0.05) * starFade;
    this.baseCore.scale.setScalar(0.52 + Math.sin(time * 2.2) * 0.07);
    this.baseStarLight.intensity = starFade * (2.2 + Math.sin(time * 1.9) * 0.75);
    this.baseStarLight.position.y = 1.25 + starBob;

    if (this._starMotes) {
      this._starMotes.rotation.y = time * 0.18;
      this._starMotes.rotation.z = Math.sin(time * 0.22) * 0.12;
      this._starMotes.position.y = 1.32 + Math.sin(time * 0.7) * 0.08;
      this.starMoteMaterial.opacity = (0.48 + Math.sin(time * 1.1) * 0.15) * starFade;
      this._starMotes.visible = starFade > 0.01;
    }

    // Lake ice and moving outward rings.
    this.lakeReveal = lakeReveal;
    // The dark frozen lake is present from the very first beat so the floating
    // silver star rests over water rather than over bright snow drifts. The
    // expanding light rings still wait until the tree is nearly complete.
    const iceReveal = smoothstep(-0.75, 0.45, st);
    this.lakeIce.material.opacity = 0.30 * iceReveal;
    this.lakeIce.visible = iceReveal > 0.002;
    this.lakeRings.visible = lakeReveal > 0.002;
    this.ringUniforms.uTime.value = time;
    this.ringUniforms.uReveal.value = lakeReveal;

    // Top star: pop in, then keep its rays softly flickering.
    if (this.starPivot.visible) {
      this.starPivot.quaternion.copy(camera.quaternion);
      const starPulse = 1 + Math.sin(time * 1.35) * 0.035;
      const pop = topReveal * (0.94 + 0.06 * easeOutBack(topReveal)) * 0.92;
      this.starGroup.scale.setScalar(Math.max(0.0001, pop * starPulse));
      this.starGroup.rotation.z = Math.sin(time * 0.6) * 0.06;
      this.topRays.rotation.z = time * 0.07;
      this.topMaterial.emissiveIntensity = (0.38 + Math.sin(time * 1.5) * 0.10) * topReveal;
      this.topRaysMaterial.opacity = (0.055 + Math.sin(time * 2.2) * 0.025 + Math.sin(time * 5.7) * 0.010) * topReveal;
      this.topHaloMaterial.opacity = (0.045 + Math.sin(time * 1.75) * 0.018) * topReveal;
      this.topHalo.scale.setScalar(1.48 + Math.sin(time * 1.35) * 0.12);
      this.topCoreMaterial.opacity = (0.09 + Math.sin(time * 2.6) * 0.035) * topReveal;
      this.topCore.scale.setScalar(0.50 + Math.sin(time * 2.15) * 0.08);
      this.starLight.intensity = topReveal * (3.2 + Math.sin(time * 1.8) * 1.1);
    } else {
      this.starLight.intensity = 0;
    }

    // Ornaments wake bottom-to-top, pop with a little overshoot and twinkle.
    for (const o of this._ornaments) {
      const local = clamp((st - o.delay) / 0.48, 0, 1);
      if (local <= 0.0 || o.cull) {
        o.mesh.visible = false;
        continue;
      }
      o.mesh.visible = true;
      const grow = easeOutBack(local);
      const pulse = 0.76 + 0.20 * Math.sin(time * o.twinkle + o.phase)
        + 0.04 * Math.sin(time * o.twinkle * 2.7 + o.phase * 2.0);
      if (o.kind === 'ball') {
        o.mesh.scale.setScalar(Math.max(0.0001, o.baseSize * grow * (0.9 + 0.12 * pulse)));
        o.mesh.rotation.y += dt * o.spin;
        o.material.emissiveIntensity = (0.10 + 0.27 * local) * pulse * o.emissive;
      } else {
        o.mesh.scale.setScalar(Math.max(0.0001, o.baseSize * grow * (0.88 + 0.14 * pulse)));
        o.material.opacity = local * (0.56 + 0.44 * pulse);
        o.material.rotation = o.rotation + Math.sin(time * 0.42 + o.phase) * 0.12;
      }
    }

    // Once the tree has formed, the coloured washes breathe around it.
    const lightOn = smoothstep(5.8, 7.4, st);
    this.partyLights[0].intensity = lightOn * (5.8 + Math.sin(time * 1.3) * 1.9);
    this.partyLights[1].intensity = lightOn * (4.2 + Math.sin(time * 1.05 + 1.6) * 1.5);
    this.partyLights[2].intensity = lightOn * (4.6 + Math.sin(time * 1.5 + 4.2) * 1.6);

    // Keep the update closure honest for debugging: `settled` also marks the
    // transition into the steady twinkle state without changing its scale.
    void settled;
  }
}

function iColor(random, a, b) {
  return new THREE.Color(a).lerp(new THREE.Color(b), random());
}
