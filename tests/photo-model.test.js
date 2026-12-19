import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_PER_STATION,
  MAX_PHOTOS,
  MAX_STATIONS,
  MIN_STATIONS,
  allocateStation,
  buildRotationStops,
  countByStation,
  createInitialModel,
  findPopulatedStation,
  isValidPlacement,
  nearestPhotoRotation,
  nextPhotoRotation,
  nextStationIndex,
  placeLoadedPhoto,
  stationIndexForAngle,
  trimTrailingEmptyStations,
} from '../src/photo-model.js';
import { TAU } from '../src/utils.js';

const samples = Array.from({ length: 8 }, (_, index) => ({ id: `sample-${index + 1}` }));

function addPhotos(photos, stationCount, count) {
  const next = photos.slice();
  let scenes = stationCount;
  const added = [];
  for (let i = 0; i < count; i += 1) {
    const allocation = allocateStation(next, scenes);
    assert.ok(allocation, 'expected a free station');
    const photo = { id: `p-${next.length}`, station: allocation.station };
    next.push(photo);
    added.push(photo);
    scenes = allocation.stationCount;
  }
  return { photos: next, stationCount: scenes, added };
}

test('the eight sample photos open eight scenes, one photo per scene', () => {
  const model = createInitialModel(samples);
  assert.equal(model.stationCount, 8);
  assert.deepEqual(countByStation(model.photos, model.stationCount), [1, 1, 1, 1, 1, 1, 1, 1]);
  assert.deepEqual(model.photos.map((photo) => photo.station), [0, 1, 2, 3, 4, 5, 6, 7]);
});

test('new photos fill the emptiest scene first, ties going left to right', () => {
  const model = createInitialModel(samples);
  let photos = model.photos;
  let stationCount = model.stationCount;

  const first = addPhotos(photos, stationCount, 2);
  photos = first.photos;
  stationCount = first.stationCount;
  assert.deepEqual(first.added.map((photo) => photo.station), [0, 1]);

  const toTwo = addPhotos(photos, stationCount, 6);
  photos = toTwo.photos;
  stationCount = toTwo.stationCount;
  assert.deepEqual(countByStation(photos, stationCount), [2, 2, 2, 2, 2, 2, 2, 2]);
  assert.equal(photos.length, 16);
  assert.equal(stationCount, 8);

  // Fill every scene to the six-photo-star limit before opening scene nine.
  const toSix = addPhotos(photos, stationCount, 32);
  photos = toSix.photos;
  stationCount = toSix.stationCount;
  assert.deepEqual(countByStation(photos, stationCount), [6, 6, 6, 6, 6, 6, 6, 6]);
  assert.equal(photos.length, 48);
  assert.equal(stationCount, 8);

  const ninth = addPhotos(photos, stationCount, 1);
  photos = ninth.photos;
  stationCount = ninth.stationCount;
  assert.equal(photos.at(-1).station, 8);
  assert.equal(stationCount, 9);
});

test('no scene ever exceeds six photo stars and the hard limit is sixty', () => {
  let photos = createInitialModel(samples).photos;
  let stationCount = createInitialModel(samples).stationCount;

  while (photos.length < MAX_PHOTOS) {
    const next = addPhotos(photos, stationCount, 1);
    photos = next.photos;
    stationCount = next.stationCount;
    const counts = countByStation(photos, stationCount);
    assert.ok(Math.max(...counts) <= MAX_PER_STATION);
    assert.equal(photos.length, counts.reduce((sum, count) => sum + count, 0));
  }

  assert.equal(photos.length, MAX_PHOTOS);
  assert.equal(stationCount, MAX_STATIONS);
  assert.equal(MAX_PHOTOS, 60);
  assert.equal(allocateStation(photos, stationCount), null);
});

test('a station with an empty gap is skipped when focusing the next populated one', () => {
  const photos = [
    { id: 'a', station: 0 },
    { id: 'b', station: 1 },
    { id: 'c', station: 2 },
    { id: 'd', station: 4 },
  ];
  assert.deepEqual(countByStation(photos, 5), [1, 1, 1, 0, 1]);
  assert.equal(findPopulatedStation(photos, 5, 3), 4);
  assert.equal(findPopulatedStation(photos, 5, 4), 4);
  assert.equal(findPopulatedStation(photos, 5, 0), 0);
  assert.equal(findPopulatedStation([], 4, 0), -1);
});

test('loaded photos keep their saved station when it still has room', () => {
  const model = createInitialModel(samples);
  const placed = placeLoadedPhoto({ id: 'saved', station: 2 }, model.photos, model.stationCount);
  assert.ok(placed);
  assert.equal(placed.photo.station, 2);
  assert.equal(placed.stationCount, 8);
  assert.equal(countByStation([...model.photos, placed.photo], 8)[2], 2);
});

test('an overfull or invalid saved station is re-homed into a new scene', () => {
  const model = createInitialModel(samples);
  const full = model.photos.slice();
  for (let station = 0; station < 8; station += 1) {
    for (let i = 0; i < 5; i += 1) full.push({ id: `extra-${station}-${i}`, station });
  }
  assert.deepEqual(countByStation(full, 8), [6, 6, 6, 6, 6, 6, 6, 6]);

  const placed = placeLoadedPhoto({ id: 'saved', station: 0 }, full, 8);
  assert.ok(placed);
  assert.equal(placed.photo.station, 8);
  assert.equal(placed.stationCount, 9);
  assert.equal(countByStation([...full, placed.photo], 9)[0], 6);

  const invalid = placeLoadedPhoto({ id: 'saved-2', station: 99 }, full, 8);
  assert.ok(invalid);
  assert.equal(invalid.photo.station, 8);
  assert.equal(invalid.stationCount, 9);
});

test('a manual placement maps its angle to the nearest scene', () => {
  assert.equal(stationIndexForAngle(0, 8), 0);
  assert.equal(stationIndexForAngle(0.4, 8), 1);
  assert.equal(stationIndexForAngle(Math.PI * 2 - 0.01, 8), 0);
  assert.equal(stationIndexForAngle(-0.2, 8), 0);
  assert.equal(stationIndexForAngle(1.55, 4), 1);
  assert.equal(isValidPlacement({ angle: 1, y: 4 }), true);
  assert.equal(isValidPlacement({ angle: NaN, y: 4 }), false);
  assert.equal(isValidPlacement(null), false);
});

test('a manually placed photo reloads at its exact spot even when its scene is full', () => {
  const model = createInitialModel(samples);
  const full = model.photos.slice();
  for (let station = 0; station < 8; station += 1) {
    for (let i = 0; i < 5; i += 1) full.push({ id: `extra-${station}-${i}`, station });
  }
  const placed = placeLoadedPhoto(
    { id: 'moved', station: 2, placement: { angle: 2.3, y: 5.2 } },
    full,
    8,
  );
  assert.ok(placed);
  assert.equal(placed.stationCount, 8);
  assert.equal(placed.photo.station, 3);
  assert.deepEqual(placed.photo.placement, { angle: 2.3, y: 5.2 });
  assert.equal(countByStation([...full, placed.photo], 8)[3], 7);
});

test('trailing empty scenes are trimmed but four scenes always remain', () => {
  const photos = [
    { id: 'a', station: 0 },
    { id: 'b', station: 4 },
  ];
  assert.equal(trimTrailingEmptyStations(photos, 6), 5);
  assert.equal(trimTrailingEmptyStations([], 7), 4);
  assert.equal(trimTrailingEmptyStations([{ id: 'a', station: 6 }], 7), 7);
});

test('scene stepping wraps around in both directions', () => {
  assert.equal(nextStationIndex(0, -1, 4), 3);
  assert.equal(nextStationIndex(3, 1, 4), 0);
  assert.equal(nextStationIndex(1, 1, 5), 2);
  assert.equal(nextStationIndex(0, -1, 8), 7);
});

test('photo stepping lands on the nearest photo angle, not a scene centre', () => {
  const angles = [0.2, 0.55, 0.95];
  // +1 decreases targetRotation: from 0 the nearest photo is the one at 0.2.
  assert.ok(Math.abs(nextPhotoRotation(0, angles, 1) + 0.2) < 1e-9);
  // -1 increases targetRotation and wraps to the photo on the other side.
  assert.ok(Math.abs(nextPhotoRotation(0, angles, -1) - (TAU - 0.95)) < 1e-9);
  // At a photo centre, a step skips the current photo and reaches the next.
  assert.ok(Math.abs(nextPhotoRotation(-0.2, angles, 1) + 0.55) < 1e-9);
  assert.ok(Math.abs(nextPhotoRotation(-0.55, angles, 1) + 0.95) < 1e-9);
  // A scene centre between photos just picks the closest photo in that direction.
  assert.ok(Math.abs(nextPhotoRotation(-0.35, angles, 1) + 0.55) < 1e-9);
});

test('photo stepping handles a single photo and empty photos', () => {
  assert.equal(nextPhotoRotation(-0.2, [0.2], 1), -0.2);
  assert.equal(nextPhotoRotation(1.25, [], 1), 1.25);
  assert.equal(nextPhotoRotation(1.25, [0.2, 0.55], 0), 1.25);
});

test('nearest photo settlement picks the photo with the smallest angular distance', () => {
  const angles = [0.2, 0.55, 0.95];
  assert.ok(Math.abs(nearestPhotoRotation(-0.43, angles) + 0.55) < 1e-9);
  assert.equal(nearestPhotoRotation(-0.43, []), -0.43);
  // Crossing the wrap boundary still picks the closest photo.
  assert.ok(Math.abs(nearestPhotoRotation(TAU - 0.03, angles) + 0.2 - TAU) < 1e-9);
});

test('empty scenes contribute blank rotation stops so an empty tree can still turn', () => {
  assert.deepEqual(buildRotationStops([], new Set(), 4), [0, TAU / 4, TAU / 2, (TAU * 3) / 4]);
  // A single photo in scene 0 keeps the three empty scenes as turn stops.
  const onePhoto = buildRotationStops([0.34], new Set([0]), 4);
  assert.equal(onePhoto.length, 4);
  assert.ok(onePhoto.includes(0.34));
  assert.ok(onePhoto.includes(TAU / 4));
  // Fully populated scenes use only the real photo angles.
  assert.deepEqual(buildRotationStops([0.1, 0.2], new Set([0, 1, 2, 3]), 4), [0.1, 0.2]);
});

test('a single photo can be left behind toward an empty-scene stop', () => {
  const stops = buildRotationStops([0], new Set([0]), 4);
  const next = nextPhotoRotation(0, stops, 1);
  assert.ok(Math.abs(next + TAU / 4) < 1e-9);
  assert.ok(Math.abs(nextPhotoRotation(next, stops, 1) + TAU / 2) < 1e-9);
  assert.ok(Math.abs(nextPhotoRotation(-(TAU * 3) / 4, stops, 1) + TAU) < 1e-9);
});
