import * as THREE from 'three';
import {
  createGlowTexture,
  createSelectionRingTexture,
  createShootingStarTexture,
  createStarSparkTexture,
} from './textures.js';
import { METEOR_STYLES, createMeteorStyleBag } from './meteor-styles.js';
import { clamp } from './utils.js';

function lerp(min, max, t) {
  return min + (max - min) * t;
}

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * A little arrival ceremony for freshly uploaded memories. Each upload picks
 * one of ten meteor identities (gold, rose twin-tail, ice, twin stars, aurora,
 * ember, prism, silver ring, violet swirl or stardust shower) from a shuffled
 * bag, so every round shows variety without back-to-back repeats. The photo
 * star is released at the same instant the meteor lands.
 */
export class PhotoMeteorFX {
  constructor({ scene, camera, getTarget, onImpact }) {
    this.scene = scene;
    this.camera = camera;
    this.getTarget = getTarget;
    this.onImpact = onImpact || (() => {});

    this.group = new THREE.Group();
    this.group.name = 'photo-meteors';
    this.scene.add(this.group);

    this.queued = [];
    this.meteors = [];
    this.bursts = [];
    this.styles = METEOR_STYLES;
    this.styleBag = createMeteorStyleBag();

    this.glowTexture = createGlowTexture(128);
    this.streakTexture = createShootingStarTexture();
    this.starTexture = createStarSparkTexture();
    this.ringTexture = createSelectionRingTexture();
    this.streakGeometry = new THREE.PlaneGeometry(1, 1);

    this._target = new THREE.Vector3();
    this._head = new THREE.Vector3();
    this._previous = new THREE.Vector3();
    this._direction = new THREE.Vector3();
    this._flightDir = new THREE.Vector3();
    this._flightUp = new THREE.Vector3();
    this._toCamera = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._normal = new THREE.Vector3();
    this._basis = new THREE.Matrix4();
    this._trailCenter = new THREE.Vector3();
  }

  launch({ photoId, delay = 0, side = 1, styleIndex }) {
    const count = METEOR_STYLES.length;
    const chosen = Number.isInteger(styleIndex)
      ? ((styleIndex % count) + count) % count
      : this.styleBag.next();
    this.queued.push({
      photoId,
      delay: Math.max(0, delay),
      side: side >= 0 ? 1 : -1,
      styleIndex: chosen,
    });
  }

  _targetFor(photoId) {
    const target = this.getTarget(photoId);
    if (!target) return null;
    this._target.copy(target);
    return this._target;
  }

  _spawn(queued) {
    const target = this._targetFor(queued.photoId);
    if (!target) {
      this.onImpact(queued.photoId);
      return;
    }

    const style = METEOR_STYLES[queued.styleIndex] || METEOR_STYLES[0];
    const side = queued.side;
    const start = new THREE.Vector3(
      target.x + side * (style.start.distance + Math.random() * style.start.distanceSpread),
      target.y + style.start.height + Math.random() * style.start.heightSpread,
      target.z + style.start.depth + Math.random() * style.start.depthSpread,
    );

    const heads = style.heads.map((spec) => {
      const isStar = (spec.texture || style.headTexture) === 'star';
      const material = new THREE.SpriteMaterial({
        map: isStar ? this.starTexture : this.glowTexture,
        color: spec.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(spec.size);
      sprite.renderOrder = 20;
      sprite.position.copy(start);
      this.group.add(sprite);
      return { sprite, material, offset: spec.offset || 0, scale: spec.size };
    });

    const trails = style.trails.map((spec) => {
      const length = spec.length + Math.random() * style.trailLengthSpread;
      const width = Math.max(0.02, spec.width + Math.random() * style.trailWidthSpread);
      const material = new THREE.MeshBasicMaterial({
        map: this.streakTexture,
        color: spec.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
        fog: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.streakGeometry, material);
      mesh.renderOrder = 19;
      this.group.add(mesh);
      return {
        mesh,
        material,
        offset: spec.offset || 0,
        length,
        width,
        opacity: spec.opacity,
      };
    });

    let ring = null;
    if (style.ring) {
      const material = new THREE.SpriteMaterial({
        map: this.ringTexture,
        color: style.ring.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(style.ring.scale);
      sprite.renderOrder = 18;
      sprite.position.copy(start);
      this.group.add(sprite);
      ring = { sprite, material, spec: style.ring };
    }

    const sparks = [];
    if (style.sparks) {
      for (let i = 0; i < style.sparks.count; i += 1) {
        const material = new THREE.SpriteMaterial({
          map: this.glowTexture,
          color: randomFrom(style.sparks.colors),
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: true,
          blending: THREE.AdditiveBlending,
          fog: false,
        });
        const sprite = new THREE.Sprite(material);
        const size = lerp(style.sparks.sizeMin, style.sparks.sizeMax, Math.random());
        sprite.scale.setScalar(size);
        sprite.renderOrder = 18;
        sprite.position.copy(start);
        this.group.add(sprite);
        sparks.push({
          sprite,
          material,
          size,
          phase: Math.random() * Math.PI * 2,
          lateral: (Math.random() * 2 - 1) * style.sparks.lateral,
          back: lerp(style.sparks.backMin, style.sparks.backMax, Math.random()),
        });
      }
    }

    this.meteors.push({
      photoId: queued.photoId,
      style,
      styleId: style.id,
      side,
      start,
      base: start.clone(),
      heads,
      trails,
      ring,
      sparks,
      age: 0,
      duration: Math.max(0.4, style.duration.base + Math.random() * style.duration.spread),
      lift: style.path.lift + Math.random() * style.path.liftSpread,
      sway: style.path.sway + Math.random() * style.path.swaySpread,
      wiggle: style.path.wiggle + Math.random() * style.path.wiggleSpread,
      waves: style.path.waves || 1,
      heading: new THREE.Vector3(target.x - start.x, target.y - start.y, target.z - start.z),
    });
  }

  /**
   * Face the streak planes at the camera while their +X axis follows the
   * flight. Extra ribbons and heads are offset along the camera-facing "up"
   * vector, converging into the landing point.
   */
  _alignTrails(meteor, headPosition, direction, converge) {
    const dir = this._right.copy(direction);
    if (dir.lengthSq() < 1e-8) dir.copy(meteor.heading);
    if (dir.lengthSq() < 1e-8) return;
    dir.normalize();

    const toCamera = this._toCamera.copy(this.camera.position).sub(headPosition);
    if (toCamera.lengthSq() < 1e-8) toCamera.set(0, 0, 1);
    toCamera.normalize();

    // A camera-facing basis whose +X axis follows the meteor's flight.
    const up = this._up.crossVectors(toCamera, dir);
    if (up.lengthSq() < 1e-8) up.set(0, 1, 0);
    up.normalize();
    const normal = this._normal.crossVectors(dir, up).normalize();

    this._basis.makeBasis(dir, up, normal);
    this._flightDir.copy(dir);
    this._flightUp.copy(up);

    for (const trail of meteor.trails) {
      this._trailCenter.copy(headPosition)
        .addScaledVector(up, trail.offset * converge)
        .addScaledVector(dir, -trail.length * 0.43);
      trail.mesh.position.copy(this._trailCenter);
      trail.mesh.quaternion.setFromRotationMatrix(this._basis);
      trail.mesh.scale.set(trail.length, trail.width, 1);
    }
  }

  _burst(position, style) {
    const flashSpec = style.flash;
    const burstSpec = style.burst;

    const flashMaterial = new THREE.SpriteMaterial({
      map: this.glowTexture,
      color: flashSpec.color,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const flash = new THREE.Sprite(flashMaterial);
    flash.position.copy(position);
    flash.scale.setScalar(flashSpec.scale);
    flash.renderOrder = 22;
    this.group.add(flash);

    const count = burstSpec.count;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = position.x + (Math.random() - 0.5) * burstSpec.spread;
      positions[i * 3 + 1] = position.y + (Math.random() - 0.5) * burstSpec.spread;
      positions[i * 3 + 2] = position.z + (Math.random() - 0.5) * burstSpec.spread;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = lerp(burstSpec.speedMin, burstSpec.speedMax, Math.random());
      velocities.push(new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed * 0.9 + burstSpec.upBias,
        Math.sin(phi) * Math.sin(theta) * speed,
      ));

      const color = new THREE.Color(randomFrom(burstSpec.colors));
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: burstSpec.size,
      map: this.glowTexture,
      transparent: true,
      opacity: 0.95,
      vertexColors: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      fog: false,
    });
    const points = new THREE.Points(geometry, material);
    points.renderOrder = 21;
    points.frustumCulled = false;
    this.group.add(points);

    this.bursts.push({
      flash,
      flashAge: 0,
      flashLife: flashSpec.life,
      flashScale: flashSpec.scale,
      points,
      velocities,
      age: 0,
      life: burstSpec.life + Math.random() * burstSpec.lifeSpread,
      gravity: burstSpec.gravity,
    });
  }

  _disposeMeteor(meteor) {
    for (const head of meteor.heads) {
      head.sprite.removeFromParent();
      head.material.dispose();
    }
    for (const trail of meteor.trails) {
      trail.mesh.removeFromParent();
      trail.material.dispose();
    }
    if (meteor.ring) {
      meteor.ring.sprite.removeFromParent();
      meteor.ring.material.dispose();
    }
    for (const spark of meteor.sparks) {
      spark.sprite.removeFromParent();
      spark.material.dispose();
    }
  }

  _disposeBurst(burst) {
    burst.flash.removeFromParent();
    burst.points.removeFromParent();
    burst.flash.material.dispose();
    if (burst.points.geometry) burst.points.geometry.dispose();
    burst.points.material.dispose();
  }

  update(dt) {
    for (let i = this.queued.length - 1; i >= 0; i -= 1) {
      const queued = this.queued[i];
      queued.delay -= dt;
      if (queued.delay <= 0) {
        this.queued.splice(i, 1);
        this._spawn(queued);
      }
    }

    for (let i = this.meteors.length - 1; i >= 0; i -= 1) {
      const meteor = this.meteors[i];
      meteor.age += dt;
      const t = clamp(meteor.age / meteor.duration, 0, 1);
      const style = meteor.style;

      const target = this._targetFor(meteor.photoId);
      if (!target) {
        this.onImpact(meteor.photoId);
        this._disposeMeteor(meteor);
        this.meteors.splice(i, 1);
        continue;
      }

      // Fast entrance, gentle deceleration into the landing point.
      const e = 1 - Math.pow(1 - t, 2.15);
      this._previous.copy(meteor.base);
      this._head.lerpVectors(meteor.start, target, e);
      const arc = Math.sin(Math.PI * t);
      const wobble = arc * Math.sin(Math.PI * t * meteor.waves) * meteor.wiggle;
      this._head.y += arc * meteor.lift + wobble * 0.18;
      this._head.x += arc * meteor.sway * meteor.side + wobble * 0.55 * meteor.side;
      meteor.base.copy(this._head);

      if (t > 0.04) {
        this._direction.copy(this._head).sub(this._previous);
        if (this._direction.lengthSq() < 1e-7) this._direction.copy(meteor.heading);
      } else {
        this._direction.copy(meteor.heading);
      }

      const converge = Math.pow(1 - t, 0.85);
      this._alignTrails(meteor, this._head, this._direction, converge);

      for (const head of meteor.heads) {
        head.sprite.position.copy(this._head)
          .addScaledVector(this._flightUp, head.offset * converge);
      }
      if (meteor.ring) {
        meteor.ring.sprite.position.copy(this._head);
        meteor.ring.material.rotation += meteor.ring.spec.spin * dt;
      }
      if (meteor.sparks.length > 0) {
        for (const spark of meteor.sparks) {
          spark.sprite.position.copy(this._head)
            .addScaledVector(this._flightDir, -spark.back * converge)
            .addScaledVector(this._flightUp, spark.lateral * converge);
        }
      }

      const fadeOut = t > 0.94 ? 1 - (t - 0.94) / 0.06 : 1;
      const fadeIn = clamp(t / 0.14, 0, 1);
      const fade = fadeIn * fadeOut;

      for (const head of meteor.heads) {
        head.material.opacity = fade * style.headOpacity;
        head.sprite.scale.setScalar(head.scale * (0.8 + (1 - e) * 0.35));
      }
      for (const trail of meteor.trails) {
        trail.material.opacity = fade * trail.opacity;
      }
      if (meteor.ring) {
        meteor.ring.material.opacity = fade * meteor.ring.spec.opacity;
        meteor.ring.sprite.scale.setScalar(
          meteor.ring.spec.scale * (0.94 + 0.08 * Math.sin(meteor.age * 5.2)),
        );
      }
      for (const spark of meteor.sparks) {
        const flicker = 0.62 + 0.38 * Math.sin(meteor.age * 12 + spark.phase);
        spark.material.opacity = fade * style.sparks.opacity * flicker;
        spark.sprite.scale.setScalar(spark.size * (0.8 + 0.25 * flicker));
      }

      if (t >= 1) {
        this._burst(target, style);
        this.onImpact(meteor.photoId);
        this._disposeMeteor(meteor);
        this.meteors.splice(i, 1);
      }
    }

    for (let i = this.bursts.length - 1; i >= 0; i -= 1) {
      const burst = this.bursts[i];
      burst.age += dt;
      burst.flashAge += dt;

      const positionAttribute = burst.points.geometry.attributes.position;
      const array = positionAttribute.array;
      for (let j = 0; j < burst.velocities.length; j += 1) {
        const velocity = burst.velocities[j];
        velocity.y -= burst.gravity * dt;
        array[j * 3] += velocity.x * dt;
        array[j * 3 + 1] += velocity.y * dt;
        array[j * 3 + 2] += velocity.z * dt;
      }
      positionAttribute.needsUpdate = true;

      const pointLife = clamp(burst.age / burst.life, 0, 1);
      burst.points.material.opacity = 0.95 * Math.pow(1 - pointLife, 1.5);

      const flashLife = clamp(burst.flashAge / burst.flashLife, 0, 1);
      burst.flash.scale.setScalar(
        burst.flashScale * (1 + 4.8 * (1 - Math.pow(1 - flashLife, 2))),
      );
      burst.flash.material.opacity = 0.95 * Math.pow(1 - flashLife, 1.8);

      if (pointLife >= 1 && flashLife >= 1) {
        this._disposeBurst(burst);
        this.bursts.splice(i, 1);
      }
    }
  }
}
