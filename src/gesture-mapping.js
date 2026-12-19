export const DEFAULT_GESTURE_OPTIONS = Object.freeze({
  /** Radians of turn per normalised finger travel (while moving away from home). */
  rotateSensitivity: 6,
  /** Exponential zoom speed while a pose is held, per second. */
  zoomRate: 1.3,
  deadZoneX: 0.001,
  deadZoneY: 0.0006,
  /** 1 = raw pointer, smaller values make the finger cursor calmer. */
  cursorSmoothing: 0.93,
  /** A larger jump is a tracking re-acquisition, not a fast intentional move. */
  pointerJumpThreshold: 0.24,
  /** Half-width of the home dead zone where horizontal travel is ignored. */
  homeBand: 0.012,
  /** Finger travel back against a turn before it is recognized as a hand reset. */
  resetTravel: 0.02,
  /** Seconds of stillness after a reset before a new finger action may start. */
  resetRearm: 0.16,
  /** Seconds of stillness after which the movement axis releases. */
  gestureRest: 0.2,
  /** Hold a zoom pose still this long before it changes the size; movement wins. */
  poseDwell: 0.16,
  /**
   * A hand whose wrist -> middle-finger MCP line is this close to horizontal is
   * treated as "hand flat = pause". Ratios are |dy| / |dx|; bigger is more
   * upright. Hysteresis keeps the pause from flickering at the boundary.
   */
  horizontalTiltEnter: 0.4,
  horizontalTiltExit: 0.55,
  /** Finger ratios for the "one" and "two" zoom poses. */
  fingerOpen: 1.15,
  fingerFold: 0.95,
  /** OK sign: thumb tip close to index tip, the other three fingers extended. */
  okPinchEnter: 0.22,
  okIndexMax: 1.2,
  okOtherFingerEnter: 1.15,
  /** How long the OK sign must be held before it opens the marked memory. */
  okHold: 0.18,
  /** One-finger wave: horizontal swing threshold, reversals and time window. */
  waveAmplitude: 0.035,
  waveReversals: 1,
  waveWindow: 1.4,
  /**
   * Active-movement intent: net pointer displacement over a short window must
   * exceed the threshold before navigation (or zoom preemption) opens. Small
   * back-and-forth hand jitter averages out; finger bends move more slowly than
   * a lateral swipe, so their threshold is lower.
   */
  motionWindow: 0.18,
  motionTravelX: 0.022,
  motionTravelY: 0.01,
});

const FINGER_PAIRS = [
  [6, 8], // index: PIP -> tip
  [10, 12], // middle
  [14, 16], // ring
  [18, 20], // pinky
];

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function validPoint(point) {
  return point && Number.isFinite(point.x) && Number.isFinite(point.y);
}

function idleResult(hadHand) {
  return {
    hasHand: false,
    mode: 'idle',
    rotate: 0,
    pan: 0,
    zoom: 1,
    openness: 0,
    pointerActive: false,
    resetting: false,
    paused: false,
    oneFinger: false,
    twoFinger: false,
    ok: false,
    okTriggered: false,
    okHeld: 0,
    waveTriggered: false,
    hadHand,
  };
}

/**
 * Average ratio between wrist-to-fingertip and wrist-to-PIP distance. Roughly
 * 1.5 for a spread hand, 1.25 for a relaxed open hand, ~0.8 for a fist.
 */
export function measureOpenness(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) return null;
  const wrist = landmarks[0];
  if (!validPoint(wrist)) return null;
  let total = 0;
  let count = 0;
  for (const [pipIndex, tipIndex] of FINGER_PAIRS) {
    const pip = landmarks[pipIndex];
    const tip = landmarks[tipIndex];
    if (!validPoint(pip) || !validPoint(tip)) return null;
    const pipDistance = distance(wrist, pip);
    if (pipDistance < 1e-4) continue;
    total += distance(wrist, tip) / pipDistance;
    count += 1;
  }
  if (count === 0) return null;
  return total / count;
}

/** How far the index finger is extended (tip distance / PIP distance). */
export function measureIndexExtension(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) return null;
  const wrist = landmarks[0];
  const pip = landmarks[6];
  const tip = landmarks[8];
  if (!validPoint(wrist) || !validPoint(pip) || !validPoint(tip)) return null;
  const pipDistance = distance(wrist, pip);
  if (pipDistance < 1e-4) return null;
  return distance(wrist, tip) / pipDistance;
}

/** |dy| / |dx| of the palm's long axis: near 0 = sideways, large = upright. */
export function measureHandTilt(landmarks) {
  if (!Array.isArray(landmarks) || landmarks.length < 21) return null;
  const wrist = landmarks[0];
  const middleMcp = landmarks[9];
  if (!validPoint(wrist) || !validPoint(middleMcp)) return null;
  const dx = Math.abs(middleMcp.x - wrist.x);
  const dy = Math.abs(middleMcp.y - wrist.y);
  if (dx + dy < 1e-5) return null;
  return dy / Math.max(dx, 1e-5);
}

/**
 * Pure gesture interpreter for MediaPipe's 21 hand landmarks.
 *
 *  - Move two raised fingers (V) left / right -> turn the tree by the travel distance
 *  - Bend the four fingers up / down relative to the wrist -> pan
 *  - Hold one finger still               -> zoom in
 *  - Hold a closed fist still            -> zoom out
 *  - Hold an OK sign                     -> open the marked memory
 *  - Wave two raised fingers left / right -> exit the viewer (consumed by main.js)
 *
 * The mapper reports horizontal travel for pointing, two-finger and open-palm
 * poses; the app uses it for two-finger turning on the tree (and horizontal
 * panning in the viewer). With one or two raised fingers, horizontal travel
 * follows their fingertips; otherwise it follows the palm centre. Vertical
 * travel follows the average of the four fingertips relative to the wrist, so
 * moving the whole hand (or lifting the arm) does not pan; only bending the
 * fingers does. A rolling net-displacement window filters out small hand
 * adjustments before they can start an operation; zoom uses a separate
 * stillness timer so landmark jitter cannot interrupt a held one-finger or
 * fist pose. Deliberate movement always wins over zoom.
 *
 * Horizontal rotation is measured from the finger's home position. Moving away
 * turns the tree; moving back is treated as a hand reset and never turns it
 * back, even if the finger crosses home. After the hand rests for `resetRearm`,
 * the next stroke starts fresh. Each gesture locks to one axis: sideways
 * movement ignores vertical drift, and finger bending ignores sideways drift,
 * until the hand rests. Holding the hand sideways pauses all control.
 */
export class HandGestureMapper {
  constructor(options = {}) {
    this.options = { ...DEFAULT_GESTURE_OPTIONS, ...options };
    this.reset();
  }

  reset() {
    this.tracking = false;
    this.cursorX = 0;
    this.cursorY = 0;
    this.lastX = 0;
    this.lastY = 0;
    this.okHoldSeconds = 0;
    this.okLatched = false;
    this.pointerAxis = null;
    this.swipeHomeX = null;
    this.swipeDirection = 0;
    this.swipeExtreme = 0;
    this.lastSwipeOffset = 0;
    this.rotateReturning = false;
    this.handHorizontal = false;
    this.stillSeconds = 0;
    this.waveDirection = 0;
    this.waveExtreme = null;
    this.waveReversals = 0;
    this.waveElapsed = 0;
    this.waveLatched = false;
    this.waveTriggered = false;
    this.motionClock = 0;
    this.motionHistory = [];
    this.intentX = false;
    this.intentY = false;
    this.zoomStillSeconds = 0;
    this.zoomPoseType = 0;
    this.sourceType = 0;
  }

  update(landmarks, deltaSeconds = 1 / 30) {
    if (!Array.isArray(landmarks) || landmarks.length < 21) {
      const hadHand = this.tracking;
      this.reset();
      return idleResult(hadHand);
    }

    const rawOpenness = measureOpenness(landmarks);
    const rawIndexExtension = measureIndexExtension(landmarks);
    if (rawOpenness === null || rawIndexExtension === null) {
      const hadHand = this.tracking;
      this.reset();
      return idleResult(hadHand);
    }

    const dt = Math.max(1 / 240, Math.min(0.12, deltaSeconds));
    this.motionClock += dt;

    // Finger-extension ratios for the other three fingers.
    const wrist = landmarks[0];
    const palmSize = distance(wrist, landmarks[9]);
    const pinch = palmSize > 1e-4 ? distance(landmarks[4], landmarks[8]) / palmSize : Infinity;
    const otherRatios = [[10, 12], [14, 16], [18, 20]].map(([pip, tip]) =>
      distance(wrist, landmarks[pip]) > 1e-4
        ? distance(wrist, landmarks[tip]) / distance(wrist, landmarks[pip])
        : 0);
    const extendedOthers = otherRatios.filter((ratio) => ratio > this.options.okOtherFingerEnter).length;
    const okNow = pinch < this.options.okPinchEnter
      && rawIndexExtension < this.options.okIndexMax
      && extendedOthers >= 2;
    this.okHoldSeconds = okNow ? this.okHoldSeconds + dt : 0;
    if (!okNow) this.okLatched = false;
    const okTriggered = okNow
      && this.okHoldSeconds >= this.options.okHold
      && !this.okLatched;
    if (okTriggered) this.okLatched = true;

    // One / two finger zoom poses. The gaps between open and folded ratios give
    // a natural dead band so a hand between poses does not flicker.
    const indexOpen = rawIndexExtension > this.options.fingerOpen;
    const middleOpen = otherRatios[0] > this.options.fingerOpen;
    const middleFolded = otherRatios[0] < this.options.fingerFold;
    const ringFolded = otherRatios[1] < this.options.fingerFold;
    const pinkyFolded = otherRatios[2] < this.options.fingerFold;
    const oneFinger = indexOpen && middleFolded && ringFolded && pinkyFolded;
    const twoFinger = indexOpen && middleOpen && ringFolded && pinkyFolded;
    const fist = rawIndexExtension < this.options.fingerFold
      && middleFolded && ringFolded && pinkyFolded;
    // One pointing finger zooms in, a closed fist zooms out. Two fingers are
    // reserved for turning the tree / waving out, so pausing after a turn can
    // never be mistaken for zoom-out.
    const zoomPoseType = oneFinger ? 1 : (fist ? 2 : 0);
    const sourceType = oneFinger ? 1 : (twoFinger ? 2 : 0);

    // "Hand flat" = the palm's long axis is close to horizontal. Hysteresis
    // keeps the pause stable while the hand hovers around the boundary.
    const handTilt = measureHandTilt(landmarks);
    if (handTilt !== null) {
      this.handHorizontal = this.handHorizontal
        ? handTilt < this.options.horizontalTiltExit
        : handTilt < this.options.horizontalTiltEnter;
    }

    // With one or two raised fingers, X follows the raised fingertips (the easy
    // "point and slide" turn; two fingers are the natural turn pose too). With
    // an open or closed hand X follows the palm centre (wrist + four knuckles),
    // so finger bending cannot be mistaken for turning. Y always follows the
    // four fingertips relative to the wrist, so moving the whole hand does not
    // pan; only bending the fingers does.
    const indexTip = landmarks[8];
    const indexTargetX = 1 - indexTip.x;
    const twoFingerTargetX = 1 - (indexTip.x + landmarks[12].x) / 2;
    const palmPoints = [wrist, landmarks[5], landmarks[9], landmarks[13], landmarks[17]];
    const palmX = palmPoints.reduce((sum, point) => sum + point.x, 0) / palmPoints.length;
    const targetX = oneFinger ? indexTargetX : (twoFinger ? twoFingerTargetX : 1 - palmX);
    const targetY = (
      landmarks[8].y
      + landmarks[12].y
      + landmarks[16].y
      + landmarks[20].y
    ) / 4 - wrist.y;

    // Two-finger wave: used by the viewer to exit. It watches the midpoint of
    // the index and middle fingertips, independent of the rotation ratchet.
    const waveTriggered = this._updateWave(twoFingerTargetX, twoFinger && !okNow, dt);

    if (!this.tracking) {
      this.tracking = true;
      this.cursorX = targetX;
      this.cursorY = targetY;
      this.lastX = targetX;
      this.lastY = targetY;
      this.motionHistory = [{ t: this.motionClock, x: targetX, y: targetY }];
      this.zoomPoseType = zoomPoseType;
      this.sourceType = sourceType;
      return this._result({
        mode: okNow ? 'ok' : 'idle',
        openness: rawOpenness,
        okNow,
        okTriggered,
        oneFinger,
        twoFinger,
        waveTriggered,
      });
    }

    // Different poses read X from different points. Re-anchor when the
    // horizontal source changes so switching finger count never fires a
    // phantom turn or pan. Changes between open hand and fist keep the palm
    // source, so vertical bending continues without interruption.
    if (sourceType !== this.sourceType) {
      this.cursorX = targetX;
      this.cursorY = targetY;
      this.lastX = targetX;
      this.lastY = targetY;
      this.pointerAxis = null;
      this._clearRotationSegment();
      this.motionHistory = [{ t: this.motionClock, x: targetX, y: targetY }];
    }

    const w = this.options.cursorSmoothing;
    this.cursorX += (targetX - this.cursorX) * w;
    this.cursorY += (targetY - this.cursorY) * w;

    const dx = this.cursorX - this.lastX;
    const dy = this.cursorY - this.lastY;
    const horizontal = Math.abs(dx) > this.options.deadZoneX;
    const vertical = Math.abs(dy) > this.options.deadZoneY;
    const moving = horizontal || vertical;
    const jumped = Math.abs(dx) > this.options.pointerJumpThreshold
      || Math.abs(dy) > this.options.pointerJumpThreshold;

    // Distinguish an active gesture from a small hand adjustment. Net travel
    // over a short window ignores oscillating landmark jitter; a deliberate
    // swipe or finger bend moves far enough to open navigation.
    this.motionHistory.push({ t: this.motionClock, x: this.cursorX, y: this.cursorY });
    const motionCutoff = this.motionClock - this.options.motionWindow;
    while (this.motionHistory.length > 1 && this.motionHistory[0].t < motionCutoff) {
      this.motionHistory.shift();
    }
    const motionAnchor = this.motionHistory[0];
    this.intentX = Math.abs(this.cursorX - motionAnchor.x) >= this.options.motionTravelX;
    this.intentY = Math.abs(this.cursorY - motionAnchor.y) >= this.options.motionTravelY;

    let mode = 'idle';
    let rotate = 0;
    let pan = 0;
    let zoom = 1;
    const deliberateMotion = this.intentX || this.intentY;

    if (this.handHorizontal || okNow) {
      // A flat hand is a deliberate stop pose; the OK edge action takes over.
      this._resetMotion();
      this.stillSeconds = 0;
      this.motionHistory = [];
    } else if (jumped) {
      this._resetMotion();
      this.stillSeconds = 0;
      this.motionHistory = [];
    } else if (moving) {
      // Movement always wins over zoom, including while fingers are changing
      // shape. This lets bending the four fingers down pan the picture down.
      this.stillSeconds = 0;

      // Lock one axis per gesture. Choose it only once that axis has real
      // intent, and compare travel against each axis's own activation
      // threshold. A single noisy frame can no longer lock horizontal and
      // hide a deliberate four-finger vertical bend.
      if (this.pointerAxis === null) {
        const xActive = this.intentX && horizontal;
        const yActive = this.intentY && vertical;
        if (xActive || yActive) {
          const xTravel = Math.abs(this.cursorX - motionAnchor.x);
          const yTravel = Math.abs(this.cursorY - motionAnchor.y);
          if (xActive && !yActive) this.pointerAxis = 'x';
          else if (yActive && !xActive) this.pointerAxis = 'y';
          else {
            this.pointerAxis = xTravel / this.options.motionTravelX
              >= yTravel / this.options.motionTravelY ? 'x' : 'y';
          }
          if (this.pointerAxis === 'y') this._clearRotationSegment();
        }
      }

      if (this.pointerAxis === 'x') {
        if (horizontal) {
          mode = 'rotate';
          rotate = this._rotateFromHorizontal();
        }
      } else if (this.pointerAxis === 'y' && vertical) {
        pan = dy - Math.sign(dy) * this.options.deadZoneY;
        mode = 'pan';
      }

      const intentActive = this.pointerAxis === 'x'
        ? this.intentX
        : (this.pointerAxis === 'y' && this.intentY);
      if (!intentActive) {
        mode = 'idle';
        rotate = 0;
        pan = 0;
      }
    } else {
      // Still hand. A reset needs a short pause before the next stroke.
      this.stillSeconds += dt;
      if (this.rotateReturning && this.stillSeconds >= this.options.resetRearm) {
        this._clearRotationSegment();
        this.pointerAxis = null;
      }
      if (this.stillSeconds >= this.options.gestureRest) {
        this.pointerAxis = null;
      }
    }

    // Zoom stillness is tracked separately from navigation movement: small
    // landmark jitter must not keep interrupting a held one/two-finger pose,
    // while a deliberate swipe or finger bend still wins and resets it.
    if (zoomPoseType === 0
      || zoomPoseType !== this.zoomPoseType
      || this.handHorizontal
      || okNow
      || jumped
      || deliberateMotion) {
      this.zoomStillSeconds = 0;
    } else {
      this.zoomStillSeconds += dt;
      if (this.zoomStillSeconds >= this.options.poseDwell) {
        if (zoomPoseType === 1) {
          zoom = Math.exp(this.options.zoomRate * dt);
          mode = 'zoom-in';
        } else {
          zoom = Math.exp(-this.options.zoomRate * dt);
          mode = 'zoom-out';
        }
      }
    }
    this.zoomPoseType = zoomPoseType;
    this.sourceType = sourceType;

    this.lastX = this.cursorX;
    this.lastY = this.cursorY;

    if (okNow) {
      mode = 'ok';
      rotate = 0;
      pan = 0;
      zoom = 1;
      this._resetMotion();
      this.stillSeconds = 0;
      this.zoomStillSeconds = 0;
    }

    return this._result({
      mode,
      rotate,
      pan,
      zoom,
      openness: rawOpenness,
      okNow,
      okTriggered,
      oneFinger,
      twoFinger,
      waveTriggered,
    });
  }

  /**
   * Detect a deliberate left/right wave with exactly two raised fingers. A new
   * direction is only counted after the fingertip has travelled `waveAmplitude`
   * back from its last peak; the whole swing must finish inside `waveWindow`.
   * The trigger is edge-like, so holding the wave does not keep firing.
   */
  _updateWave(x, active, dt) {
    if (!active) {
      this.waveDirection = 0;
      this.waveExtreme = null;
      this.waveReversals = 0;
      this.waveElapsed = 0;
      this.waveLatched = false;
      this.waveTriggered = false;
      return false;
    }

    if (this.waveDirection !== 0) {
      this.waveElapsed += dt;
      if (this.waveElapsed > this.options.waveWindow) {
        this.waveDirection = 0;
        this.waveExtreme = x;
        this.waveReversals = 0;
        this.waveElapsed = 0;
      }
    }

    if (this.waveExtreme === null) this.waveExtreme = x;

    if (this.waveDirection === 0) {
      this.waveElapsed = 0;
      if (x - this.waveExtreme >= this.options.waveAmplitude) {
        this.waveDirection = 1;
        this.waveExtreme = x;
      } else if (this.waveExtreme - x >= this.options.waveAmplitude) {
        this.waveDirection = -1;
        this.waveExtreme = x;
      }
    } else if (this.waveDirection === 1) {
      if (x > this.waveExtreme) {
        this.waveExtreme = x;
      } else if (this.waveExtreme - x >= this.options.waveAmplitude) {
        this.waveDirection = -1;
        this.waveExtreme = x;
        this.waveReversals += 1;
      }
    } else if (x < this.waveExtreme) {
      this.waveExtreme = x;
    } else if (x - this.waveExtreme >= this.options.waveAmplitude) {
      this.waveDirection = 1;
      this.waveExtreme = x;
      this.waveReversals += 1;
    }

    const triggered = this.waveReversals >= this.options.waveReversals && !this.waveLatched;
    if (triggered) this.waveLatched = true;
    this.waveTriggered = triggered;
    return triggered;
  }

  /**
   * One horizontal stroke turns the tree by the distance the finger moves away
   * from where that stroke began. Retracing is a hand reset: it never turns the
   * tree back, even across the starting point. The stroke stays latched until
   * the finger pauses (see resetRearm).
   */
  _rotateFromHorizontal() {
    if (this.rotateReturning) {
      this.lastSwipeOffset = this.swipeHomeX === null ? 0 : this.cursorX - this.swipeHomeX;
      return 0;
    }

    if (this.swipeHomeX === null) {
      this.swipeHomeX = this.lastX;
      this.swipeDirection = 0;
      this.swipeExtreme = 0;
      this.lastSwipeOffset = 0;
    }

    const offset = this.cursorX - this.swipeHomeX;
    let rotate = 0;

    if (this.swipeDirection === 0) {
      if (Math.abs(offset) > this.options.homeBand) {
        this.swipeDirection = Math.sign(offset);
        this.swipeExtreme = Math.abs(offset);
        rotate = offset * this.options.rotateSensitivity;
      }
    } else {
      const signed = offset * this.swipeDirection;
      if (signed > this.swipeExtreme) {
        rotate = (signed - this.swipeExtreme) * this.options.rotateSensitivity * this.swipeDirection;
        this.swipeExtreme = signed;
      } else {
        const retrace = this.swipeExtreme - signed;
        if (retrace >= this.options.resetTravel
          || Math.abs(offset) <= this.options.homeBand) {
          this.rotateReturning = true;
        }
      }
    }

    this.lastSwipeOffset = offset;
    return rotate;
  }

  _clearRotationSegment() {
    this.swipeHomeX = null;
    this.swipeDirection = 0;
    this.swipeExtreme = 0;
    this.lastSwipeOffset = 0;
    this.rotateReturning = false;
  }

  _resetMotion() {
    this.pointerAxis = null;
    this._clearRotationSegment();
  }

  _result({
    mode,
    rotate = 0,
    pan = 0,
    zoom = 1,
    openness,
    okNow,
    okTriggered,
    oneFinger,
    twoFinger,
    waveTriggered = false,
  }) {
    return {
      hasHand: true,
      mode,
      rotate,
      pan,
      zoom,
      openness,
      pointerActive: true,
      resetting: this.rotateReturning,
      paused: this.handHorizontal && mode === 'idle',
      oneFinger: Boolean(oneFinger),
      twoFinger: Boolean(twoFinger),
      ok: okNow,
      okTriggered,
      okHeld: this.okHoldSeconds,
      waveTriggered: Boolean(waveTriggered),
      hadHand: false,
    };
  }
}
