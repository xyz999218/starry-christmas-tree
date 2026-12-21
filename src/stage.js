import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ChristmasTree as SilverChristmasTree } from './neon-tree.js';
import { ChristmasTree as ClassicChristmasTree } from './christmas-tree.js';
import { PhotoOrnaments } from './photo-ornaments.js';
import { PhotoMeteorFX } from './meteor-fx.js';
import { createEnvironment } from './sky.js';
import { addHolidayLife } from './holiday-life.js';
import {
  createGroundGlowTexture,
  createReflectionTexture,
  createSnowGroundTexture,
  createSnowNormalTexture,
} from './textures.js';
import { PHOTO_STAR } from './image-utils.js';
import { treeRadiusAt } from './tree-shape.js';
import {
  buildRotationStops,
  nearestPhotoRotation,
  nextPhotoRotation,
} from './photo-model.js';
import { TAU, clamp, damp, dampAngle, mod } from './utils.js';

export const MIN_TREE_SCALE = 0.72;
export const MAX_TREE_SCALE = 4;
const SNAP_DELAY_MS = 650;
const PAN_LIMIT = 2.2;
const ZOOM_DRAG_FACTOR = 0.6;

function pointerDistance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export class Stage {
  constructor(container, { theme = 'silver', onStationChange, onPhotoClick, onPhotoMove, onZoomChange } = {}) {
    this.container = container;
    this.onStationChange = onStationChange || (() => {});
    this.onPhotoClick = onPhotoClick || (() => {});
    this.onPhotoMove = onPhotoMove || (() => {});
    this.onZoomChange = onZoomChange || (() => {});

    this.stationCount = 8;
    this.stationIndex = 0;
    this.targetRotation = 0;
    this.currentRotation = 0;
    this.receivingUntil = 0;
    this.receivingPhotoId = null;
    this.targetScale = 1;
    this.currentScale = 1;
    this.panTargetY = 0;
    this.currentPanY = 0;
    this.baseWorldHeight = 11.6;
    this.rotationDirty = false;
    this.lastRotationInput = 0;
    this.inputEnabled = false;
    this.width = 1;
    this.height = 1;
    this.pixelRatio = 1;
    this.quality = 0;
    this.treeShowActive = false;
    this.treeTheme = theme === 'classic' ? 'classic' : 'silver';
    this._treeCache = new Map();
    this._lastDrawAt = 0;
    this.time = 0;
    this.reducedMotion = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

    this.pointers = new Map();
    this.drag = null;
    this.pinch = null;
    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2();
    this._pickPosition = new THREE.Vector3();
    this._pickNormal = new THREE.Vector3();
    this._pickToCamera = new THREE.Vector3();
    this._pickProjected = new THREE.Vector3();
    this._pickQuaternion = new THREE.Quaternion();

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setClearColor('#030613', 1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.renderer.domElement.id = 'scene-canvas';
    this.renderer.domElement.setAttribute('aria-label', '星夜圣诞树三维场景');
    this.renderer.domElement.setAttribute('role', 'img');
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#030816', 0.012);

    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 300);
    this.cameraTarget = new THREE.Vector3(0, 4.55, 0);
    this.baseCameraPosition = new THREE.Vector3(0, 5.35, 15);
    this.baseCameraTargetY = 4.55;
    this.camera.position.copy(this.baseCameraPosition);
    this.camera.lookAt(this.cameraTarget);

    // ---- Moonlight + soft bounce ------------------------------------------
    this.hemisphereLight = new THREE.HemisphereLight('#93b9ff', '#1a1630', 0.5);
    this.scene.add(this.hemisphereLight);

    const moonLight = new THREE.DirectionalLight('#b9d1ff', 1.32);
    this.keyLight = moonLight;
    moonLight.position.set(-8, 17, 11);
    moonLight.target.position.set(0, 3.2, 0);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(2048, 2048);
    moonLight.shadow.camera.left = -9;
    moonLight.shadow.camera.right = 9;
    moonLight.shadow.camera.top = 11;
    moonLight.shadow.camera.bottom = -4;
    moonLight.shadow.camera.near = 1;
    moonLight.shadow.camera.far = 45;
    moonLight.shadow.bias = -0.0005;
    moonLight.shadow.normalBias = 0.025;
    this.scene.add(moonLight);
    this.scene.add(moonLight.target);

    // ---- Starry sky, real astrophotography, snow --------------------------
    this.environment = createEnvironment(this.scene);

    // Night-sky reflections for glass baubles, gold ribbons and snow.
    const reflectionTexture = createReflectionTexture(1024, 512);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromEquirectangular(reflectionTexture).texture;
    this.scene.environmentIntensity = 0.72;
    pmrem.dispose();
    reflectionTexture.dispose();

    // ---- Snowy ground ------------------------------------------------------
    const snowTexture = createSnowGroundTexture(512);
    snowTexture.wrapS = THREE.RepeatWrapping;
    snowTexture.wrapT = THREE.RepeatWrapping;
    snowTexture.repeat.set(9, 9);
    snowTexture.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    const snowNormalTexture = createSnowNormalTexture(512);
    snowNormalTexture.wrapS = THREE.RepeatWrapping;
    snowNormalTexture.wrapT = THREE.RepeatWrapping;
    snowNormalTexture.repeat.set(9, 9);
    snowNormalTexture.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: '#eef4ff',
      map: snowTexture,
      normalMap: snowNormalTexture,
      normalScale: new THREE.Vector2(0.22, 0.22),
      roughness: 0.86,
      metalness: 0.0,
    });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(95, 72), groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    this.scene.add(ground);

    const driftNormalTexture = snowNormalTexture.clone();
    driftNormalTexture.needsUpdate = true;
    driftNormalTexture.repeat.set(2, 1);
    const driftMaterial = new THREE.MeshStandardMaterial({
      color: '#d3e0f5',
      normalMap: driftNormalTexture,
      normalScale: new THREE.Vector2(0.18, 0.18),
      roughness: 0.86,
      metalness: 0.0,
    });
    const driftGeometry = new THREE.SphereGeometry(1, 24, 14);
    const drifts = [
      { position: [-5.2, -0.02, 0.4], scale: [1.9, 0.26, 1.0], rotation: 0.3 },
      { position: [5.3, -0.02, -0.2], scale: [1.7, 0.22, 1.05], rotation: -0.2 },
      { position: [-4.5, -0.02, 3.14], scale: [1.05, 0.16, 0.7], rotation: 0.6 },
      { position: [4.4, -0.02, 2.9], scale: [1.15, 0.18, 0.68], rotation: -0.4 },
      { position: [0.3, -0.02, -3.7], scale: [2.4, 0.32, 1.0], rotation: 0.1 },
    ];
    this.snowDrifts = [];
    for (const drift of drifts) {
      const mesh = new THREE.Mesh(driftGeometry, driftMaterial);
      mesh.position.set(...drift.position);
      mesh.scale.set(...drift.scale);
      mesh.rotation.y = drift.rotation;
      mesh.receiveShadow = true;
      mesh.castShadow = false;
      this.scene.add(mesh);
      this.snowDrifts.push(mesh);
    }

    const lightPoolMaterial = new THREE.MeshBasicMaterial({
      map: createGroundGlowTexture(512),
      color: '#ffd29a',
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    const lightPool = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), lightPoolMaterial);
    lightPool.rotation.x = -Math.PI / 2;
    lightPool.position.y = 0.025;
    lightPool.renderOrder = 1;
    this.scene.add(lightPool);

    const moonPoolMaterial = new THREE.MeshBasicMaterial({
      map: createGroundGlowTexture(512),
      color: '#97b9ff',
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    const moonPool = new THREE.Mesh(new THREE.PlaneGeometry(17, 12), moonPoolMaterial);
    moonPool.rotation.x = -Math.PI / 2;
    moonPool.position.set(4.4, 0.027, -0.6);
    moonPool.renderOrder = 1;
    this.scene.add(moonPool);

    // ---- The tree and its photo ornaments ----------------------------------
    this.tree = this._createTree(this.treeTheme);
    this.scene.add(this.tree.root);
    this.holidayLife = addHolidayLife(this.scene);
    this.ornaments = new PhotoOrnaments({
      parent: this.tree.rotationGroup,
      renderer: this.renderer,
    });
    this.meteorFX = new PhotoMeteorFX({
      scene: this.scene,
      camera: this.camera,
      getTarget: (photoId) => this.getPhotoStarWorldPosition(photoId),
      onImpact: (photoId) => this.ornaments.release(photoId),
    });
    this.placementSurface = this._buildPlacementSurface();

    // ---- Post processing ---------------------------------------------------
    const renderTarget = new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: 4,
    });
    this.composer = new EffectComposer(this.renderer, renderTarget);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.64, 0.82);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this._onPointerDown = this.handlePointerDown.bind(this);
    this._onPointerMove = this.handlePointerMove.bind(this);
    this._onPointerUp = this.handlePointerUp.bind(this);
    this._onPointerCancel = this.handlePointerCancel.bind(this);
    this._onWheel = this.handleWheel.bind(this);
    this._onResize = this.resize.bind(this);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this._onPointerDown);
    dom.addEventListener('pointermove', this._onPointerMove);
    dom.addEventListener('pointerup', this._onPointerUp);
    dom.addEventListener('pointercancel', this._onPointerCancel);
    dom.addEventListener('contextmenu', (event) => event.preventDefault());
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    window.addEventListener('resize', this._onResize);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
    }

    this.resize();
    this._syncStation(true);
  }

  // -------------------------------------------------------------------------
  // Photos & stations
  // -------------------------------------------------------------------------

  applyPhotos(photos, stationCount) {
    this.stationCount = Math.max(1, stationCount);
    this.ornaments.setPhotos(photos, this.stationCount);
    this.ornaments.setActiveStation(this.stationIndex);
    // Refreshing the photo list must not snap the tree to a scene centre.
    // Rotation is continuous; only keep the current viewing angle.
    this._syncStation(true);
  }

  /** Move a single photo star without reflowing the rest of the tree. */
  movePhotoCard(photo) {
    this.ornaments.setCardPlacement(photo, this.stationCount);
  }

  /** Update card textures/captions without touching the current viewing angle. */
  syncPhotoCards(photos, stationCount) {
    this.stationCount = Math.max(1, stationCount);
    this.ornaments.setPhotos(photos, this.stationCount);
    this.ornaments.setActiveStation(this.stationIndex);
  }

  getStationIndex() {
    const step = TAU / this.stationCount;
    return mod(Math.round(-this.targetRotation / step), this.stationCount);
  }

  _syncStation(force = false) {
    const index = this.getStationIndex();
    if (force || index !== this.stationIndex) {
      this.stationIndex = index;
      this.ornaments.setActiveStation(index);
      this.onStationChange(index, this.stationCount);
    }
  }

  goToStation(index, { immediate = false } = {}) {
    this._cancelReceiving();
    const wrapped = mod(Math.round(index), this.stationCount);
    const step = TAU / this.stationCount;
    const desired = -wrapped * step;
    // Pick the equivalent angle closest to where the tree currently is.
    const target = desired + TAU * Math.round((this.currentRotation - desired) / TAU);
    this.targetRotation = target;
    if (immediate) this.currentRotation = target;
    this.rotationDirty = false;
    this._syncStation(true);
  }

  stepStation(direction) {
    this.goToStation(this.getStationIndex() + direction);
  }

  /** Local angles of the photo stars currently visible around the tree. */
  getPhotoAngles() {
    const angles = [];
    for (const card of this.ornaments.cards.values()) {
      if (card.hold || card.targetReveal <= 0.5) continue;
      const angle = card.target?.angle;
      if (Number.isFinite(angle)) angles.push(angle);
    }
    return angles;
  }

  /**
   * Stops for a left/right turn: each visible photo, plus the centre of every
   * scene that has no photo. Empty centres keep the tree turning through blank
   * areas and let it move even before the first photo is uploaded.
   */
  getRotationStops() {
    const occupied = new Set();
    for (const card of this.ornaments.cards.values()) {
      if (Number.isInteger(card.station)) occupied.add(card.station);
    }
    return buildRotationStops(this.getPhotoAngles(), occupied, this.stationCount);
  }

  /** The visible card exactly centred at a given rotation, if any. */
  _photoAtRotation(rotation) {
    let found = null;
    let bestDistance = 1e-5;
    for (const card of this.ornaments.cards.values()) {
      if (card.hold || card.targetReveal <= 0.5) continue;
      const angle = card.target?.angle;
      if (!Number.isFinite(angle)) continue;
      let delta = (((-angle - rotation) % TAU) + TAU) % TAU;
      if (delta > Math.PI) delta -= TAU;
      if (Math.abs(delta) < bestDistance) {
        bestDistance = Math.abs(delta);
        found = card;
      }
    }
    return found;
  }

  /** Make the scene that owns this photo the active one (not just its sector). */
  _activatePhotoAtRotation(rotation) {
    const card = this._photoAtRotation(rotation);
    if (!card) {
      this._syncStation(true);
      return;
    }
    this.stationIndex = card.station;
    this.ornaments.setActiveStation(card.station);
    this.onStationChange(card.station, this.stationCount);
  }

  /**
   * Turn one stop at a time: the nearest photo in the requested direction, or
   * an empty scene centre when that scene has no photo yet.
   */
  stepPhoto(direction) {
    this._cancelReceiving();
    const stops = this.getRotationStops();
    if (stops.length === 0) return false;
    const next = nextPhotoRotation(this.targetRotation, stops, direction);
    if (!Number.isFinite(next) || Math.abs(next - this.targetRotation) < 1e-7) return false;
    this.targetRotation = next;
    this.rotationDirty = false;
    this.lastRotationInput = performance.now();
    this._activatePhotoAtRotation(next);
    return true;
  }

  snapToNearestStop() {
    this._cancelReceiving();
    const stops = this.getRotationStops();
    if (stops.length === 0) {
      this.goToStation(this.getStationIndex());
      return;
    }
    this.targetRotation = nearestPhotoRotation(this.targetRotation, stops);
    this.rotationDirty = false;
    this._activatePhotoAtRotation(this.targetRotation);
  }

  rotateBy(delta) {
    if (!Number.isFinite(delta) || delta === 0) return;
    this._cancelReceiving();
    this.targetRotation += delta;
    this.rotationDirty = false;
    this._syncStation();
  }

  /**
   * Turn the tree slowly towards a freshly uploaded memory while its meteor
   * is still crossing the sky. Any manual gesture/button input cancels the
   * slow receive damping immediately, so it never fights the user.
   */
  beginReceiveRotation(photoId, { duration = 1.9 } = {}) {
    const card = this.ornaments.getCardForPhoto(photoId);
    const angle = card?.target?.angle;
    if (!Number.isFinite(angle)) return false;
    const desired = -angle;
    const target = desired + TAU * Math.round((this.currentRotation - desired) / TAU);
    this.targetRotation = target;
    this.rotationDirty = false;
    this.receivingPhotoId = photoId;
    this.receivingUntil = performance.now() + duration * 1000;
    if (this.reducedMotion) {
      this.currentRotation = target;
      this.receivingUntil = 0;
    }
    this._activatePhotoAtRotation(target);
    return true;
  }

  _cancelReceiving() {
    this.receivingUntil = 0;
    this.receivingPhotoId = null;
  }

  /** Position in world space of a photo star, used as a meteor landing point. */
  getPhotoStarWorldPosition(photoId) {
    const card = this.ornaments.getCardForPhoto(photoId);
    if (!card) return null;
    if (!this._photoTarget) this._photoTarget = new THREE.Vector3();
    card.mesh.getWorldPosition(this._photoTarget);
    return this._photoTarget;
  }

  /**
   * An invisible surface just outside the tree envelope. Raycasting a pointer
   * against it gives the height and angle the user is pointing at, which lets
   * photo stars be dragged anywhere on the tree with the mouse.
   */
  _buildPlacementSurface() {
    const clearance = PHOTO_STAR.worldSize / 2 + 0.24;
    const points = [];
    for (let y = 1.55; y <= 7.401; y += 0.1) {
      const radius = Math.max(0.16, treeRadiusAt(y) + clearance);
      points.push(new THREE.Vector2(radius, y));
    }
    const geometry = new THREE.LatheGeometry(points, 72);
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    });
    const surface = new THREE.Mesh(geometry, material);
    surface.name = 'photo-placement-surface';
    surface.position.y = this.tree.root.position.y;
    surface.renderOrder = -1;
    this.scene.add(surface);
    return surface;
  }

  placementAt(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.placementSurface, false);
    if (hits.length === 0) return null;
    const hit = hits[0].point;
    const root = this.tree.root;
    let angle = Math.atan2(hit.x - root.position.x, hit.z - root.position.z) - this.currentRotation;
    angle = mod(angle, TAU);
    const y = hit.y - root.position.y;
    return { angle, y };
  }

  /**
   * The photo star nearest the centre of the view — the one a hand OK sign
   * will open. Only the current scene's front-facing, visible stars qualify.
   * A little hysteresis stops a selected star from flickering between two
   * neighbours while the camera is almost still.
   */
  pickCenteredPhoto({ currentId = null, hysteresis = 0.75, facingMin = 0.3 } = {}) {
    const candidates = [];
    for (const card of this.ornaments.cards.values()) {
      if (card.hold || !card.group.visible) continue;
      if (card.reveal < 0.35) continue;

      card.mesh.updateWorldMatrix(true, false);
      card.mesh.getWorldPosition(this._pickPosition);
      card.mesh.getWorldQuaternion(this._pickQuaternion);
      this._pickNormal.set(0, 0, 1).applyQuaternion(this._pickQuaternion);
      this._pickToCamera.copy(this.camera.position).sub(this._pickPosition).normalize();
      if (this._pickNormal.dot(this._pickToCamera) < facingMin) continue;

      this._pickProjected.copy(this._pickPosition).project(this.camera);
      if (this._pickProjected.z < -1 || this._pickProjected.z > 1) continue;
      if (Math.abs(this._pickProjected.x) > 0.92 || Math.abs(this._pickProjected.y) > 0.9) continue;

      candidates.push({
        id: card.photoId,
        distanceSq: this._pickProjected.x ** 2 + this._pickProjected.y ** 2,
      });
    }
    if (candidates.length === 0) return null;
    candidates.sort((a, b) => a.distanceSq - b.distanceSq);
    const nearest = candidates[0];
    if (currentId && nearest.id !== currentId) {
      const current = candidates.find((candidate) => candidate.id === currentId);
      if (current && nearest.distanceSq > current.distanceSq * hysteresis) {
        return currentId;
      }
    }
    return nearest.id;
  }

  setSelectedPhoto(photoId) {
    this.ornaments.setSelectedPhoto(photoId);
  }

  /**
   * Hold fresh photo cards back for a beat, then send a meteor down to each.
   * Cards are released by the meteor director at the moment of impact.
   */
  launchPhotoMeteors(photoIds, { startDelay = 0.35, stagger = 0.22, side = -1 } = {}) {
    if (typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const ids = [...new Set(photoIds)].filter((id) => this.ornaments.getCardForPhoto(id));
    ids.forEach((id) => this.ornaments.hold(id));
    ids.forEach((id, index) => {
      this.meteorFX.launch({
        photoId: id,
        delay: startDelay + index * stagger,
        // All new memories enter the clearing from the same side of the sky,
        // like a small meteor shower, instead of alternating left and right.
        side: side >= 0 ? 1 : -1,
      });
    });
  }

  // -------------------------------------------------------------------------
  // Zoom
  // -------------------------------------------------------------------------

  setScaleTarget(scale) {
    const next = clamp(scale, MIN_TREE_SCALE, MAX_TREE_SCALE);
    if (Math.abs(next - this.targetScale) < 0.0005) return;
    this.targetScale = next;
    this.onZoomChange(this.targetScale);
  }

  zoomBy(factor) {
    if (!Number.isFinite(factor) || factor <= 0) return;
    this.setScaleTarget(this.targetScale * factor);
  }

  resetZoom() {
    this.setScaleTarget(1);
    this.panTargetY = 0;
  }

  _visibleWorldHeight() {
    return this.baseWorldHeight / Math.max(0.5, this.currentScale);
  }

  /**
   * Move the picture up / down. Positive values move the scene down (the camera
   * looks a little higher), matching the direction of a dragged hand.
   */
  panByWorld(delta) {
    if (!Number.isFinite(delta)) return;
    this.panTargetY = clamp(this.panTargetY + delta, -PAN_LIMIT, PAN_LIMIT);
  }

  /** A normalised vertical gesture; 0.1 is roughly one tenth of the frame. */
  panByNormalized(delta, factor = ZOOM_DRAG_FACTOR) {
    if (!Number.isFinite(delta)) return;
    this.panByWorld(delta * this._visibleWorldHeight() * factor);
  }

  /** A vertical pointer drag in CSS pixels. The scene follows the pointer. */
  panByPixels(deltaPixels) {
    if (!Number.isFinite(deltaPixels) || this.height <= 0) return;
    this.panByWorld((deltaPixels / this.height) * this._visibleWorldHeight());
  }

  /**
   * Zoom is a true camera dolly toward the heart of the tree. Unlike scaling
   * the model around its base, this keeps a photo star near the centre of the
   * screen while it grows, so rotating to a star and pinching in reveals it.
   */
  _applyZoomCamera() {
    const zoom = Math.max(0.01, this.currentScale);
    const target = this.cameraTarget;
    const base = this.baseCameraPosition;
    this.camera.position.set(
      target.x + (base.x - target.x) / zoom,
      target.y + (base.y - target.y) / zoom,
      target.z + (base.z - target.z) / zoom,
    );
    this.camera.lookAt(target);
  }

  /**
   * A tiny, slow orbit and breathing motion of the viewer. It is applied after
   * the user-controlled dolly and never changes baseCameraPosition, so gesture
   * and pointer controls still work against the same stable target. Combined
   * with the drifting celestial sphere this gives parallax and a feeling of
   * standing in the scene instead of looking at a still backdrop.
   */
  _applyAmbientCamera(time) {
    if (this.reducedMotion || this.treeShowActive) return;
    const target = this.cameraTarget;
    const orbit = Math.sin(time * 0.042) * 0.026;
    const dx = this.camera.position.x - target.x;
    const dz = this.camera.position.z - target.z;
    const cos = Math.cos(orbit);
    const sin = Math.sin(orbit);
    this.camera.position.x = target.x + dx * cos - dz * sin;
    this.camera.position.z = target.z + dx * sin + dz * cos;
    this.camera.position.y += Math.sin(time * 0.034 + 0.8) * 0.06;
    this.camera.lookAt(target);
  }

  /**
   * The vertical heart of the current scenes' photo stars. Zooming eases the
   * camera target toward this height so the stars on the active side stay in
   * frame while they grow.
   */
  _activePhotoFocusY() {
    let minY = Infinity;
    let maxY = -Infinity;
    for (const card of this.ornaments.cards.values()) {
      if (card.station !== this.stationIndex) continue;
      const y = card.target?.y ?? card.current.y;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (!Number.isFinite(minY)) return this.baseCameraTargetY;
    return (minY + maxY) / 2;
  }

  // -------------------------------------------------------------------------
  // Interaction
  // -------------------------------------------------------------------------

  setInputEnabled(enabled) {
    this.inputEnabled = Boolean(enabled);
    if (!this.inputEnabled) {
      this.pointers.clear();
      this.drag = null;
      this.pinch = null;
    }
    this.renderer.domElement.style.cursor = this.inputEnabled ? 'grab' : 'default';
  }

  pickPhotoAt(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const meshes = this.ornaments.getInteractiveMeshes();
    if (meshes.length === 0) return null;
    const hits = this.raycaster.intersectObjects(meshes, false);
    return hits.length > 0 ? hits[0].object.userData.photoId : null;
  }

  handlePointerDown(event) {
    if (!this.inputEnabled) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    this.renderer.domElement.setPointerCapture?.(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.pointers.size === 1) {
      const photoId = this.pickPhotoAt(event.clientX, event.clientY);
      this.drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        distance: 0,
        rotated: false,
        axis: null,
        photoId,
        photoMoved: false,
        photoPlacement: null,
      };
      this.pinch = null;
      this.renderer.domElement.style.cursor = 'grabbing';
    } else if (this.pointers.size === 2) {
      this._finishPhotoDrag(this.drag);
      this.drag = null;
      const [a, b] = [...this.pointers.values()];
      this.pinch = {
        startDistance: pointerDistance(a, b),
        startScale: this.targetScale,
      };
    } else {
      this.drag = null;
      this.pinch = null;
    }
    event.preventDefault();
  }

  handlePointerMove(event) {
    const tracked = this.pointers.get(event.pointerId);
    if (!tracked) {
      if (!this.inputEnabled) return;
      if (event.pointerType === 'mouse') {
        const photoId = this.pickPhotoAt(event.clientX, event.clientY);
        this.renderer.domElement.style.cursor = photoId ? 'pointer' : 'grab';
      }
      return;
    }

    tracked.x = event.clientX;
    tracked.y = event.clientY;

    if (this.pointers.size === 2 && this.pinch) {
      const [a, b] = [...this.pointers.values()];
      const distance = pointerDistance(a, b);
      if (this.pinch.startDistance > 0) {
        this.setScaleTarget(this.pinch.startScale * (distance / this.pinch.startDistance));
      }
      return;
    }

    if (this.pointers.size === 1 && this.drag && this.drag.pointerId === event.pointerId) {
      const dx = event.clientX - this.drag.lastX;
      const dy = event.clientY - this.drag.lastY;
      this.drag.lastX = event.clientX;
      this.drag.lastY = event.clientY;

      const totalX = event.clientX - this.drag.startX;
      const totalY = event.clientY - this.drag.startY;
      this.drag.distance = Math.hypot(totalX, totalY);

      if (this.drag.photoId) {
        if (this.drag.axis === null) {
          if (this.drag.distance <= 6) return;
          this.drag.axis = 'photo';
          this.drag.rotated = true;
          this.drag.photoMoved = true;
        }
        const placement = this.placementAt(event.clientX, event.clientY);
        if (placement) {
          this.drag.photoPlacement = placement;
          this.onPhotoMove(this.drag.photoId, placement, false);
        }
        return;
      }

      if (this.drag.axis === null) {
        if (this.drag.distance <= 6) return;
        this.drag.axis = Math.abs(totalX) >= Math.abs(totalY) ? 'rotate' : 'pan';
        this.drag.rotated = true;
      }

      if (this.drag.axis === 'rotate') {
        this.rotateBy(dx * 0.0068);
      } else {
        this.panByPixels(dy);
      }
    }
  }

  _finishPhotoDrag(drag) {
    if (drag && drag.photoId && drag.photoMoved && drag.photoPlacement) {
      this.onPhotoMove(drag.photoId, drag.photoPlacement, true);
    }
  }

  handlePointerUp(event) {
    if (!this.pointers.has(event.pointerId)) return;
    const drag = this.drag;
    this.pointers.delete(event.pointerId);
    this.renderer.domElement.releasePointerCapture?.(event.pointerId);

    if (this.pointers.size === 0) {
      this._finishPhotoDrag(drag);
      this.drag = null;
      this.pinch = null;
      const dom = this.renderer.domElement;
      if (
        drag
        && drag.pointerId === event.pointerId
        && !drag.rotated
        && drag.distance < 6
        && this.inputEnabled
      ) {
        const photoId = this.pickPhotoAt(event.clientX, event.clientY);
        if (photoId) this.onPhotoClick(photoId);
      }
      dom.style.cursor = this.inputEnabled ? 'grab' : 'default';
    } else {
      // A two-finger pinch became a one-finger touch. Wait for a fresh touch
      // instead of letting the remaining finger jump the tree.
      this.drag = null;
      this.pinch = null;
    }
  }

  handlePointerCancel(event) {
    if (!this.pointers.has(event.pointerId)) return;
    this._finishPhotoDrag(this.drag);
    this.pointers.delete(event.pointerId);
    this.drag = null;
    this.pinch = null;
    if (this.pointers.size === 0) {
      this.renderer.domElement.style.cursor = this.inputEnabled ? 'grab' : 'default';
    }
  }

  handleWheel(event) {
    if (!this.inputEnabled) return;
    event.preventDefault();
    this.zoomBy(Math.exp(-event.deltaY * 0.0009));
  }

  // -------------------------------------------------------------------------
  // Per-frame update + render
  // -------------------------------------------------------------------------

  update(delta, time, nowMs) {
    const dt = clamp(delta, 0, 0.05);
    this.time = time;

    const receiveActive = nowMs < this.receivingUntil;
    this.currentRotation = dampAngle(
      this.currentRotation,
      this.targetRotation,
      receiveActive ? 2.9 : 28,
      dt,
    );
    this.tree.rotationGroup.rotation.y = this.currentRotation;

    this.currentScale = damp(this.currentScale, this.targetScale, 14, dt);
    this.currentPanY = damp(this.currentPanY, this.panTargetY, 12, dt);
    // Zooming and rotating never change the camera's vertical target on their
    // own. Only the vertical control moves it, so turning the tree cannot
    // make a zoomed photo drift up or down.
    this.cameraTarget.set(0, this.baseCameraTargetY + this.currentPanY, 0);
    this._applyZoomCamera();
    this._applyAmbientCamera(time);

    this.tree.update(dt, time, this.camera);
    if (this.treeShowActive && this.tree.showComplete) this.setTreeShowActive(false);
    if (this.treeShowActive) {
      this.ornaments.setTreeShowProgress?.(this.tree.getGrowProgress?.() ?? 1);
    }
    this.ornaments.update(dt, time);
    this.meteorFX.update(dt);
    this.environment.update(dt, time);
  }

  // -------------------------------------------------------------------------
  // Adaptive quality
  //   0 high   : full bloom + 4x MSAA + shadows, pixel ratio capped at 1.5
  //   1 balanced: bloom, shadows off, pixel ratio capped at 1.0
  //   2 smooth : direct render (no bloom/MSAA), fewer particles, ratio <= 0.8
  //   3 eco    : direct render at <= 0.65, 30 fps cadence and minimal particles
  // -------------------------------------------------------------------------
  _targetPixelRatio() {
    const mobile = (this.width / Math.max(1, this.height)) < 0.9;
    const caps = mobile ? [1.25, 1, 0.8, 0.65] : [1.5, 1, 0.8, 0.65];
    return Math.max(0.5, Math.min(window.devicePixelRatio || 1, caps[this.quality] ?? 1.5));
  }

  _applyRenderSize() {
    this.pixelRatio = this._targetPixelRatio();
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
    this.composer.setPixelRatio(this.pixelRatio);
    this.composer.setSize(this.width, this.height);
    this.environment.setViewport(this.height, this.camera.fov, this.pixelRatio);
    this.tree.setViewport(this.height, this.camera.fov, this.pixelRatio);
  }

  /** Called by the performance monitor when a slower device needs relief. */
  setQuality(level) {
    const next = clamp(Math.round(level), 0, 3);
    if (next === this.quality) return this.quality;
    this.quality = next;
    const high = next === 0;
    this.renderer.shadowMap.enabled = high;
    if (this.keyLight) this.keyLight.castShadow = high;
    this.environment.setQuality?.(next);
    this.tree.setQuality?.(next);
    if (this.width > 0 && this.height > 0) this._applyRenderSize();
    return this.quality;
  }

  /** Hide the interactive photos/reindeer while the particle show builds the tree. */
  setTreeShowActive(active) {
    this.treeShowActive = Boolean(active);
    this.ornaments.group.visible = true;
    this.ornaments.setTreeShowProgress?.(this.treeShowActive
      ? (this.tree.getGrowProgress?.() ?? 0)
      : 1);
    for (const reindeer of this.holidayLife?.reindeer || []) {
      reindeer.visible = !this.treeShowActive;
    }
    for (const drift of this.snowDrifts || []) {
      drift.visible = !this.treeShowActive;
    }
    this.tree.setShowActive?.(this.treeShowActive);
  }

  startTreeShow() {
    this.tree.startShow?.();
    this.setTreeShowActive(true);
  }

  finishTreeShow() {
    this.tree.finishShow?.();
    this.setTreeShowActive(false);
  }

  getTreeShowProgress() {
    return this.tree.getShowProgress?.() ?? 1;
  }

  getTreeGrowProgress() {
    return this.tree.getGrowProgress?.() ?? 1;
  }

  _createTree(theme) {
    if (this._treeCache.has(theme)) return this._treeCache.get(theme);
    const tree = theme === 'classic' ? new ClassicChristmasTree() : new SilverChristmasTree();
    this._treeCache.set(theme, tree);
    return tree;
  }

  /**
   * Swap the visible tree while keeping the same photo ornaments, screen
   * projection, gestures and placement surface. Both models are built lazily
   * and cached so the visitor can flip between "银白流光" and "星夜暖金"
   * without waiting for a full rebuild or losing any uploaded memories.
   */
  setTreeTheme(nextTheme) {
    const next = nextTheme === 'classic' ? 'classic' : 'silver';
    if (next === this.treeTheme) return false;
    const oldTree = this.tree;
    const newTree = this._createTree(next);
    newTree.root.position.y = oldTree.root.position.y;
    newTree.rotationGroup.rotation.y = this.currentRotation;
    if (this.ornaments?.group) {
      this.ornaments.group.removeFromParent();
      newTree.rotationGroup.add(this.ornaments.group);
    }
    this.scene.remove(oldTree.root);
    this.scene.add(newTree.root);
    this.tree = newTree;
    this.treeTheme = next;
    // A manual theme switch always shows the steady state. The main UI may
    // call startTreeShow() immediately after this to replay the opening.
    newTree.finishShow?.();
    this.setTreeShowActive(false);
    newTree.setViewport?.(this.height, this.camera.fov, this.pixelRatio);
    newTree.setQuality?.(this.quality);
    return true;
  }

  getTreeTheme() {
    return this.treeTheme;
  }

  render(nowMs = performance.now()) {
    // In eco mode, draw at most 30 fps. A regular 30 fps cadence looks much
    // calmer on integrated graphics than an irregular 15–25 fps stream.
    if (this.quality >= 3 && nowMs - this._lastDrawAt < 30) return;
    this._lastDrawAt = nowMs;
    if (this.quality >= 2) {
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.scene, this.camera);
    } else {
      this.composer.render();
    }
  }

  resize() {
    const width = Math.max(1, this.container.clientWidth || window.innerWidth);
    const height = Math.max(1, this.container.clientHeight || window.innerHeight);
    if (width === this.width && height === this.height
      && this.pixelRatio === this._targetPixelRatio()) {
      return;
    }
    this.width = width;
    this.height = height;

    const aspect = width / height;
    const fov = aspect < 0.9 ? 46 : 40;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fov) / 2);

    const requiredHeight = aspect < 0.9 ? 11.8 : 11.6;
    const requiredWidth = aspect < 0.9 ? 9.2 : 9.8;
    const distanceForHeight = requiredHeight / (2 * tanHalfFov);
    const distanceForWidth = requiredWidth / (2 * tanHalfFov * Math.max(0.3, aspect));
    const distance = Math.max(distanceForHeight, distanceForWidth);
    this.baseWorldHeight = 2 * distance * tanHalfFov;

    this.camera.fov = fov;
    this.camera.aspect = aspect;
    this.baseCameraPosition.set(0, aspect < 0.9 ? 5.9 : 5.35, distance);
    this.baseCameraTargetY = aspect < 0.9 ? 4.6 : 4.55;
    this.cameraTarget.set(0, this.baseCameraTargetY, 0);
    this._applyZoomCamera();
    this.camera.updateProjectionMatrix();

    this._applyRenderSize();
  }
}
