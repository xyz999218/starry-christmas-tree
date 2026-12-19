import test from 'node:test';
import assert from 'node:assert/strict';
import {
  METEOR_EFFECT_COUNT,
  METEOR_STYLES,
  createMeteorStyleBag,
} from '../src/meteor-styles.js';

test('there are ten distinct meteor identities', () => {
  assert.equal(METEOR_EFFECT_COUNT, 10);
  assert.equal(METEOR_STYLES.length, 10);
  const ids = new Set(METEOR_STYLES.map((style) => style.id));
  const labels = new Set(METEOR_STYLES.map((style) => style.label));
  assert.equal(ids.size, 10);
  assert.equal(labels.size, 10);
  for (const style of METEOR_STYLES) {
    assert.ok(style.heads.length >= 1, `${style.id} must have a head`);
    assert.ok(style.trails.length >= 1, `${style.id} must have a trail`);
    assert.ok(style.burst.count > 0, `${style.id} must burst`);
    assert.ok(style.burst.colors.length > 0, `${style.id} must have burst colors`);
  }
});

test('the shuffled bag shows every style once per round and never repeats at a boundary', () => {
  let seed = 0xC0FFEE;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const bag = createMeteorStyleBag(random);
  const rounds = [];
  for (let round = 0; round < 4; round += 1) {
    const drawn = [];
    for (let i = 0; i < METEOR_EFFECT_COUNT; i += 1) drawn.push(bag.next());
    assert.equal(new Set(drawn).size, METEOR_EFFECT_COUNT);
    for (const index of drawn) {
      assert.ok(index >= 0 && index < METEOR_EFFECT_COUNT);
    }
    rounds.push(drawn);
  }
  for (let round = 1; round < rounds.length; round += 1) {
    assert.notEqual(rounds[round][0], rounds[round - 1][METEOR_EFFECT_COUNT - 1]);
  }
});
