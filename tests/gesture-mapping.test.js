import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HandGestureMapper,
  measureHandTilt,
  measureOpenness,
} from '../src/gesture-mapping.js';

const OPTIONS = {
  cursorSmoothing: 1,
  poseDwell: 0,
};
const DT = 1 / 30;
const TURN_PER_FINGER = 6;
const ZOOM_RATE = 1.3;

/**
 * Build a 21-point hand in raw video coordinates.
 * Each finger's tip/PIP distances from the wrist are set directly, giving an
 * exact extension ratio per finger. indexDx / indexDy move only the index tip;
 * otherDy moves the three other fingertips together.
 */
function makeHand({
  x = 0.5,
  y = 0.5,
  ratios = [1.6, 1.6, 1.6, 1.6],
  indexDx = 0,
  middleDx = 0,
  indexDy = 0,
  otherDy = 0,
  pinch = false,
} = {}) {
  const wristY = y + 0.22;
  const landmarks = Array.from({ length: 21 }, () => ({ x, y: wristY - 0.2 }));
  landmarks[0] = { x, y: wristY };
  landmarks[5] = { x, y: y + 0.08 };
  landmarks[9] = { x, y: y + 0.08 };
  landmarks[13] = { x, y: y + 0.08 };
  landmarks[17] = { x, y: y + 0.08 };
  const pairs = [[6, 8], [10, 12], [14, 16], [18, 20]];
  pairs.forEach(([pip, tip], index) => {
    landmarks[pip] = { x, y: wristY - 0.2 };
    landmarks[tip] = { x, y: wristY - 0.2 * ratios[index] };
  });
  landmarks[8].x += indexDx;
  landmarks[12].x += middleDx;
  landmarks[8].y += indexDy;
  landmarks[12].y += otherDy;
  landmarks[16].y += otherDy;
  landmarks[20].y += otherDy;
  if (pinch) {
    landmarks[4] = { x: landmarks[8].x + 0.012, y: landmarks[8].y - 0.008 };
  }
  return landmarks;
}

const OPEN = [1.6, 1.6, 1.6, 1.6];
const CLOSED = [0.4, 0.4, 0.4, 0.4];
const NEUTRAL = [1.0, 1.0, 1.0, 1.0];
const ONE = [1.6, 0.4, 0.4, 0.4];
const TWO = [1.6, 1.6, 0.4, 0.4];
const OK = [0.96, 1.4, 1.4, 1.4];

function rotateHand(landmarks, angle) {
  const wrist = landmarks[0];
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return landmarks.map((point) => {
    const dx = point.x - wrist.x;
    const dy = point.y - wrist.y;
    return {
      x: wrist.x + dx * cos - dy * sin,
      y: wrist.y + dx * sin + dy * cos,
    };
  });
}

function closeTo(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} should be ${expected}`);
}

function rest(mapper, handFactory, frames = 8) {
  for (let i = 0; i < frames; i += 1) mapper.update(handFactory(), DT);
}

test('openness measures the wrist-to-tip / wrist-to-PIP ratio', () => {
  assert.ok(Math.abs(measureOpenness(makeHand({ ratios: OPEN })) - 1.6) < 1e-9);
  assert.ok(Math.abs(measureOpenness(makeHand({ ratios: CLOSED })) - 0.4) < 1e-9);
  assert.equal(measureOpenness(null), null);
  assert.equal(measureOpenness([]), null);
});

test('no hand returns idle and records that a hand was just lost', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  const first = mapper.update(null, DT);
  assert.equal(first.hasHand, false);
  assert.equal(first.mode, 'idle');
  assert.equal(first.hadHand, false);

  mapper.update(makeHand({ ratios: OPEN }), DT);
  const lost = mapper.update(null, DT);
  assert.equal(lost.hasHand, false);
  assert.equal(lost.hadHand, true);
  assert.equal(mapper.update(null, DT).hadHand, false);
});

test('first frame anchors the hand without zoom, pan or turn', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  const result = mapper.update(makeHand({ ratios: OPEN }), DT);
  assert.equal(result.hasHand, true);
  assert.equal(result.mode, 'idle');
  assert.equal(result.rotate, 0);
  assert.equal(result.pan, 0);
  assert.equal(result.zoom, 1);
  assert.equal(result.oneFinger, false);
  assert.equal(result.twoFinger, false);
});

test('holding one finger still zooms in', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ ratios: ONE }), DT);
  const result = mapper.update(makeHand({ ratios: ONE }), DT);
  assert.equal(result.mode, 'zoom-in');
  assert.equal(result.oneFinger, true);
  assert.ok(Math.abs(result.zoom - Math.exp(ZOOM_RATE * DT)) < 1e-12);
  assert.equal(result.rotate, 0);
});

test('holding a closed fist still zooms out', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ ratios: CLOSED }), DT);
  const result = mapper.update(makeHand({ ratios: CLOSED }), DT);
  assert.equal(result.mode, 'zoom-out');
  assert.equal(result.twoFinger, false);
  assert.ok(Math.abs(result.zoom - Math.exp(-ZOOM_RATE * DT)) < 1e-12);
});

test('holding two raised fingers still does not zoom out', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ ratios: TWO }), DT);
  const result = mapper.update(makeHand({ ratios: TWO }), DT);
  assert.equal(result.mode, 'idle');
  assert.equal(result.twoFinger, true);
  assert.equal(result.zoom, 1);
});

test('a frame rate change changes zoom speed proportionally', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ ratios: ONE }), DT);
  const fastFrame = mapper.update(makeHand({ ratios: ONE }), 0.05);
  assert.ok(Math.abs(fastFrame.zoom - Math.exp(ZOOM_RATE * 0.05)) < 1e-12);
});

test('wide open and neutral hands keep the current size', () => {
  for (const ratios of [OPEN, NEUTRAL]) {
    const mapper = new HandGestureMapper(OPTIONS);
    mapper.update(makeHand({ ratios }), DT);
    const result = mapper.update(makeHand({ ratios }), DT);
    assert.equal(result.mode, 'idle', `ratios ${ratios.join(',')} must not zoom`);
    assert.equal(result.zoom, 1);
    assert.equal(result.rotate, 0);
  }
});

test('one and two finger poses are distinct from open, closed, neutral and OK', () => {
  const cases = [
    [ONE, true, false],
    [TWO, false, true],
    [OPEN, false, false],
    [CLOSED, false, false],
    [NEUTRAL, false, false],
    [OK, false, false],
  ];
  for (const [ratios, one, two] of cases) {
    const mapper = new HandGestureMapper(OPTIONS);
    const result = mapper.update(makeHand({ ratios }), DT);
    assert.equal(result.oneFinger, one, `oneFinger for ${ratios.join(',')}`);
    assert.equal(result.twoFinger, two, `twoFinger for ${ratios.join(',')}`);
  }
});

test('finger travel turns the tree proportionally; the return is a reset, not a reverse turn', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);

  const first = mapper.update(makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), DT);
  assert.equal(first.mode, 'rotate');
  closeTo(first.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(first.pan, 0);
  assert.equal(first.zoom, 1);
  assert.equal(first.resetting, false);

  const further = mapper.update(makeHand({ x: 0.38, y: 0.5, ratios: OPEN }), DT);
  closeTo(further.rotate, 0.04 * TURN_PER_FINGER);
  assert.equal(further.zoom, 1);

  const comingBack = mapper.update(makeHand({ x: 0.46, y: 0.5, ratios: OPEN }), DT);
  assert.equal(comingBack.rotate, 0, 'moving back toward home must not turn backwards');
  assert.equal(comingBack.resetting, true);
  assert.equal(comingBack.zoom, 1);

  const otherWay = mapper.update(makeHand({ x: 0.58, y: 0.5, ratios: OPEN }), DT);
  assert.equal(otherWay.rotate, 0);
  assert.equal(otherWay.resetting, true);

  rest(mapper, () => makeHand({ x: 0.58, y: 0.5, ratios: OPEN }), 8);
  const nextStroke = mapper.update(makeHand({ x: 0.62, y: 0.5, ratios: OPEN }), DT);
  assert.equal(nextStroke.mode, 'rotate');
  closeTo(nextStroke.rotate, -0.04 * TURN_PER_FINGER);
  assert.equal(nextStroke.resetting, false);
});

test('resting away from home does not make the returning finger undo the turn', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const turned = mapper.update(makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), DT);
  closeTo(turned.rotate, 0.08 * TURN_PER_FINGER);

  rest(mapper, () => makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), 8);
  const returning = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  assert.equal(returning.rotate, 0);
  assert.equal(returning.mode, 'rotate');
});

test('moving the whole hand up or down is an adjustment, not a pan', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const down = mapper.update(makeHand({ x: 0.5, y: 0.7, ratios: OPEN }), DT);
  assert.equal(down.mode, 'idle');
  assert.equal(down.pan, 0);
  assert.equal(down.rotate, 0);
  assert.equal(down.zoom, 1);

  const up = mapper.update(makeHand({ x: 0.5, y: 0.3, ratios: OPEN }), DT);
  assert.equal(up.mode, 'idle');
  assert.equal(up.pan, 0);
  assert.equal(up.rotate, 0);
  assert.equal(up.zoom, 1);
});

test('a horizontal gesture locks out vertical movement until the hand rests', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const turned = mapper.update(makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), DT);
  assert.ok(turned.rotate > 0);

  const downward = mapper.update(
    makeHand({ x: 0.42, y: 0.5, ratios: OPEN, indexDy: 0.05, otherDy: 0.05 }),
    DT,
  );
  assert.equal(downward.mode, 'idle', 'vertical drift must not leak into a horizontal gesture');
  assert.equal(downward.pan, 0);
  assert.equal(downward.rotate, 0);
  assert.equal(downward.zoom, 1);

  // Rest with the hand in this shape to release the locked axis, then bend
  // further: now vertical movement is recognized.
  rest(mapper, () => makeHand({
    x: 0.42, y: 0.5, ratios: OPEN, indexDy: 0.05, otherDy: 0.05,
  }), 8);
  const bentMore = mapper.update(
    makeHand({ x: 0.42, y: 0.5, ratios: OPEN, indexDy: 0.1, otherDy: 0.1 }),
    DT,
  );
  assert.equal(bentMore.mode, 'pan');
  assert.ok(bentMore.pan > 0);
});

test('vertical travel follows all four fingertips, not just the index', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const result = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, otherDy: 0.04 }),
    DT,
  );
  // Three of the four fingertip Y positions moved by 0.04; index stayed.
  assert.equal(result.mode, 'pan');
  assert.ok(Math.abs(result.pan - (0.03 - 0.0006)) < 1e-9);
});

test('sideways drift from a curling index finger does not hijack vertical bending', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const result = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDx: 0.04, indexDy: 0.03, otherDy: 0.03 }),
    DT,
  );
  assert.equal(result.mode, 'pan');
  assert.ok(result.pan > 0);
  assert.equal(result.rotate, 0);
});

test('a partial finger return latches the reset until the hand pauses', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const turned = mapper.update(makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), DT);
  assert.ok(turned.rotate > 0);

  const slightReturn = mapper.update(makeHand({ x: 0.45, y: 0.5, ratios: OPEN }), DT);
  assert.equal(slightReturn.rotate, 0);
  assert.equal(slightReturn.resetting, true);

  const outwardAgain = mapper.update(makeHand({ x: 0.40, y: 0.5, ratios: OPEN }), DT);
  assert.equal(outwardAgain.rotate, 0);
  assert.equal(outwardAgain.resetting, true);
});

test('waving two fingers triggers once after a direction reversal and rearms after lowering them', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  const out = mapper.update(makeHand({ x: 0.58, y: 0.5, ratios: TWO }), DT);
  assert.equal(out.waveTriggered, false);
  const back = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  assert.equal(back.waveTriggered, true);
  const held = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  assert.equal(held.waveTriggered, false);

  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  mapper.update(makeHand({ x: 0.58, y: 0.5, ratios: TWO }), DT);
  const again = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  assert.equal(again.waveTriggered, true);
});

test('only two fingers can wave; one finger and open hands do not exit', () => {
  for (const ratios of [OPEN, ONE, NEUTRAL, CLOSED]) {
    const mapper = new HandGestureMapper(OPTIONS);
    mapper.update(makeHand({ x: 0.5, y: 0.5, ratios }), DT);
    mapper.update(makeHand({ x: 0.58, y: 0.5, ratios }), DT);
    const back = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios }), DT);
    assert.equal(back.waveTriggered, false, `ratios ${ratios.join(',')} must not wave`);
  }
});

test('a one-way move or a tiny wiggle does not trigger the wave exit', () => {
  const moving = new HandGestureMapper(OPTIONS);
  moving.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  const oneWay = moving.update(makeHand({ x: 0.58, y: 0.5, ratios: TWO }), DT);
  assert.equal(oneWay.waveTriggered, false);

  const tiny = new HandGestureMapper(OPTIONS);
  tiny.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  tiny.update(makeHand({ x: 0.52, y: 0.5, ratios: TWO }), DT);
  const result = tiny.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  assert.equal(result.waveTriggered, false);
});

test('palm travel turns the tree; curling the index finger alone does not', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const fingerOnly = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDx: 0.08 }), DT);
  assert.notEqual(fingerOnly.mode, 'rotate');
  assert.equal(fingerOnly.rotate, 0);

  const moved = new HandGestureMapper(OPTIONS);
  moved.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const palm = moved.update(makeHand({ x: 0.42, y: 0.5, ratios: OPEN }), DT);
  assert.equal(palm.mode, 'rotate');
  closeTo(palm.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(palm.zoom, 1);
});

test('a pointing hand can also steer with its fingertip without moving the palm', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: ONE }), DT);
  const turned = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: ONE, indexDx: -0.08 }), DT);
  assert.equal(turned.mode, 'rotate');
  closeTo(turned.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(turned.zoom, 1);
});

test('two raised fingers turn the tree by their sideways travel while the palm stays still', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: TWO }), DT);
  const turned = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: TWO, indexDx: -0.08, middleDx: -0.08 }),
    DT,
  );
  assert.equal(turned.mode, 'rotate');
  closeTo(turned.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(turned.pan, 0);
  assert.equal(turned.zoom, 1);
});

test('changing between open hand and pointing re-anchors instead of firing a phantom turn', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const switched = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: ONE, indexDx: -0.08 }),
    DT,
  );
  assert.equal(switched.mode, 'idle');
  assert.equal(switched.rotate, 0);
  assert.equal(mapper.pointerAxis, null);
});

test('bending all four fingertips up or down pans by their average travel', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const result = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: 0.05, otherDy: 0.05 }),
    DT,
  );
  assert.equal(result.mode, 'pan');
  assert.ok(result.pan > 0);
  assert.ok(Math.abs(result.pan - (0.05 - 0.0006)) < 1e-9);
  assert.equal(result.rotate, 0);
});

test('small tracked-hand jitter does not prevent a held one-finger or fist zoom', () => {
  const mapper = new HandGestureMapper({ cursorSmoothing: 0.93 });
  const frame = 1 / 30;
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: ONE }), frame);
  let zoomInFrames = 0;
  for (let i = 1; i <= 60; i += 1) {
    const result = mapper.update(
      makeHand({
        x: 0.5 + Math.sin(i * 1.7) * 0.003,
        y: 0.5 + Math.cos(i * 1.3) * 0.003,
        ratios: ONE,
      }),
      frame,
    );
    if (result.mode === 'zoom-in') zoomInFrames += 1;
  }
  assert.ok(zoomInFrames > 30, `jitter should not block zoom, got ${zoomInFrames} frames`);

  const out = new HandGestureMapper({ cursorSmoothing: 0.93 });
  out.update(makeHand({ x: 0.5, y: 0.5, ratios: CLOSED }), frame);
  let zoomOutFrames = 0;
  for (let i = 1; i <= 60; i += 1) {
    const result = out.update(
      makeHand({
        x: 0.5 + Math.cos(i * 1.4) * 0.003,
        y: 0.5 + Math.sin(i * 1.1) * 0.003,
        ratios: CLOSED,
      }),
      frame,
    );
    if (result.mode === 'zoom-out') zoomOutFrames += 1;
  }
  assert.ok(zoomOutFrames > 30, `jitter should not block zoom-out, got ${zoomOutFrames} frames`);
});

test('a pointing hand turns with its palm and zooms in when held still', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  const pointing = () => makeHand({ x: 0.5, y: 0.5, ratios: ONE });
  mapper.update(pointing(), DT);
  const still = mapper.update(pointing(), DT);
  assert.equal(still.oneFinger, true);
  assert.equal(still.mode, 'zoom-in');
  assert.ok(still.zoom > 1);

  const moved = mapper.update(makeHand({ x: 0.42, y: 0.5, ratios: ONE }), DT);
  assert.equal(moved.mode, 'rotate');
  closeTo(moved.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(moved.zoom, 1);
});

test('a moving closed fist does not zoom; a still closed fist zooms out', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, ratios: CLOSED }), DT);
  const moving = mapper.update(makeHand({ x: 0.42, ratios: CLOSED }), DT);
  assert.equal(moving.mode, 'rotate');
  closeTo(moving.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(moving.zoom, 1, 'a travelling fist should not zoom');

  const rested = new HandGestureMapper(OPTIONS);
  rested.update(makeHand({ x: 0.5, ratios: CLOSED }), DT);
  const still = rested.update(makeHand({ x: 0.5, ratios: CLOSED }), DT);
  assert.equal(still.mode, 'zoom-out');
  assert.ok(still.zoom < 1);
});

test('bending the fingers down pans the picture instead of zooming, even when the palm is open', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  const result = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: 0.05, otherDy: 0.05 }),
    DT,
  );
  assert.equal(result.mode, 'pan');
  assert.ok(result.pan > 0);
  assert.ok(Math.abs(result.pan - (0.05 - 0.0006)) < 1e-9);
  assert.equal(result.rotate, 0);
  assert.equal(result.zoom, 1);
});

test('straightening the fingers upward pans in the opposite direction', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: 0.06, otherDy: 0.06 }),
    DT,
  );
  const result = mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  assert.equal(result.mode, 'pan');
  assert.ok(result.pan < 0);
  assert.equal(result.rotate, 0);
});

test('diagonal finger movement locks to its stronger axis until the hand rests', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);

  // Move the hand slightly sideways while bending all fingers down. The
  // vertical finger bend is stronger, so this frame pans.
  const panned = mapper.update(
    makeHand({ x: 0.52, y: 0.5, ratios: OPEN, indexDy: 0.04, otherDy: 0.04 }),
    DT,
  );
  assert.equal(panned.mode, 'pan');
  assert.ok(Math.abs(panned.pan - (0.04 - 0.0006)) < 1e-9);
  assert.equal(panned.rotate, 0);

  // Now move sideways clearly while keeping the same finger bend. The axis is
  // still locked to vertical, so this must not start turning.
  const locked = mapper.update(
    makeHand({ x: 0.38, y: 0.5, ratios: OPEN, indexDy: 0.04, otherDy: 0.04 }),
    DT,
  );
  assert.equal(locked.mode, 'idle');
  assert.equal(locked.rotate, 0);
  assert.equal(locked.pan, 0);

  // Rest to release the vertical lock, then the sideways motion turns.
  rest(mapper, () => makeHand({
    x: 0.38, y: 0.5, ratios: OPEN, indexDy: 0.04, otherDy: 0.04,
  }), 8);
  const turned = mapper.update(
    makeHand({ x: 0.3, y: 0.5, ratios: OPEN, indexDy: 0.04, otherDy: 0.04 }),
    DT,
  );
  assert.equal(turned.mode, 'rotate');
  closeTo(turned.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(turned.pan, 0);

  const rotated = new HandGestureMapper(OPTIONS);
  rotated.update(makeHand({ x: 0.5, y: 0.5 }), DT);
  const firstTurn = rotated.update(makeHand({ x: 0.42, y: 0.49 }), DT);
  assert.equal(firstTurn.mode, 'rotate');
  closeTo(firstTurn.rotate, 0.08 * TURN_PER_FINGER);
  assert.equal(firstTurn.pan, 0);
});

test('a natural-pace finger bend still pans after smoothing', () => {
  const mapper = new HandGestureMapper({ poseDwell: 0 });
  const frame = 1 / 60;
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), frame);
  let totalPan = 0;
  for (let i = 1; i <= 20; i += 1) {
    const bend = (0.05 * i) / 20;
    totalPan += mapper.update(
      makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: bend, otherDy: bend }),
      frame,
    ).pan;
  }
  assert.ok(totalPan > 0.01, `expected a natural finger bend to pan, got ${totalPan}`);
});

test('slow small horizontal drift is ignored; a deliberate swipe still turns', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  for (let i = 1; i <= 35; i += 1) {
    const frame = mapper.update(makeHand({ x: 0.5 + i * 0.004, y: 0.5, ratios: OPEN }), DT);
    assert.equal(frame.mode, 'idle', `slow frame ${i} should not navigate`);
    assert.equal(frame.rotate, 0);
    assert.equal(frame.pan, 0);
  }

  const fast = mapper.update(makeHand({ x: 0.68, y: 0.5, ratios: OPEN }), DT);
  assert.equal(fast.mode, 'rotate');
  assert.ok(fast.rotate < 0);
});

test('slow small finger adjustments are ignored; a deliberate bend still pans', () => {
  // OK is disabled here only so a deep finger bend cannot turn this into an OK
  // pose; the movement-intent assertion is the point of the test.
  const mapper = new HandGestureMapper({ ...OPTIONS, okPinchEnter: -1 });
  mapper.update(makeHand({ x: 0.5, y: 0.5, ratios: OPEN }), DT);
  for (let i = 1; i <= 30; i += 1) {
    const frame = mapper.update(
      makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: i * 0.0015, otherDy: i * 0.0015 }),
      DT,
    );
    assert.equal(frame.mode, 'idle', `slow finger frame ${i} should not pan`);
    assert.equal(frame.pan, 0);
  }

  const fast = mapper.update(
    makeHand({ x: 0.5, y: 0.5, ratios: OPEN, indexDy: 0.15, otherDy: 0.15 }),
    DT,
  );
  assert.equal(fast.mode, 'pan');
  assert.ok(fast.pan > 0);
});

test('tiny sideways jitter with a neutral hand does nothing', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, ratios: NEUTRAL }), DT);
  const result = mapper.update(makeHand({ x: 0.5005, ratios: NEUTRAL }), DT);
  assert.equal(result.rotate, 0);
  assert.equal(result.zoom, 1);
  assert.equal(result.mode, 'idle');
});

test('a large horizontal tracking jump re-acquires quietly instead of turning or zooming', () => {
  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(makeHand({ x: 0.5, ratios: OPEN }), DT);
  const jumped = mapper.update(makeHand({ x: 0.2, ratios: OPEN }), DT);
  assert.equal(jumped.rotate, 0);
  assert.equal(jumped.pan, 0);
  assert.equal(jumped.zoom, 1);
  assert.equal(jumped.mode, 'idle');

  const after = mapper.update(makeHand({ x: 0.2, ratios: OPEN }), DT);
  assert.equal(after.mode, 'idle');
  assert.equal(after.rotate, 0);
});

test('a zoom pose must dwell still before it zooms, and movement preempts it', () => {
  const dwellOptions = { ...OPTIONS, poseDwell: 0.15, gestureRest: 0.15 };
  const mapper = new HandGestureMapper(dwellOptions);
  mapper.update(makeHand({ x: 0.5, ratios: ONE }), DT);

  const moving = mapper.update(makeHand({ x: 0.42, ratios: ONE }), DT);
  assert.equal(moving.mode, 'rotate');
  assert.equal(moving.zoom, 1);

  const pause1 = mapper.update(makeHand({ x: 0.42, ratios: ONE }), 0.05);
  assert.equal(pause1.mode, 'idle');
  assert.equal(pause1.zoom, 1);
  const pause2 = mapper.update(makeHand({ x: 0.42, ratios: ONE }), 0.05);
  assert.equal(pause2.mode, 'idle');
  assert.equal(pause2.zoom, 1);
  // The active-movement window must roll past the swipe before the zoom
  // stillness timer can finish.
  let dwelled = false;
  for (let i = 0; i < 8; i += 1) {
    const frame = mapper.update(makeHand({ x: 0.42, ratios: ONE }), 0.05);
    if (frame.mode === 'zoom-in') {
      dwelled = true;
      break;
    }
  }
  assert.equal(dwelled, true);

  const movingAgain = mapper.update(makeHand({ x: 0.5, ratios: ONE }), DT);
  assert.equal(movingAgain.mode, 'rotate');
  assert.equal(movingAgain.zoom, 1);

  const two = new HandGestureMapper(dwellOptions);
  two.update(makeHand({ x: 0.5, ratios: TWO }), DT);
  const twoMoving = two.update(makeHand({ x: 0.42, ratios: TWO }), DT);
  assert.equal(twoMoving.mode, 'rotate');
  assert.equal(twoMoving.zoom, 1);
});

test('hand tilt is measured from wrist to middle knuckle, and a sideways hand pauses zoom and movement', () => {
  const upright = makeHand({ x: 0.5, y: 0.5, ratios: ONE });
  const flat = rotateHand(upright, Math.PI / 2);
  assert.ok(measureHandTilt(upright) > 1);
  assert.ok(measureHandTilt(flat) < 0.1);

  const mapper = new HandGestureMapper(OPTIONS);
  mapper.update(upright, DT);
  const flatStill = mapper.update(flat, DT);
  assert.equal(flatStill.mode, 'idle');
  assert.equal(flatStill.paused, true);
  assert.equal(flatStill.zoom, 1);

  const flatStillAgain = mapper.update(flat, DT);
  assert.equal(flatStillAgain.zoom, 1);
  assert.equal(flatStillAgain.mode, 'idle');
  assert.equal(flatStillAgain.paused, true);

  const flatMoved = mapper.update(rotateHand(makeHand({ x: 0.42, y: 0.5, ratios: ONE }), Math.PI / 2), DT);
  assert.equal(flatMoved.rotate, 0);
  assert.equal(flatMoved.pan, 0);
  assert.equal(flatMoved.zoom, 1);
  assert.equal(flatMoved.paused, true);
});

test('the OK sign still opens while the hand is sideways', () => {
  const mapper = new HandGestureMapper({ ...OPTIONS, okHold: 0.05 });
  const flatOk = rotateHand(makeHand({
    x: 0.5,
    y: 0.5,
    ratios: OK,
    pinch: true,
  }), Math.PI / 2);
  const first = mapper.update(flatOk, DT);
  assert.equal(first.ok, true);
  assert.equal(first.mode, 'ok');
  assert.equal(first.okTriggered, false);
  const second = mapper.update(flatOk, 0.06);
  assert.equal(second.ok, true);
  assert.equal(second.okTriggered, true);
  assert.equal(second.rotate, 0);
  assert.equal(second.pan, 0);
  assert.equal(second.zoom, 1);
});

test('an OK sign holds briefly, triggers exactly once, and suppresses zoom or movement', () => {
  const mapper = new HandGestureMapper({ ...OPTIONS, okHold: 0.06 });
  const okHand = (extra = {}) => makeHand({
    x: 0.5,
    y: 0.5,
    ratios: OK,
    pinch: true,
    ...extra,
  });

  const first = mapper.update(okHand(), DT);
  assert.equal(first.ok, true);
  assert.equal(first.mode, 'ok');
  assert.equal(first.okTriggered, false);
  assert.equal(first.zoom, 1);
  assert.equal(first.rotate, 0);

  const second = mapper.update(okHand({ indexDx: 0.04 }), DT);
  assert.equal(second.ok, true);
  assert.equal(second.mode, 'ok');
  assert.equal(second.okTriggered, true);
  assert.equal(second.zoom, 1);
  assert.equal(second.rotate, 0);
  assert.equal(second.pan, 0);

  const third = mapper.update(okHand(), DT);
  assert.equal(third.ok, true);
  assert.equal(third.okTriggered, false);

  const released = mapper.update(makeHand({ ratios: OPEN }), DT);
  assert.equal(released.ok, false);
  assert.equal(released.okTriggered, false);

  mapper.update(okHand(), DT);
  const again = mapper.update(okHand(), DT);
  assert.equal(again.okTriggered, true);
});

test('a fist or a pointing hand never triggers the OK action', () => {
  const mapper = new HandGestureMapper({ ...OPTIONS, okHold: 0.05 });
  for (let i = 0; i < 10; i += 1) {
    assert.equal(mapper.update(makeHand({ ratios: CLOSED }), DT).ok, false);
  }
  for (let i = 0; i < 10; i += 1) {
    const result = mapper.update(makeHand({ ratios: ONE }), DT);
    assert.equal(result.ok, false);
    assert.equal(result.okTriggered, false);
  }
});
