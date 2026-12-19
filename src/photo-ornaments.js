import * as THREE from 'three';
import { PHOTO_STAR, drawPhotoStar } from './image-utils.js';
import { treeMaxRadiusBetween, treeRadiusAt } from './tree-shape.js';
import { TAU, clamp, damp, dampAngle, mod } from './utils.js';
import { createGlowTexture, createSelectionRingTexture } from './textures.js';

/**
 * Relative (angle offset, height) patterns for the six photo-star places on
 * one side of the tree. The stars get smaller as more gather, so six can share
 * a scene without crowding its silhouette.
 */
const SLOTS = {
  1: [{ off: 0.0, y: 4.35 }],
  2: [
    { off: -0.35, y: 3.3 },
    { off: 0.34, y: 5.0 },
  ],
  3: [
    { off: -0.37, y: 3.15 },
    { off: 0.02, y: 5.15 },
    { off: 0.38, y: 3.6 },
  ],
  4: [
    { off: -0.4, y: 3.15 },
    { off: 0.4, y: 3.3 },
    { off: -0.22, y: 5.05 },
    { off: 0.22, y: 5.15 },
  ],
  5: [
    { off: -0.4, y: 3.15 },
    { off: 0.4, y: 3.3 },
    { off: 0.0, y: 4.2 },
    { off: -0.22, y: 5.05 },
    { off: 0.22, y: 5.15 },
  ],
  6: [
    { off: -0.42, y: 3.0 },
    { off: 0.42, y: 3.15 },
    { off: -0.23, y: 4.05 },
    { off: 0.23, y: 4.2 },
    { off: -0.34, y: 5.2 },
    { off: 0.34, y: 5.3 },
  ],
};

/** A lone photo star cycles through heights from scene to scene. */
const SINGLE_SLOTS = [
  { off: 0.0, y: 4.85 },
  { off: 0.0, y: 3.55 },
  { off: 0.0, y: 4.35 },
  { off: 0.0, y: 5.05 },
  { off: 0.0, y: 3.85 },
  { off: 0.0, y: 4.65 },
  { off: 0.0, y: 5.2 },
  { off: 0.0, y: 3.3 },
  { off: 0.0, y: 4.5 },
  { off: 0.0, y: 3.95 },
];

const ACTIVE_COLOR = new THREE.Color(1, 1, 1);
const IDLE_COLOR = new THREE.Color(0.7, 0.76, 0.88);

function layoutFor(photos, stationCount) {
  const groups = Array.from({ length: stationCount }, () => []);
  for (const photo of photos) {
    if (Number.isInteger(photo.station) && photo.station >= 0 && photo.station < stationCount) {
      groups[photo.station].push(photo);
    }
  }

  const layouts = new Map();
  groups.forEach((list, station) => {
    if (list.length === 0) return;
    const fixed = list.filter((photo) => !(photo.placement
      && Number.isFinite(photo.placement.angle)
      && Number.isFinite(photo.placement.y)));
    const pattern = fixed.length === 0
      ? null
      : fixed.length === 1
        ? [SINGLE_SLOTS[station % SINGLE_SLOTS.length]]
        : SLOTS[Math.min(fixed.length, 6)];
    // Slightly smaller stars in fuller scenes keep clear gaps around every
    // photo; scenes still never hold more than six automatic memories.
    const autoScale = [1, 1, 1, 0.97, 0.9, 0.82, 0.73][Math.min(fixed.length, 6)];
    const fixedIndex = new Map(fixed.map((photo, index) => [photo.id, index]));
    const stationAngle = (station / stationCount) * TAU;

    list.forEach((photo) => {
      if (photo.placement
        && Number.isFinite(photo.placement.angle)
        && Number.isFinite(photo.placement.y)) {
        const y = clamp(photo.placement.y, 1.55, 7.4);
        const radius = treeRadiusAt(y) + PHOTO_STAR.worldSize / 2 + 0.24;
        layouts.set(photo.id, {
          angle: mod(photo.placement.angle, TAU),
          y,
          radius,
          station,
          scale: 1,
        });
        return;
      }
      if (!pattern) return;
      const index = fixedIndex.get(photo.id) ?? 0;
      const slot = pattern[Math.min(index, pattern.length - 1)];
      const radius = treeMaxRadiusBetween(
        slot.y - PHOTO_STAR.worldSize / 2 - 0.12,
        slot.y + PHOTO_STAR.worldSize / 2 + 0.12,
      ) + 0.26;
      layouts.set(photo.id, {
        angle: stationAngle + slot.off,
        y: slot.y,
        radius,
        station,
        scale: autoScale,
      });
    });
  });
  return layouts;
}

export class PhotoOrnaments {
  constructor({ parent, renderer }) {
    this.parent = parent;
    this.renderer = renderer;
    this.group = new THREE.Group();
    this.group.name = 'photo-ornaments';
    this.parent.add(this.group);

    this.cards = new Map();
    this.leaving = [];
    this.heldIds = new Set();
    this.activeStation = 0;
    this.stationCount = 8;
    this.glowTexture = createGlowTexture(256);
    this.selectionTexture = createSelectionRingTexture();
    this.selectedId = null;
    this.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.planeGeometry = new THREE.PlaneGeometry(PHOTO_STAR.worldSize, PHOTO_STAR.worldSize);
    this._targetColor = new THREE.Color();
  }

  makeCard(photo, layout) {
    const canvas = drawPhotoStar(photo.image, { video: photo.kind === 'video' });
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.anisotropy;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const material = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.FrontSide,
      alphaTest: 0.45,
      toneMapped: true,
    });

    const mesh = new THREE.Mesh(this.planeGeometry, material);
    mesh.userData.photoId = photo.id;
    mesh.castShadow = false;

    const glowMaterial = new THREE.SpriteMaterial({
      map: this.glowTexture,
      color: '#ffc878',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const glow = new THREE.Sprite(glowMaterial);
    glow.scale.set(0.82, 0.92, 1);
    glow.position.set(0, 0, -0.06);
    glow.renderOrder = 2;

    const ringMaterial = new THREE.SpriteMaterial({
      map: this.selectionTexture,
      color: '#ffe2a6',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const ring = new THREE.Sprite(ringMaterial);
    ring.scale.set(0.78, 0.78, 1);
    ring.position.set(0, 0, -0.02);
    ring.renderOrder = 3;

    const group = new THREE.Group();
    group.rotation.order = 'YXZ';
    group.add(glow);
    group.add(mesh);
    group.add(ring);
    this.group.add(group);

    return {
      photoId: photo.id,
      group,
      mesh,
      glow,
      ring,
      material,
      glowMaterial,
      ringMaterial,
      texture,
      canvas,
      image: photo.image,
      caption: photo.caption,
      kind: photo.kind || 'photo',
      station: layout.station,
      phase: Math.random() * TAU,
      reveal: 0,
      targetReveal: 1,
      activeAmount: 0,
      hold: false,
      flash: 0,
      current: {
        angle: layout.angle,
        y: layout.y - 0.34,
        radius: layout.radius,
      },
      target: { ...layout },
      color: new THREE.Color(0.7, 0.76, 0.88),
    };
  }

  redrawCard(card, photo) {
    card.canvas = drawPhotoStar(photo.image, { video: photo.kind === 'video' });
    card.texture.image = card.canvas;
    card.texture.needsUpdate = true;
    card.caption = photo.caption;
    card.image = photo.image;
    card.kind = photo.kind || 'photo';
  }

  /** Sync cards with the current photo list and their station assignments. */
  setPhotos(photos, stationCount) {
    this.stationCount = stationCount;
    const layouts = layoutFor(photos, stationCount);
    const ids = new Set(photos.map((photo) => photo.id));

    for (const [id, card] of [...this.cards.entries()]) {
      if (!ids.has(id)) {
        this.cards.delete(id);
        this.heldIds.delete(id);
        card.hold = false;
        card.targetReveal = 0;
        this.leaving.push(card);
      }
    }

    for (const photo of photos) {
      const layout = layouts.get(photo.id);
      if (!layout) continue;
      let card = this.cards.get(photo.id);
      if (!card) {
        card = this.makeCard(photo, layout);
        this.cards.set(photo.id, card);
        card.hold = this.heldIds.has(photo.id);
        card.targetReveal = card.hold ? 0 : 1;
        continue;
      }
      if (photo.caption !== card.caption
        || photo.image !== card.image
        || (photo.kind || 'photo') !== (card.kind || 'photo')) {
        this.redrawCard(card, photo);
      }
      card.target = { ...layout };
      card.station = layout.station;
      card.hold = this.heldIds.has(photo.id);
      card.targetReveal = card.hold ? 0 : 1;
    }
  }

  /** Keep a freshly uploaded card hidden until its meteor lands. */
  hold(photoId) {
    this.heldIds.add(photoId);
    const card = this.cards.get(photoId);
    if (!card) return;
    card.hold = true;
    card.targetReveal = 0;
    card.reveal = 0;
    card.flash = 0;
    card.group.visible = false;
  }

  /** Reveal a held card with a small pop after its meteor touches down. */
  release(photoId) {
    this.heldIds.delete(photoId);
    const card = this.cards.get(photoId);
    if (!card) return;
    card.hold = false;
    card.targetReveal = 1;
    card.flash = 1;
  }

  /**
   * Move one card without re-running the full station layout. Used while a
   * photo star is dragged: the other stars must stay exactly where they are.
   */
  setCardPlacement(photo, stationCount) {
    if (!photo || !photo.placement) return;
    const card = this.cards.get(photo.id);
    if (!card) return;
    if (!Number.isFinite(photo.placement.angle) || !Number.isFinite(photo.placement.y)) return;
    this.stationCount = stationCount;
    const y = clamp(photo.placement.y, 1.55, 7.4);
    const radius = treeRadiusAt(y) + PHOTO_STAR.worldSize / 2 + 0.24;
    card.target = {
      angle: mod(photo.placement.angle, TAU),
      y,
      radius,
      station: photo.station,
      scale: 1,
    };
    card.station = photo.station;
  }

  setActiveStation(index) {
    this.activeStation = index;
  }

  /** Mark one photo star for the OK gesture; pass null to clear the mark. */
  setSelectedPhoto(photoId) {
    this.selectedId = photoId && this.cards.has(photoId) ? photoId : null;
  }

  getCardForPhoto(photoId) {
    return this.cards.get(photoId) || null;
  }

  getInteractiveMeshes() {
    const meshes = [];
    for (const card of this.cards.values()) {
      if (!card.hold && card.group.visible) meshes.push(card.mesh);
    }
    return meshes;
  }

  update(dt, time) {
    const colorEase = 1 - Math.exp(-4.5 * dt);

    for (const card of this.cards.values()) {
      card.current.angle = dampAngle(card.current.angle, card.target.angle, 5.5, dt);
      card.current.y = damp(card.current.y, card.target.y, 5.5, dt);
      card.current.radius = damp(card.current.radius, card.target.radius, 5.5, dt);
      card.reveal = damp(card.reveal, card.hold ? 0 : 1, 6.5, dt);
      card.flash = damp(card.flash, 0, 4.5, dt);
      card.layoutScale = damp(card.layoutScale ?? 1, card.target.scale ?? 1, 6, dt);

      const isActive = card.station === this.activeStation;
      const isSelected = card.photoId === this.selectedId
        && !card.hold
        && card.reveal > 0.6;
      card.activeAmount = damp(card.activeAmount, isActive ? 1 : 0, 5, dt);

      const { angle, y, radius } = card.current;
      const bob = Math.sin(time * (isActive ? 1.15 : 0.7) + card.phase) * (0.02 + card.activeAmount * 0.014);
      const twinkleScale = 1 + Math.sin(time * 1.55 + card.phase) * (0.012 + card.activeAmount * 0.014);
      const scale = Math.max(
        0.0001,
        card.reveal * card.layoutScale
        * (0.955 + card.activeAmount * 0.05 + card.flash * 0.3 + (isSelected ? 0.035 : 0)) * twinkleScale,
      );

      card.group.position.set(Math.sin(angle) * radius, y + bob, Math.cos(angle) * radius);
      card.group.rotation.y = angle;
      card.group.rotation.x = Math.sin(time * 0.55 + card.phase) * 0.022;
      card.group.rotation.z = Math.sin(time * 0.32 + card.phase * 1.6) * 0.075;
      card.group.scale.setScalar(scale);
      card.group.visible = card.reveal > 0.004 || card.flash > 0.02;

      const lit = isActive || isSelected;
      this._targetColor.copy(lit ? ACTIVE_COLOR : IDLE_COLOR);
      card.color.lerp(this._targetColor, colorEase);
      card.material.color.copy(card.color);

      const glowTarget = lit
        ? 0.1 + card.flash * 0.35 + (isSelected ? 0.07 : 0) + Math.sin(time * 1.3 + card.phase) * 0.018
        : 0;
      card.glowMaterial.opacity = damp(card.glowMaterial.opacity, glowTarget, 4, dt);

      const ringTarget = isSelected
        ? 0.79 + Math.sin(time * 4.1 + card.phase) * 0.11
        : 0;
      card.ringMaterial.opacity = damp(card.ringMaterial.opacity, ringTarget, 7, dt);
      card.ring.scale.setScalar(0.76 + (isSelected ? Math.sin(time * 3.2 + card.phase) * 0.018 : 0));
    }

    for (let i = this.leaving.length - 1; i >= 0; i -= 1) {
      const card = this.leaving[i];
      card.reveal = damp(card.reveal, 0, 8, dt);
      card.group.scale.setScalar(Math.max(0.0001, card.reveal));
      card.glowMaterial.opacity = damp(card.glowMaterial.opacity, 0, 8, dt);
      if (card.reveal < 0.025) {
        this.disposeCard(card);
        this.leaving.splice(i, 1);
      }
    }
  }

  disposeCard(card) {
    card.group.removeFromParent();
    card.material.dispose();
    card.texture.dispose();
    card.glowMaterial.dispose();
    card.ringMaterial.dispose();
  }
}
