import * as THREE from 'three';
import { mulberry32, TAU } from './utils.js';
import {
  createMistTexture,
  createNebulaTexture,
  createShootingStarTexture,
  createSnowflakeTexture,
} from './textures.js';

const SKY_VERTEX = /* glsl */ `
  varying vec3 vDir;
  void main() {
    // World-space direction so the whole sky dome (including the Milky Way
    // band painted in the fragment shader) drifts with the slow celestial turn.
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uGlow;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);

    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.36, h));
    col = mix(col, uTop, smoothstep(0.25, 0.92, h));

    // Faint violet airglow just above the snow line.
    float low = exp(-h * 7.0);
    col += uGlow * low * 0.22;

    // Slow, thin high clouds.
    float angle = atan(d.z, d.x);
    vec2 uv = vec2(angle / 6.2831853, d.y);
    float cloud = fbm(vec2(uv.x * 4.4 + uTime * 0.004, uv.y * 6.0 + uv.x * 2.2 + uTime * 0.0013));
    float wisps = smoothstep(0.5, 0.88, cloud);
    col += mix(vec3(0.05, 0.075, 0.14), vec3(0.10, 0.105, 0.18), smoothstep(0.1, 0.6, h))
      * wisps * smoothstep(0.12, 0.7, h) * 0.5;

    // The Milky Way: a soft galactic band with star clouds and dark dust rifts.
    float lat = dot(d, normalize(vec3(0.52, 0.62, 0.58)));
    float band = exp(-lat * lat / 0.024);
    float core = exp(-lat * lat / 0.005);
    vec2 muv = vec2(angle / 6.2831853 * 2.0, h * 2.2);
    float mCloud = fbm(muv * vec2(2.4, 3.1) + vec2(1.7, 4.1));
    float mDetail = fbm(muv * 7.0 + vec2(5.2, 1.3));
    float mDust = fbm(muv * vec2(4.8, 6.0) + vec2(8.0, 2.2));
    float lane = smoothstep(0.46, 0.7, mDust);
    vec3 milkColor = mix(
      vec3(0.08, 0.12, 0.22),
      vec3(0.30, 0.29, 0.39),
      clamp(mCloud * 0.7 + mDetail * 0.3, 0.0, 1.0)
    );
    col += milkColor * band * (0.55 + 0.45 * core) * (0.28 + 0.55 * mCloud)
      * (1.0 - 0.42 * lane) * smoothstep(0.02, 0.3, h);
    col *= 1.0 - 0.25 * exp(-lat * lat / 0.012) * lane * smoothstep(0.02, 0.28, h);

    // Slightly darker below the horizon so the snow reads as the foreground.
    col *= mix(0.55, 1.0, smoothstep(-0.22, 0.015, d.y));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const STAR_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 color;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float speed = 0.6 + fract(aPhase * 7.31) * 2.4;
    float twinkle = 0.58 + 0.42 * sin(uTime * speed + aPhase * 6.2831853);
    gl_PointSize = aSize * uPixelRatio * (76.0 / max(24.0, -mv.z)) * (0.82 + 0.3 * twinkle);
    gl_Position = projectionMatrix * mv;
    vColor = color;
    vAlpha = 0.45 + 0.55 * twinkle;
  }
`;

const STAR_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    float core = smoothstep(1.0, 0.0, d);
    float alpha = pow(core, 2.6) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const BRIGHT_STAR_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    vec2 q = abs(p) * 2.0;
    float d = length(p) * 2.0;
    float core = smoothstep(0.56, 0.0, d);
    float glow = smoothstep(1.0, 0.0, d) * 0.2;
    float cross = smoothstep(0.12, 0.0, q.x) * smoothstep(1.0, 0.08, q.y)
                + smoothstep(0.12, 0.0, q.y) * smoothstep(1.0, 0.08, q.x);
    float alpha = clamp(pow(core, 2.2) + cross * 0.58 + glow, 0.0, 1.0) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

const AURORA_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(p.x * 0.115 + uTime * 0.17 + uSeed * 1.3) * 1.5
               + sin(p.x * 0.047 - uTime * 0.11 + uSeed * 2.1) * 1.25;
    p.y += wave * (0.35 + uv.y * 0.65);
    p.z += sin(p.x * 0.08 + uTime * 0.13 + uSeed) * 1.4;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const AURORA_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  void main() {
    float v = vUv.y;
    float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float curtain = smoothstep(0.0, 0.2, v) * smoothstep(1.0, 0.42, v);
    float rayA = 0.5 + 0.5 * sin(vUv.x * 118.0 + sin(v * 8.0 + uTime * 0.26 + uSeed) * 2.4);
    float rayB = 0.5 + 0.5 * sin(vUv.x * 43.0 - uTime * 0.12 + uSeed * 3.0);
    float rays = mix(rayA, rayB, 0.45);
    vec3 col = mix(vec3(0.08, 0.88, 0.6), vec3(0.2, 0.52, 1.0), smoothstep(0.08, 0.58, v));
    col = mix(col, vec3(0.64, 0.28, 0.95), smoothstep(0.52, 1.0, v));
    float alpha = edgeFade * curtain * (0.35 + 0.65 * rays) * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

const SNOW_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y = mod(position.y - uTime * aSpeed, 19.0) + 0.15;
    p.x += sin(uTime * 0.32 + aPhase * 6.2831853) * 0.65;
    p.z += cos(uTime * 0.24 + aPhase * 4.1) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float size = aSize * uViewScale * (1.0 + aPhase * 0.35) / max(1.0, -mv.z);
    gl_PointSize = clamp(size, 1.2, 18.0 * uViewScale / 1100.0);
    gl_Position = projectionMatrix * mv;
    vAlpha = 0.55 + 0.45 * sin(uTime * 0.6 + aPhase * 8.0);
  }
`;

const SNOW_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float alpha = tex.a * uOpacity * (0.65 + 0.35 * vAlpha);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(vec3(0.86, 0.92, 1.0), alpha);
  }
`;

const MOTE_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;
  uniform float uTime;
  uniform float uViewScale;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y = mod(position.y + uTime * aSpeed, 8.5) + 0.8;
    p.x += sin(uTime * 0.38 + aPhase * 6.2831853) * 1.0;
    p.z += cos(uTime * 0.3 + aPhase * 5.3) * 0.75;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.5 + 0.5 * sin(uTime * 1.6 + aPhase * 9.0);
    vAlpha = 0.18 + 0.7 * twinkle;
    gl_PointSize = aSize * uViewScale * (0.8 + twinkle * 0.6) / max(1.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const MOTE_FRAGMENT = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float alpha = pow(smoothstep(1.0, 0.0, d), 2.4) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42), alpha);
  }
`;

function makeStarGeometry(count, random, { radiusMin, radiusMax, milkyWay = false, bright = false } = {}) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const palette = [
    [0.78, 0.87, 1.0],
    [1.0, 0.97, 0.9],
    [1.0, 0.86, 0.68],
    [0.72, 0.82, 1.0],
    [1.0, 0.78, 0.86],
    [0.66, 0.95, 0.94],
  ];

  // A tilted great circle that the galactic band follows.
  const normal = new THREE.Vector3(0.52, 0.62, 0.58).normalize();
  const baseU = new THREE.Vector3(1, 0, 0).projectOnPlane(normal).normalize();
  const baseV = new THREE.Vector3().crossVectors(normal, baseU).normalize();

  for (let i = 0; i < count; i += 1) {
    let x;
    let y;
    let z;
    if (milkyWay) {
      const a = random() * TAU;
      const spread = (random() + random() + random() - 1.5) * 0.16;
      const dir = new THREE.Vector3()
        .addScaledVector(baseU, Math.cos(a))
        .addScaledVector(baseV, Math.sin(a))
        .addScaledVector(normal, spread)
        .normalize();
      if (dir.y < 0.03) dir.y = Math.abs(dir.y) + 0.03;
      dir.normalize();
      x = dir.x;
      y = dir.y;
      z = dir.z;
    } else {
      const azimuth = random() * TAU;
      const cosElevation = random() * 1.05 - 0.05;
      const elevation = Math.asin(Math.max(-1, Math.min(1, cosElevation)));
      const cy = Math.cos(elevation);
      x = Math.cos(azimuth) * cy;
      y = Math.sin(elevation);
      z = Math.sin(azimuth) * cy;
    }

    const r = radiusMin + random() * (radiusMax - radiusMin);
    positions[i * 3] = x * r;
    positions[i * 3 + 1] = y * r;
    positions[i * 3 + 2] = z * r;

    const color = palette[Math.floor(random() * palette.length)];
    const warmth = random();
    colors[i * 3] = color[0] * (0.8 + warmth * 0.2);
    colors[i * 3 + 1] = color[1];
    colors[i * 3 + 2] = color[2];

    const rnd = random();
    if (bright) {
      sizes[i] = 5.5 + random() * 6.5;
    } else if (milkyWay) {
      sizes[i] = 0.7 + rnd * 1.1;
    } else {
      sizes[i] = 0.8 + Math.pow(rnd, 2.8) * 2.4;
    }
    phases[i] = random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return geometry;
}

/**
 * Stars that live in the same space as the tree: foreground sparkles, a slow
 * galaxy swirl around the branches, and glints resting on the snow.
 */
function makeLocalStarGeometry(count, random, mode) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const palette = [
    [0.8, 0.88, 1.0],
    [1.0, 0.96, 0.86],
    [1.0, 0.84, 0.62],
    [0.68, 0.82, 1.0],
    [0.95, 0.75, 0.88],
    [0.66, 0.95, 0.9],
    [0.82, 0.72, 1.0],
  ];

  for (let i = 0; i < count; i += 1) {
    let x;
    let y;
    let z;
    let size;

    if (mode === 'ground') {
      x = (random() * 2 - 1) * 13;
      z = -8 + random() * 19;
      y = 0.055 + random() * 0.08;
      size = 0.5 + Math.pow(random(), 2.2) * 1.2;
    } else if (mode === 'swirl-a') {
      const angle = random() * TAU;
      const radius = 4.8 + random() * 4.8;
      x = Math.cos(angle) * radius;
      z = Math.sin(angle) * radius;
      y = 5.7 + (random() * 2 - 1) * 1.0 + Math.sin(angle * 3 + 0.8) * 0.5;
      size = 0.45 + Math.pow(random(), 2) * 1.25;
    } else if (mode === 'swirl-b') {
      const angle = random() * TAU;
      const radius = 5.4 + random() * 5.2;
      x = Math.cos(angle) * radius;
      z = Math.sin(angle) * radius * 1.05;
      y = 7.0 + (random() * 2 - 1) * 1.2 + Math.sin(angle * 2 + 2.1) * 0.65;
      size = 0.4 + Math.pow(random(), 2.2) * 1.15;
    } else {
      // Near-field star dust floating around the tree and in front of the sky.
      x = (random() * 2 - 1) * 13;
      y = 0.8 + random() * 11.8;
      z = -11 + random() * 20;
      size = 0.55 + Math.pow(random(), 2.4) * 1.6;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    const color = palette[Math.floor(random() * palette.length)];
    const dim = mode === 'ground' ? 0.86 : 1;
    colors[i * 3] = color[0] * dim;
    colors[i * 3 + 1] = color[1] * dim;
    colors[i * 3 + 2] = color[2] * dim;

    sizes[i] = size;
    phases[i] = random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return geometry;
}

function createAurora(seed, opacity, colorShift = 0) {
  const geometry = new THREE.PlaneGeometry(70, 14, 96, 12);
  const material = new THREE.ShaderMaterial({
    vertexShader: AURORA_VERTEX,
    fragmentShader: AURORA_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: seed },
      uOpacity: { value: opacity },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    fog: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = -700 + colorShift;
  mesh.frustumCulled = false;
  return mesh;
}

function createShootingStar(starTexture) {
  const material = new THREE.MeshBasicMaterial({
    map: starTexture,
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
    toneMapped: true,
  });
  const geometry = new THREE.PlaneGeometry(11, 0.62);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = -650;
  mesh.frustumCulled = false;
  return mesh;
}

export function createEnvironment(scene) {
  const root = new THREE.Group();
  root.name = 'environment';
  scene.add(root);

  const random = mulberry32(0x5eedc0de);
  // A slow, coherent turn of the celestial sphere: stars, Milky Way and nebula
  // all drift together around the tree while the foreground stays put.
  const celestial = new THREE.Group();
  celestial.name = 'celestial-drift';
  root.add(celestial);

  // ---- Sky dome ------------------------------------------------------------
  const skyGeometry = new THREE.SphereGeometry(120, 48, 32);
  const skyMaterial = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX,
    fragmentShader: SKY_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uTop: { value: new THREE.Color('#02040f') },
      uMid: { value: new THREE.Color('#07142c') },
      uHorizon: { value: new THREE.Color('#1d2f4c') },
      uGlow: { value: new THREE.Color('#594878') },
    },
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  const sky = new THREE.Mesh(skyGeometry, skyMaterial);
  sky.renderOrder = -1000;
  sky.frustumCulled = false;
  celestial.add(sky);

  // ---- Star fields ---------------------------------------------------------
  const starMaterial = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX,
    fragmentShader: STAR_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const brightStarMaterial = new THREE.ShaderMaterial({
    vertexShader: STAR_VERTEX,
    fragmentShader: BRIGHT_STAR_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const starsGeometry = makeStarGeometry(3600, random, { radiusMin: 62, radiusMax: 82 });
  const stars = new THREE.Points(starsGeometry, starMaterial);
  stars.renderOrder = -900;
  stars.frustumCulled = false;
  celestial.add(stars);

  const milkyGeometry = makeStarGeometry(2200, random, {
    radiusMin: 66,
    radiusMax: 84,
    milkyWay: true,
  });
  const milkyWay = new THREE.Points(milkyGeometry, starMaterial);
  milkyWay.renderOrder = -895;
  milkyWay.frustumCulled = false;
  celestial.add(milkyWay);

  const brightGeometry = makeStarGeometry(64, random, {
    radiusMin: 60,
    radiusMax: 78,
    bright: true,
  });
  const brightStars = new THREE.Points(brightGeometry, brightStarMaterial);
  brightStars.renderOrder = -890;
  brightStars.frustumCulled = false;
  celestial.add(brightStars);

  // ---- Stars in the same space as the tree --------------------------------
  const nearStars = new THREE.Points(makeLocalStarGeometry(780, random, 'near'), starMaterial);
  nearStars.renderOrder = -880;
  nearStars.frustumCulled = false;
  root.add(nearStars);

  const groundStars = new THREE.Points(makeLocalStarGeometry(560, random, 'ground'), starMaterial);
  groundStars.renderOrder = 25;
  groundStars.frustumCulled = false;
  root.add(groundStars);

  const swirlGroup = new THREE.Group();
  swirlGroup.name = 'galaxy-swirl';
  const swirlA = new THREE.Points(makeLocalStarGeometry(420, random, 'swirl-a'), starMaterial);
  swirlA.rotation.set(0.36, 0, 0.14);
  swirlA.frustumCulled = false;
  const swirlB = new THREE.Points(makeLocalStarGeometry(380, random, 'swirl-b'), starMaterial);
  swirlB.rotation.set(-0.26, 0.4, -0.18);
  swirlB.frustumCulled = false;
  swirlGroup.add(swirlA, swirlB);
  root.add(swirlGroup);

  // ---- Galaxy halo behind the tree ---------------------------------------
  const nebulaTexture = createNebulaTexture(512);
  const nebulaMaterial = new THREE.SpriteMaterial({
    map: nebulaTexture,
    color: 0xffffff,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const nebula = new THREE.Sprite(nebulaMaterial);
  nebula.position.set(0.5, 6.3, -19);
  nebula.scale.set(30, 21, 1);
  nebula.renderOrder = -985;
  celestial.add(nebula);

  // ---- Aurora curtains -----------------------------------------------------
  const auroraA = createAurora(1.7, 0.13, 0);
  auroraA.position.set(-5, 18, -52);
  root.add(auroraA);

  const auroraB = createAurora(4.2, 0.075, 6);
  auroraB.position.set(11, 22, -66);
  auroraB.scale.set(1.25, 1.2, 1);
  auroraB.rotation.z = -0.06;
  root.add(auroraB);

  // ---- Real astronomical photography --------------------------------------
  // The Moon has been removed. Instead, these two freely licensed photographs
  // give the sky real dust lanes, star colours and a distant snowy horizon:
  //   • Milky Way: ESO/S. Brunier (CC BY 4.0)
  //   • Aurora over the Lyngen Alps: Ximonic / Simo Räsänen (CC BY-SA 3.0)
  // They live in root (not the turning celestial group) so the wide photos stay
  // a stable backdrop while the star sphere drifts over them for parallax.
  const photoLoader = new THREE.TextureLoader();
  const milkyPhotoTexture = photoLoader.load('./textures/milkyway-eso.jpg', undefined, undefined, () => {});
  milkyPhotoTexture.colorSpace = THREE.SRGBColorSpace;
  milkyPhotoTexture.anisotropy = 4;
  const milkyPhoto = new THREE.Mesh(
    new THREE.PlaneGeometry(148, 74),
    new THREE.MeshBasicMaterial({
      map: milkyPhotoTexture,
      color: '#a9beff',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
      toneMapped: false,
    }),
  );
  milkyPhoto.position.set(0, 19, -88);
  milkyPhoto.renderOrder = -996;
  milkyPhoto.frustumCulled = false;
  root.add(milkyPhoto);

  const auroraPhotoTexture = photoLoader.load('./textures/aurora-fjord.png', undefined, undefined, () => {});
  auroraPhotoTexture.colorSpace = THREE.SRGBColorSpace;
  auroraPhotoTexture.anisotropy = 4;
  const auroraPhoto = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 33),
    new THREE.MeshBasicMaterial({
      map: auroraPhotoTexture,
      color: '#b4caff',
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
      toneMapped: false,
    }),
  );
  auroraPhoto.position.set(0, 8.6, -70);
  auroraPhoto.renderOrder = -984;
  auroraPhoto.frustumCulled = false;
  root.add(auroraPhoto);

  // Soft snow-mist banks give the horizon air and depth without adding scenery
  // that would compete with the star tree.
  const mistTexture = createMistTexture(512, 128);
  const mistMaterialFar = new THREE.MeshBasicMaterial({
    map: mistTexture,
    color: '#b4c8e9',
    transparent: true,
    opacity: 0.19,
    depthWrite: false,
    depthTest: true,
    fog: false,
    blending: THREE.NormalBlending,
  });
  const mistMaterialNear = mistMaterialFar.clone();
  mistMaterialNear.color.set('#a8c0e6');
  mistMaterialNear.opacity = 0.13;
  const mistFar = new THREE.Mesh(new THREE.PlaneGeometry(96, 10), mistMaterialFar);
  mistFar.position.set(0, 2.1, -35);
  mistFar.renderOrder = -812;
  root.add(mistFar);
  const mistNear = new THREE.Mesh(new THREE.PlaneGeometry(64, 5.6), mistMaterialNear);
  mistNear.position.set(0, 1.0, -24);
  mistNear.renderOrder = -806;
  root.add(mistNear);


  // ---- Shooting stars ------------------------------------------------------
  const shootingStarTexture = createShootingStarTexture();
  const shootingStars = [0, 1].map((i) => {
    const mesh = createShootingStar(shootingStarTexture);
    mesh.visible = false;
    root.add(mesh);
    return {
      mesh,
      startAt: 2.5 + i * 6 + random() * 3,
      duration: 1.0 + random() * 0.45,
      nextDelay: 6 + random() * 7,
      active: false,
      origin: new THREE.Vector3(),
      direction: new THREE.Vector3(),
    };
  });

  // ---- Snowfall ------------------------------------------------------------
  const snowTexture = createSnowflakeTexture();
  const snowCount = 1500;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSizes = new Float32Array(snowCount);
  const snowSpeeds = new Float32Array(snowCount);
  const snowPhases = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i += 1) {
    snowPositions[i * 3] = (random() * 2 - 1) * 20;
    snowPositions[i * 3 + 1] = random() * 19;
    snowPositions[i * 3 + 2] = -14 + random() * 25;
    snowSizes[i] = 0.024 + Math.pow(random(), 1.7) * 0.055;
    snowSpeeds[i] = 0.6 + random() * 1.25;
    snowPhases[i] = random();
  }
  const snowGeometry = new THREE.BufferGeometry();
  snowGeometry.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  snowGeometry.setAttribute('aSize', new THREE.BufferAttribute(snowSizes, 1));
  snowGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(snowSpeeds, 1));
  snowGeometry.setAttribute('aPhase', new THREE.BufferAttribute(snowPhases, 1));
  const snowMaterial = new THREE.ShaderMaterial({
    vertexShader: SNOW_VERTEX,
    fragmentShader: SNOW_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
      uOpacity: { value: 0.88 },
      uMap: { value: snowTexture },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    fog: false,
  });
  const snow = new THREE.Points(snowGeometry, snowMaterial);
  snow.renderOrder = 30;
  snow.frustumCulled = false;
  root.add(snow);

  // ---- Warm motes floating up through the branches -------------------------
  const moteCount = 170;
  const motePositions = new Float32Array(moteCount * 3);
  const moteSizes = new Float32Array(moteCount);
  const moteSpeeds = new Float32Array(moteCount);
  const motePhases = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i += 1) {
    const angle = random() * TAU;
    const radius = 0.8 + random() * 4.6;
    motePositions[i * 3] = Math.cos(angle) * radius;
    motePositions[i * 3 + 1] = random() * 8.5;
    motePositions[i * 3 + 2] = Math.sin(angle) * radius;
    moteSizes[i] = 0.025 + random() * 0.045;
    moteSpeeds[i] = 0.07 + random() * 0.2;
    motePhases[i] = random();
  }
  const moteGeometry = new THREE.BufferGeometry();
  moteGeometry.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  moteGeometry.setAttribute('aSize', new THREE.BufferAttribute(moteSizes, 1));
  moteGeometry.setAttribute('aSpeed', new THREE.BufferAttribute(moteSpeeds, 1));
  moteGeometry.setAttribute('aPhase', new THREE.BufferAttribute(motePhases, 1));
  const moteMaterial = new THREE.ShaderMaterial({
    vertexShader: MOTE_VERTEX,
    fragmentShader: MOTE_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uViewScale: { value: 1200 },
    },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const motes = new THREE.Points(moteGeometry, moteMaterial);
  motes.renderOrder = 20;
  motes.frustumCulled = false;
  root.add(motes);

  let time = 0;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  function update(dt, seconds) {
    time = seconds;
    skyMaterial.uniforms.uTime.value = seconds;
    starMaterial.uniforms.uTime.value = seconds;
    brightStarMaterial.uniforms.uTime.value = seconds;
    auroraA.material.uniforms.uTime.value = seconds;
    auroraB.material.uniforms.uTime.value = seconds;
    snowMaterial.uniforms.uTime.value = seconds;
    moteMaterial.uniforms.uTime.value = seconds;

    auroraA.position.x = -5 + Math.sin(seconds * 0.035) * 2.2;
    auroraB.position.x = 11 + Math.sin(seconds * 0.027 + 1.8) * 2.4;
    auroraA.material.uniforms.uOpacity.value = 0.125 + Math.sin(seconds * 0.11 + 0.4) * 0.018;
    auroraB.material.uniforms.uOpacity.value = 0.07 + Math.sin(seconds * 0.09 + 1.7) * 0.012;
    celestial.rotation.y = seconds * (reducedMotion ? 0.0003 : 0.0022);
    nearStars.rotation.y = -seconds * (reducedMotion ? 0.00015 : 0.001);
    nearStars.position.x = Math.sin(seconds * 0.033) * 0.55;
    nebula.position.x = 0.5 + Math.sin(seconds * 0.024) * 1.5;
    nebulaMaterial.rotation = Math.sin(seconds * 0.02) * 0.1;
    swirlGroup.rotation.y = seconds * 0.022;
    nebulaMaterial.opacity = 0.34 + Math.sin(seconds * 0.21) * 0.04;
    mistFar.position.x = Math.sin(seconds * 0.021) * 1.8;
    mistNear.position.x = Math.sin(seconds * 0.028 + 1.4) * 1.3;
    mistMaterialFar.opacity = 0.19 + Math.sin(seconds * 0.13) * 0.018;
    mistMaterialNear.opacity = 0.13 + Math.sin(seconds * 0.17 + 1.1) * 0.014;

    for (const star of shootingStars) {
      if (!star.active) {
        if (seconds >= star.startAt) {
          star.active = true;
          star.startedAt = seconds;
          star.mesh.visible = true;
          const fromLeft = random() > 0.3;
          const x = fromLeft ? -15 - random() * 5 : 17 + random() * 5;
          const y = 10 + random() * 9;
          star.origin.set(x, y, -46 - random() * 8);
          const dirX = fromLeft ? 1 : -1;
          star.direction.set(dirX, -(0.34 + random() * 0.35), 0).normalize();
          star.mesh.rotation.z = Math.atan2(star.direction.y, star.direction.x);
        }
        continue;
      }

      const elapsed = seconds - star.startedAt;
      const t = elapsed / star.duration;
      if (t >= 1) {
        star.active = false;
        star.mesh.visible = false;
        star.startAt = seconds + star.nextDelay + random() * 6;
        continue;
      }
      const travel = 17 + (star.duration - 1) * 16;
      star.mesh.position.copy(star.origin).addScaledVector(star.direction, travel * t);
      const fade = Math.sin(Math.PI * Math.min(1, Math.max(0, t)));
      star.mesh.material.opacity = Math.pow(fade, 1.2) * 0.95;
    }
  }

  function setViewport(height, fovDeg, pixelRatio) {
    const viewScale = height / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg) / 2));
    snowMaterial.uniforms.uViewScale.value = viewScale * pixelRatio;
    moteMaterial.uniforms.uViewScale.value = viewScale * pixelRatio;
    starMaterial.uniforms.uPixelRatio.value = pixelRatio;
    brightStarMaterial.uniforms.uPixelRatio.value = pixelRatio;
  }

  /**
   * Reduce particle counts and secondary layers when the GPU is struggling.
   * The real astrophotography and the tree remain intact; snow, motes and the
   * second aurora curtain are the cheapest things to trim first.
   */
  function setQuality(level) {
    const q = Math.max(0, Math.min(3, Math.round(level)));
    snowGeometry.setDrawRange(0, q >= 3 ? 220 : (q === 2 ? 520 : (q === 1 ? 1000 : snowCount)));
    moteGeometry.setDrawRange(0, q >= 3 ? 40 : (q === 2 ? 80 : (q === 1 ? 130 : moteCount)));
    nearStars.visible = q < 2;
    groundStars.visible = q < 2;
    swirlGroup.visible = q < 2;
    auroraB.visible = q < 2;
    milkyPhoto.material.opacity = q === 0 ? 0.42 : (q === 1 ? 0.36 : 0.3);
    auroraPhoto.material.opacity = q === 0 ? 0.48 : (q === 1 ? 0.44 : 0.4);
  }

  return { root, update, setViewport, setQuality };
}
