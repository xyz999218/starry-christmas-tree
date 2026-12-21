import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TIERS, TREE_TOP_Y, treeRadiusAt } from './tree-shape.js';
import { createGlowTexture, createPaperGrainTexture, createStarRaysTexture } from './textures.js';
import { TAU, mulberry32 } from './utils.js';

const LIGHT_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 1.4 + fract(aPhase * 5.31) * 1.6;
    float twinkle = 0.55 + 0.45 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vTwinkle = twinkle;
    float size = aSize * uViewScale / max(1.0, -mv.z) * (0.76 + 0.32 * twinkle);
    gl_PointSize = clamp(size, 1.6, 22.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const LIGHT_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(q);
    float halo = smoothstep(1.0, 0.0, d);
    float core = smoothstep(0.4, 0.0, d);
    float spikes = smoothstep(0.16, 0.0, q.x) * smoothstep(1.0, 0.12, q.y)
                 + smoothstep(0.16, 0.0, q.y) * smoothstep(1.0, 0.12, q.x);
    float alpha = pow(halo, 2.2) * 0.74 + pow(core, 2.0) * 0.98 + spikes * 0.16;
    vec3 col = vColor * alpha * (0.78 + 0.42 * vTwinkle);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const DUST_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 0.55 + fract(aPhase * 9.17) * 1.8;
    float twinkle = 0.5 + 0.5 * sin(uTime * speed + aPhase * 6.2831853);
    vColor = color;
    vAlpha = 0.28 + 0.72 * twinkle;
    float size = aSize * uViewScale / max(1.0, -mv.z) * (0.74 + 0.34 * twinkle);
    gl_PointSize = clamp(size, 1.2, 17.0);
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
    float halo = smoothstep(1.0, 0.0, d);
    float core = smoothstep(0.32, 0.0, d);
    float spikes = smoothstep(0.14, 0.0, q.x) * smoothstep(1.0, 0.12, q.y)
                 + smoothstep(0.14, 0.0, q.y) * smoothstep(1.0, 0.12, q.x);
    float alpha = clamp(pow(halo, 2.1) * 0.55 + pow(core, 2.0) * 0.95 + spikes * 0.14, 0.0, 1.0) * vAlpha;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const LIGHT_COLORS = [
  '#ffd38a',
  '#fff0d2',
  '#ffbb78',
  '#e9a6a0',
  '#b6bee8',
  '#92d4e6',
  '#a5d7bf',
  '#f2a47e',
];

const DUST_COLORS = {
  white: '#edf5ff',
  blue: '#bfe0ff',
  ice: '#9ad7ff',
  gold: '#ffe0a0',
  warm: '#ffefd2',
  violet: '#d1bfff',
  pink: '#ffbad8',
  mint: '#a8f2da',
};

function createStarShape(outer = 0.66, inner = 0.29) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createStarTopper() {
  const group = new THREE.Group();
  group.name = 'star-topper';

  const geometry = new THREE.ExtrudeGeometry(createStarShape(), {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    curveSegments: 1,
  });
  geometry.center();

  const material = new THREE.MeshStandardMaterial({
    color: '#ffe4a3',
    emissive: '#ffae42',
    emissiveIntensity: 0.55,
    metalness: 0.25,
    roughness: 0.2,
  });

  const star = new THREE.Mesh(geometry, material);
  star.scale.setScalar(0.95);
  star.castShadow = false;
  group.add(star);

  const raysTexture = createStarRaysTexture(512);
  const raysMaterial = new THREE.MeshBasicMaterial({
    map: raysTexture,
    color: '#ffe4ad',
    transparent: true,
    opacity: 0.06,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
    side: THREE.DoubleSide,
  });
  const rays = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), raysMaterial);
  rays.position.z = -0.3;
  rays.renderOrder = 8;
  group.add(rays);

  const haloTexture = createGlowTexture(256);
  const haloMaterial = new THREE.SpriteMaterial({
    map: haloTexture,
    color: '#ffd58a',
    transparent: true,
    opacity: 0.055,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const halo = new THREE.Sprite(haloMaterial);
  halo.scale.setScalar(1.85);
  halo.position.z = 0.12;
  halo.renderOrder = 7;
  group.add(halo);

  const coreMaterial = new THREE.SpriteMaterial({
    map: haloTexture,
    color: '#fff8e6',
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const core = new THREE.Sprite(coreMaterial);
  core.scale.setScalar(0.72);
  core.position.z = 0.25;
  core.renderOrder = 9;
  group.add(core);

  return { group, star, rays, halo, core };
}

let sharedPaperGrain = null;
let sharedBowLoop = null;
let sharedBowTail = null;

function getBowLoopGeometry() {
  if (sharedBowLoop) return sharedBowLoop;
  const shape = new THREE.Shape();
  shape.moveTo(0.012, 0);
  shape.bezierCurveTo(-0.005, 0.1, 0.045, 0.165, 0.125, 0.15);
  shape.bezierCurveTo(0.195, 0.135, 0.245, 0.06, 0.235, 0.005);
  shape.bezierCurveTo(0.225, -0.06, 0.16, -0.125, 0.09, -0.11);
  shape.bezierCurveTo(0.045, -0.1, 0.015, -0.055, 0.012, 0);
  sharedBowLoop = new THREE.ExtrudeGeometry(shape, {
    depth: 0.026,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.006,
    bevelThickness: 0.005,
    curveSegments: 16,
  });
  sharedBowLoop.translate(0, 0, -0.013);
  return sharedBowLoop;
}

function getBowTailGeometry() {
  if (sharedBowTail) return sharedBowTail;
  const shape = new THREE.Shape();
  shape.moveTo(-0.042, 0);
  shape.lineTo(0.042, 0);
  shape.lineTo(0.058, -0.285);
  shape.lineTo(0, -0.24);
  shape.lineTo(-0.058, -0.285);
  shape.closePath();
  sharedBowTail = new THREE.ExtrudeGeometry(shape, {
    depth: 0.013,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: 0.004,
    bevelThickness: 0.004,
    curveSegments: 2,
  });
  sharedBowTail.translate(0, 0, -0.0065);
  return sharedBowTail;
}

export function createGift({ width, height, depth, color, ribbonColor, position, rotation = 0 }) {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  group.rotation.y = rotation;

  if (!sharedPaperGrain) sharedPaperGrain = createPaperGrainTexture(256);
  const paperGrain = sharedPaperGrain;
  const boxMaterial = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.62,
    metalness: 0.02,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
    sheen: 0.32,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#f0dfc6'),
    bumpMap: paperGrain,
    bumpScale: 0.024,
  });
  const ribbonMaterial = new THREE.MeshPhysicalMaterial({
    color: ribbonColor,
    roughness: 0.28,
    metalness: 0.3,
    clearcoat: 0.55,
    clearcoatRoughness: 0.2,
    sheen: 0.35,
    sheenRoughness: 0.45,
    sheenColor: new THREE.Color('#fff0d4'),
    side: THREE.DoubleSide,
  });

  // Softly rounded wrapped package instead of a razor-sharp cube.
  const corner = Math.min(width, height, depth) * 0.05;
  const box = new THREE.Mesh(
    new RoundedBoxGeometry(width, height, depth, 4, corner),
    boxMaterial,
  );
  box.position.y = height / 2;
  box.castShadow = true;
  box.receiveShadow = true;
  group.add(box);

  // A thin settled layer of snow ties the package into the ground rather than
  // letting it float on top as a bare coloured cube.
  const snowLid = new THREE.Mesh(
    new RoundedBoxGeometry(width * 0.975, 0.018, depth * 0.975, 3, 0.0072),
    new THREE.MeshStandardMaterial({
      color: '#cbdbf0',
      roughness: 0.9,
      metalness: 0,
    }),
  );
  snowLid.position.y = height + 0.001;
  snowLid.receiveShadow = true;
  snowLid.castShadow = false;
  group.add(snowLid);

  const ribbonThickness = Math.min(width, depth) * 0.105;
  const over = 0.016;
  const top = height + over;
  const topAlongDepth = new THREE.Mesh(
    new RoundedBoxGeometry(ribbonThickness, 0.02, depth + 0.03, 2, 0.007),
    ribbonMaterial,
  );
  topAlongDepth.position.y = top;
  group.add(topAlongDepth);

  const topAlongWidth = new THREE.Mesh(
    new RoundedBoxGeometry(width + 0.03, 0.02, ribbonThickness, 2, 0.007),
    ribbonMaterial,
  );
  topAlongWidth.position.y = top;
  group.add(topAlongWidth);

  const front = new THREE.Mesh(
    new RoundedBoxGeometry(ribbonThickness, height + 0.015, 0.018, 2, 0.006),
    ribbonMaterial,
  );
  front.position.set(0, height / 2, depth / 2 + 0.006);
  group.add(front);

  const back = front.clone();
  back.position.z = -depth / 2 - 0.006;
  group.add(back);

  const right = new THREE.Mesh(
    new RoundedBoxGeometry(0.018, height + 0.015, ribbonThickness, 2, 0.006),
    ribbonMaterial,
  );
  right.position.set(width / 2 + 0.006, height / 2, 0);
  group.add(right);

  const left = right.clone();
  left.position.x = -width / 2 - 0.006;
  group.add(left);

  // A layered ribbon bow: four solid little loops, a wrapped knot and two
  // swallow-tail ends. Flat shapes read as ribbon far better than round tori.
  const bow = new THREE.Group();
  bow.position.y = top + 0.023;
  const bowScale = Math.min(width, depth) * 0.94;
  const loopGeometry = getBowLoopGeometry();
  for (const side of [-1, 1]) {
    for (let layer = 0; layer < 2; layer += 1) {
      const loop = new THREE.Mesh(loopGeometry, ribbonMaterial);
      const layerScale = layer === 0 ? 1 : 0.78;
      loop.scale.set(
        side * bowScale * layerScale,
        bowScale * layerScale * (layer === 0 ? 0.98 : 0.82),
        layer === 0 ? 1 : 0.86,
      );
      loop.position.set(side * bowScale * 0.012, bowScale * (0.014 + layer * 0.035), layer === 0 ? 0 : -0.015);
      loop.rotation.set(layer === 0 ? -0.07 : 0.1, side * (layer === 0 ? 0.28 : 0.58), side * (layer === 0 ? 0.1 : -0.23));
      bow.add(loop);
    }
  }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(bowScale * 0.055, 12, 9), ribbonMaterial);
  knot.scale.set(1, 0.78, 0.78);
  knot.position.y = bowScale * 0.028;
  bow.add(knot);
  group.add(bow);

  const tailGeometry = getBowTailGeometry();
  for (const side of [-1, 1]) {
    const tail = new THREE.Mesh(
      tailGeometry,
      ribbonMaterial,
    );
    tail.scale.set(bowScale * 1.08, bowScale, 1);
    tail.position.set(side * bowScale * 0.04, top + 0.022, 0.015);
    tail.rotation.set(-Math.PI / 2 + 0.09, 0, side * 0.2);
    group.add(tail);
  }

  return group;
}

/**
 * The point on a foliage tier's surface. The same formula has always described
 * our tree silhouette; it now only guides a cloud of stars instead of solid
 * geometry.
 */
function tierPoint(tier, t, angle) {
  const lobe = Math.cos(tier.lobes * angle + tier.phase * 1.65);
  const lobeFine = Math.cos((tier.lobes * 2 + 1) * angle + tier.phase * 0.7);
  const ruffle = 1 + 0.115 * lobe * Math.pow(t, 1.8) + 0.032 * lobeFine * Math.pow(t, 1.15);
  const theta = angle + tier.twist * t;
  const r = tier.radius * Math.pow(t, 0.92) * ruffle;
  const y = tier.baseY + tier.height * (1 - t) - 0.16 * Math.pow(t, 3) * (0.55 + 0.45 * lobe);
  return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, lobe };
}

/**
 * Restrained jewelry for the starlit tree: small jewel-toned glass beads,
 * champagne drops, gold stars, ice crystals and two tiny gold-bead strands.
 * Instancing keeps the whole layer to a handful of draw calls.
 */
function createTreeDecorations(random) {
  const group = new THREE.Group();
  group.name = 'tree-decorations';
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  // Small, deep-jewelled glass beads. Keeping them tiny and muted lets the
  // starlight remain the main material instead of turning the tree into a
  // toy-shop display.
  const baubleGeometry = new THREE.SphereGeometry(1, 20, 14);
  const baubleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.11,
    metalness: 0.28,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.65,
    transparent: true,
    opacity: 0.94,
  });
  // Warm champagne and pearl dominate; ruby, emerald and sapphire are accents.
  const baublePalette = [
    ['#d8bd8c', 0.17], ['#c8cbd0', 0.14], ['#9d7b47', 0.12],
    ['#7e2638', 0.18], ['#1d6050', 0.14], ['#263f70', 0.15],
    ['#713b63', 0.06], ['#694793', 0.04],
  ];
  const pickJewel = () => {
    let roll = random();
    for (const [hex, weight] of baublePalette) {
      roll -= weight;
      if (roll <= 0) return hex;
    }
    return baublePalette[0][0];
  };
  const baubleCount = 58;
  const baubles = new THREE.InstancedMesh(baubleGeometry, baubleMaterial, baubleCount);
  baubles.name = 'glass-baubles';
  for (let i = 0; i < baubleCount; i += 1) {
    const y = 1.65 + Math.pow(random(), 0.86) * (TREE_TOP_Y - 2.15);
    const angle = random() * TAU;
    const radius = treeRadiusAt(y) * 1.05 + 0.055 + random() * 0.055;
    const size = 0.035 + Math.pow(random(), 1.8) * 0.055;
    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.rotation.set(random() * 0.5, random() * TAU, random() * 0.5);
    dummy.scale.set(size, size * (1 + random() * 0.16), size);
    dummy.updateMatrix();
    baubles.setMatrixAt(i, dummy.matrix);
    color.set(pickJewel());
    baubles.setColorAt(i, color);
  }
  baubles.instanceMatrix.needsUpdate = true;
  if (baubles.instanceColor) baubles.instanceColor.needsUpdate = true;
  baubles.frustumCulled = false;
  group.add(baubles);

  const dropCount = 18;
  const drops = new THREE.InstancedMesh(baubleGeometry, baubleMaterial, dropCount);
  drops.name = 'glass-drops';
  const dropPalette = ['#d1b17a', '#c6ccd4', '#d8c4a0', '#a88b62', '#e6dcc4'];
  for (let i = 0; i < dropCount; i += 1) {
    const y = 1.95 + random() * (TREE_TOP_Y - 2.45);
    const angle = random() * TAU;
    const radius = treeRadiusAt(y) * 1.06 + 0.06;
    const width = 0.026 + random() * 0.022;
    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.rotation.set(0, angle, (random() - 0.5) * 0.25);
    dummy.scale.set(width, width * (1.9 + random() * 0.8), width);
    dummy.updateMatrix();
    drops.setMatrixAt(i, dummy.matrix);
    color.set(dropPalette[Math.floor(random() * dropPalette.length)]);
    drops.setColorAt(i, color);
  }
  drops.instanceMatrix.needsUpdate = true;
  if (drops.instanceColor) drops.instanceColor.needsUpdate = true;
  drops.frustumCulled = false;
  group.add(drops);

  // Tiny gold stars and pale blue crystal sparks catch the fairy lights.
  const starGeometry = new THREE.OctahedronGeometry(1, 0);
  const starMaterial = new THREE.MeshStandardMaterial({
    color: '#ffd891',
    metalness: 0.55,
    roughness: 0.17,
    emissive: '#ffb35a',
    emissiveIntensity: 0.46,
  });
  const starCount = 22;
  const stars = new THREE.InstancedMesh(starGeometry, starMaterial, starCount);
  stars.name = 'gold-star-ornaments';
  for (let i = 0; i < starCount; i += 1) {
    const y = 1.95 + random() * (TREE_TOP_Y - 2.65);
    const angle = random() * TAU;
    const radius = treeRadiusAt(y) * 1.075 + 0.07;
    const size = 0.036 + random() * 0.035;
    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.rotation.set(random() * TAU, random() * TAU, random() * TAU);
    dummy.scale.set(size, size * 1.35, size);
    dummy.updateMatrix();
    stars.setMatrixAt(i, dummy.matrix);
  }
  stars.instanceMatrix.needsUpdate = true;
  stars.frustumCulled = false;
  group.add(stars);

  const crystalMaterial = new THREE.MeshStandardMaterial({
    color: '#c3e0ff',
    emissive: '#70a9e6',
    emissiveIntensity: 0.32,
    metalness: 0.2,
    roughness: 0.06,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const crystalCount = 22;
  const crystals = new THREE.InstancedMesh(starGeometry, crystalMaterial, crystalCount);
  crystals.name = 'crystal-sparks';
  for (let i = 0; i < crystalCount; i += 1) {
    const y = 1.95 + random() * (TREE_TOP_Y - 2.65);
    const angle = random() * TAU;
    const radius = treeRadiusAt(y) * 1.075 + 0.06;
    const width = 0.024 + random() * 0.02;
    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.rotation.set(random() * 0.6, random() * TAU, random() * 0.6);
    dummy.scale.set(width, width * (1.65 + random() * 0.7), width);
    dummy.updateMatrix();
    crystals.setMatrixAt(i, dummy.matrix);
  }
  crystals.instanceMatrix.needsUpdate = true;
  crystals.frustumCulled = false;
  group.add(crystals);

  // A delicate gold-bead garland winds between the starlight strands.
  const beadGeometry = new THREE.SphereGeometry(1, 9, 7);
  const beadMaterial = new THREE.MeshStandardMaterial({
    color: '#d9b673',
    metalness: 0.68,
    roughness: 0.23,
    emissive: '#9b6724',
    emissiveIntensity: 0.24,
  });
  const strandCounts = [78, 62];
  const beadCount = strandCounts[0] + strandCounts[1];
  const goldBeads = new THREE.InstancedMesh(beadGeometry, beadMaterial, beadCount);
  goldBeads.name = 'gold-bead-garland';
  let beadIndex = 0;
  for (let strand = 0; strand < strandCounts.length; strand += 1) {
    const count = strandCounts[strand];
    const phase = strand === 0 ? 0.55 : 3.35;
    for (let i = 0; i < count; i += 1) {
      const t = (i + 0.4) / count;
      const y = 1.72 + t * (TREE_TOP_Y - 2.02);
      const angle = phase + t * TAU * (2.25 + strand * 0.18) + Math.sin(t * TAU * 1.2 + phase) * 0.09;
      const radius = treeRadiusAt(y) * 1.075 + 0.032;
      const size = 0.012 + random() * 0.012;
      dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      goldBeads.setMatrixAt(beadIndex, dummy.matrix);
      beadIndex += 1;
    }
  }
  goldBeads.instanceMatrix.needsUpdate = true;
  goldBeads.frustumCulled = false;
  group.add(goldBeads);

  return group;
}

/**
 * A Christmas tree made only of starlight: scalloped rings of stars trace its
 * tiers, a glowing mist of tiny stars fills its cone, and fairy lights spiral
 * upward around the whole silhouette. There is no solid foliage.
 */
export class ChristmasTree {
  constructor({ quality = 'high' } = {}) {
    this.quality = quality;
    this.root = new THREE.Group();
    this.root.name = 'starlight-christmas-tree';
    this.root.position.y = 0.04;

    this.rotationGroup = new THREE.Group();
    this.rotationGroup.name = 'rotating-star-tree';
    this.root.add(this.rotationGroup);

    this.lightUniforms = null;
    this.dustUniforms = null;

    const random = mulberry32(0x7ee5a11);
    const palette = (name) => new THREE.Color(DUST_COLORS[name]);

    // ---- Star-dust body ----------------------------------------------------
    const positions = [];
    const colors = [];
    const sizes = [];
    const phases = [];

    const pushStar = (x, y, z, color, size) => {
      positions.push(x, y, z);
      colors.push(color.r, color.g, color.b);
      sizes.push(size);
      phases.push(random());
    };

    const pickColor = (weighted) => {
      const roll = random();
      let acc = 0;
      for (const [name, weight] of weighted) {
        acc += weight;
        if (roll <= acc) return palette(name);
      }
      return palette(weighted[weighted.length - 1][0]);
    };

    const rimPalette = [['white', 0.28], ['gold', 0.27], ['ice', 0.16], ['violet', 0.15], ['pink', 0.14]];
    const upperRingPalette = [['white', 0.32], ['ice', 0.22], ['violet', 0.2], ['gold', 0.26]];
    const midRingPalette = [['white', 0.37], ['blue', 0.17], ['violet', 0.17], ['gold', 0.24], ['warm', 0.05]];
    const fillPalette = [['white', 0.38], ['blue', 0.16], ['violet', 0.14], ['gold', 0.24], ['warm', 0.08]];
    const volumePalette = [['white', 0.38], ['blue', 0.2], ['ice', 0.16], ['violet', 0.12], ['gold', 0.14]];
    const trunkPalette = [['gold', 0.5], ['warm', 0.32], ['white', 0.18]];

    for (const tier of TIERS) {
      // Bright scalloped rim: this is the branch line that gives the tree its shape.
      const rimCount = 180;
      for (let i = 0; i < rimCount; i += 1) {
        const angle = (i / rimCount) * TAU + (random() - 0.5) * 0.035;
        const t = 0.975 + random() * 0.02;
        const p = tierPoint(tier, t, angle);
        const bright = random() > 0.9;
        pushStar(
          p.x,
          p.y + (random() - 0.5) * 0.04,
          p.z,
          pickColor(rimPalette),
          (bright ? 0.06 : 0.026) + random() * (bright ? 0.035 : 0.028),
        );
      }

      // Two lighter inner rings suggest the sloping body of each tier.
      const upperCount = 150;
      for (let i = 0; i < upperCount; i += 1) {
        const angle = random() * TAU;
        const t = 0.73 + random() * 0.08;
        const p = tierPoint(tier, t, angle);
        pushStar(
          p.x,
          p.y,
          p.z,
          pickColor(upperRingPalette),
          0.018 + random() * 0.03 + (random() > 0.92 ? 0.022 : 0),
        );
      }

      const midCount = 110;
      for (let i = 0; i < midCount; i += 1) {
        const angle = random() * TAU;
        const t = 0.46 + random() * 0.1;
        const p = tierPoint(tier, t, angle);
        pushStar(p.x, p.y, p.z, pickColor(midRingPalette), 0.014 + random() * 0.024);
      }

      // Fine sparkle dust across the tier surface.
      const fillCount = 420;
      for (let i = 0; i < fillCount; i += 1) {
        const angle = random() * TAU;
        const t = 0.1 + Math.pow(random(), 0.78) * 0.9;
        const p = tierPoint(tier, t, angle);
        pushStar(
          p.x * (0.96 + random() * 0.08),
          p.y + (random() - 0.5) * 0.1,
          p.z * (0.96 + random() * 0.08),
          pickColor(fillPalette),
          0.009 + Math.pow(random(), 1.8) * 0.028,
        );
      }
    }

    // Depth: stars suspended in the volume of the cone, not only on its surface.
    for (let i = 0; i < 2600; i += 1) {
      const y = 1.4 + random() * 6.65;
      const envelope = treeRadiusAt(y);
      const radius = envelope * (0.06 + 0.9 * Math.sqrt(random()));
      const angle = random() * TAU;
      pushStar(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius,
        pickColor(volumePalette),
        0.008 + Math.pow(random(), 1.8) * 0.026,
      );
    }

    // A soft, starry trunk so the tree has something to stand on.
    for (let i = 0; i < 260; i += 1) {
      const y = 0.38 + random() * 1.4;
      const angle = random() * TAU;
      const radius = 0.05 + Math.pow(random(), 1.6) * 0.3;
      pushStar(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius,
        pickColor(trunkPalette),
        0.02 + Math.pow(random(), 1.5) * 0.045,
      );
    }

    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    dustGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    dustGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    dustGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));
    this.dustUniforms = {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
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
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    dust.name = 'tree-star-dust';
    dust.renderOrder = 4;
    dust.frustumCulled = false;
    this.rotationGroup.add(dust);

    // ---- Coloured light strings -------------------------------------------
    const lightPositions = [];
    const lightColors = [];
    const lightSizes = [];
    const lightPhases = [];
    const lightColorObjects = LIGHT_COLORS.map((hex) => new THREE.Color(hex));
    const strands = 4;
    const bulbsPerStrand = 118;

    for (let s = 0; s < strands; s += 1) {
      for (let i = 0; i < bulbsPerStrand; i += 1) {
        const t = (i + 0.35) / bulbsPerStrand;
        const y = 1.48 + t * 6.35;
        const angle = (s / strands) * TAU + t * TAU * 3.35 + Math.sin(t * 8.5 + s) * 0.1;
        const r = treeRadiusAt(y) * 1.1 + 0.05;
        lightPositions.push(Math.cos(angle) * r, y, Math.sin(angle) * r);
        const color = lightColorObjects[(i * 3 + s * 2 + Math.floor(t * 5)) % lightColorObjects.length];
        lightColors.push(color.r, color.g, color.b);
        lightSizes.push(0.062 + random() * 0.058);
        lightPhases.push(random());
      }

      // A barely-there golden thread connecting the lights gives the spiral
      // a little extra definition without reading as a physical object.
      const threadPoints = [];
      for (let i = 0; i <= 130; i += 1) {
        const t = i / 130;
        const y = 1.48 + t * 6.35;
        const angle = (s / strands) * TAU + t * TAU * 3.35 + Math.sin(t * 8.5 + s) * 0.1;
        const r = treeRadiusAt(y) * 1.1 + 0.045;
        threadPoints.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      }
      const threadGeometry = new THREE.BufferGeometry().setFromPoints(threadPoints);
      const threadMaterial = new THREE.LineBasicMaterial({
        color: '#d6b777',
        transparent: true,
        opacity: 0.075,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const thread = new THREE.Line(threadGeometry, threadMaterial);
      thread.renderOrder = 2;
      this.rotationGroup.add(thread);
    }

    const lightGeometry = new THREE.BufferGeometry();
    lightGeometry.setAttribute('position', new THREE.Float32BufferAttribute(lightPositions, 3));
    lightGeometry.setAttribute('color', new THREE.Float32BufferAttribute(lightColors, 3));
    lightGeometry.setAttribute('aSize', new THREE.Float32BufferAttribute(lightSizes, 1));
    lightGeometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(lightPhases, 1));
    this.lightUniforms = {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
    };
    const lightMaterial = new THREE.ShaderMaterial({
      vertexShader: LIGHT_VERTEX,
      fragmentShader: LIGHT_FRAGMENT,
      uniforms: this.lightUniforms,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const lights = new THREE.Points(lightGeometry, lightMaterial);
    lights.name = 'fairy-lights';
    lights.renderOrder = 6;
    lights.frustumCulled = false;
    this.rotationGroup.add(lights);

    // ---- Glass beads, gold stars, crystals and bead strands ----------------
    this.decorations = createTreeDecorations(random);
    this.rotationGroup.add(this.decorations);

    // ---- Gifts nestled in the snow ----------------------------------------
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
    for (const config of giftConfigs) {
      this.root.add(createGift(config));
    }

    // ---- Golden star topper ------------------------------------------------
    const star = createStarTopper();
    this.starPivot = new THREE.Group();
    this.starPivot.position.set(0, TREE_TOP_Y + 0.5, 0);
    this.starPivot.add(star.group);
    this.root.add(this.starPivot);
    this.star = star.star;
    this.starRays = star.rays;
    this.starHalo = star.halo;
    this.starCore = star.core;

    this.starLight = new THREE.PointLight('#ffbf66', 9.5, 16, 2);
    this.starLight.position.set(0, TREE_TOP_Y + 0.48, 1.1);
    this.root.add(this.starLight);

    // ---- Coloured light washes (they tint the snow and gifts) -------------
    this.partyLights = [
      new THREE.PointLight('#ff7760', 20, 18, 2),
      new THREE.PointLight('#66d8ff', 17, 18, 2),
      new THREE.PointLight('#b287ff', 14, 18, 2),
      new THREE.PointLight('#ffd27a', 17, 18, 2),
    ];
    this.partyLights[0].position.set(-4.4, 4.3, 4.0);
    this.partyLights[1].position.set(4.5, 5.5, 3.2);
    this.partyLights[2].position.set(-3.4, 6.6, -0.6);
    this.partyLights[3].position.set(0.6, 2.6, 5.0);
    this.partyLights.forEach((light) => this.root.add(light));
  }

  setViewport(height, fovDeg, pixelRatio) {
    const viewScale = (height / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2))) * pixelRatio;
    if (this.lightUniforms) this.lightUniforms.uViewScale.value = viewScale;
    if (this.dustUniforms) this.dustUniforms.uViewScale.value = viewScale;
  }

  /** Keep the star facing the viewer and let every layer breathe softly. */
  update(delta, time, camera) {
    if (this.lightUniforms) this.lightUniforms.uTime.value = time;
    if (this.dustUniforms) this.dustUniforms.uTime.value = time;

    if (camera) {
      this.starPivot.quaternion.copy(camera.quaternion);
    }

    const starPulse = 1 + Math.sin(time * 1.35) * 0.035;
    this.star.scale.setScalar(0.95 * starPulse);
    this.star.rotation.z = Math.sin(time * 0.6) * 0.075;
    this.starRays.rotation.z = time * 0.055;
    const rayMaterial = this.starRays.material;
    rayMaterial.opacity = 0.055 + Math.sin(time * 1.1) * 0.01;
    this.starHalo.material.opacity = 0.05 + Math.sin(time * 1.35 + 0.4) * 0.01;
    this.starHalo.scale.setScalar(1.85 + Math.sin(time * 1.35) * 0.05);
    this.starCore.material.opacity = 0.1 + Math.sin(time * 2.1) * 0.02;
    this.starLight.intensity = 9.5 + Math.sin(time * 1.6) * 2.2;

    this.partyLights[0].intensity = 19 + Math.sin(time * 1.3) * 4.5;
    this.partyLights[1].intensity = 16 + Math.sin(time * 1.05 + 1.6) * 4;
    this.partyLights[2].intensity = 13 + Math.sin(time * 0.9 + 3.1) * 3.2;
    this.partyLights[3].intensity = 16 + Math.sin(time * 1.5 + 4.2) * 4;
  }
}
