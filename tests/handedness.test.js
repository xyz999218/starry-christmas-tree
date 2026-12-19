import test from 'node:test';
import assert from 'node:assert/strict';
import { pickRightHand } from '../src/handedness.js';

const hand = (name) => [{ x: 0, y: 0, name }];
const right = (score = 0.9) => [[{ categoryName: 'Right', score }]];
const left = (score = 0.99) => [[{ categoryName: 'Left', score }]];

test('only the right hand is passed through', () => {
  const rightLandmarks = hand('right');
  const leftLandmarks = hand('left');

  assert.equal(pickRightHand({ landmarks: [rightLandmarks], handedness: right() }), rightLandmarks);
  assert.equal(pickRightHand({ landmarks: [leftLandmarks], handedness: left() }), null);
  assert.equal(
    pickRightHand({ landmarks: [leftLandmarks], handedness: left() }),
    null,
    'a confident left hand must never fall back to left',
  );

  assert.equal(
    pickRightHand({
      landmarks: [leftLandmarks, rightLandmarks],
      handedness: [...left(), ...right(0.8)],
    }),
    rightLandmarks,
  );
});

test('the most confident right hand wins when two right-hand detections exist', () => {
  const first = hand('first');
  const second = hand('second');
  const picked = pickRightHand({
    landmarks: [first, second],
    handedness: [...right(0.62), ...right(0.91)],
  });
  assert.equal(picked, second);
});

test('the deprecated handednesses field is supported and malformed results are ignored', () => {
  const rightLandmarks = hand('right');
  assert.equal(
    pickRightHand({ landmarks: [rightLandmarks], handednesses: right() }),
    rightLandmarks,
  );
  assert.equal(pickRightHand(null), null);
  assert.equal(pickRightHand({}), null);
  assert.equal(pickRightHand({ landmarks: [rightLandmarks], handedness: [] }), null);
});
