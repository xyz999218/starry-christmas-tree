import { TAU } from './utils.js';

export const MIN_STATIONS = 4;
export const MAX_PER_STATION = 6;
export const MAX_STATIONS = 10;
export const MAX_PHOTOS = MAX_STATIONS * MAX_PER_STATION;

export function countByStation(photos, stationCount) {
  const counts = new Array(stationCount).fill(0);
  for (const photo of photos) {
    if (Number.isInteger(photo.station) && photo.station >= 0 && photo.station < stationCount) {
      counts[photo.station] += 1;
    }
  }
  return counts;
}

/**
 * The first visit spreads its sample photos across eight starry scenes, one
 * per scene, so every turn of the tree reveals a different memory. Smaller
 * collections still keep the four base scenes.
 */
export function createInitialModel(samplePhotos) {
  const stationCount = Math.max(MIN_STATIONS, Math.min(MAX_STATIONS, samplePhotos.length));
  const photos = samplePhotos.map((photo, index) => ({
    ...photo,
    station: index % stationCount,
  }));
  return { photos, stationCount };
}

/**
 * Pick the station with the fewest photos (ties go to the earliest).
 * Returns null when the tree has reached MAX_PHOTOS.
 */
export function allocateStation(photos, stationCount) {
  if (photos.length >= MAX_PHOTOS) return null;
  const counts = countByStation(photos, stationCount);

  let best = -1;
  let bestCount = Infinity;
  for (let i = 0; i < stationCount; i += 1) {
    if (counts[i] < MAX_PER_STATION && counts[i] < bestCount) {
      best = i;
      bestCount = counts[i];
    }
  }
  if (best !== -1) return { station: best, stationCount };

  if (stationCount < MAX_STATIONS) {
    return { station: stationCount, stationCount: stationCount + 1 };
  }
  return null;
}

/** True when a photo carries a manual tree-surface position. */
export function isValidPlacement(placement) {
  return Boolean(placement)
    && Number.isFinite(placement.angle)
    && Number.isFinite(placement.y);
}

/** Overwrite a photo's scene from its absolute angle around the tree. */
export function stationIndexForAngle(angle, stationCount) {
  if (!Number.isFinite(angle) || !Number.isInteger(stationCount) || stationCount <= 0) return 0;
  const step = TAU / stationCount;
  return ((Math.round(angle / step) % stationCount) + stationCount) % stationCount;
}

/**
 * Place a photo loaded from storage. A manual placement is honoured exactly,
 * even when its scene has more than the automatic six-photo pattern. Normal
 * photos keep their saved station when it still has room, otherwise they are
 * compressed into a free spot without exceeding capacity.
 */
export function placeLoadedPhoto(photo, photos, stationCount) {
  if (isValidPlacement(photo.placement)) {
    return {
      photo: {
        ...photo,
        station: stationIndexForAngle(photo.placement.angle, stationCount),
        placement: { angle: photo.placement.angle, y: photo.placement.y },
      },
      stationCount,
    };
  }

  const counts = countByStation(photos, stationCount);
  const wanted = photo.station;
  if (
    Number.isInteger(wanted)
    && wanted >= 0
    && wanted < stationCount
    && counts[wanted] < MAX_PER_STATION
  ) {
    return { photo: { ...photo, station: wanted }, stationCount };
  }
  const slot = allocateStation(photos, stationCount);
  if (!slot) return null;
  return { photo: { ...photo, station: slot.station }, stationCount: slot.stationCount };
}

export function trimTrailingEmptyStations(photos, stationCount) {
  let count = stationCount;
  while (count > MIN_STATIONS) {
    const used = photos.some((photo) => photo.station === count - 1);
    if (used) break;
    count -= 1;
  }
  return count;
}

/** Find the next station containing at least one photo (searching forward, then back). */
export function findPopulatedStation(photos, stationCount, preferred) {
  if (photos.length === 0) return -1;
  const counts = countByStation(photos, stationCount);
  const start = Number.isInteger(preferred) ? preferred : 0;
  for (let step = 0; step < stationCount; step += 1) {
    const index = (((start + step) % stationCount) + stationCount) % stationCount;
    if (counts[index] > 0) return index;
  }
  return -1;
}

export function nextStationIndex(current, direction, stationCount) {
  return (((current + direction) % stationCount) + stationCount) % stationCount;
}

/**
 * Find where the tree should rotate to land on the nearest photo star in the
 * requested direction. Photo angles are local angles around the tree; a photo
 * with local angle `a` is centred when targetRotation is `-a`.
 *
 * `direction` matches stepStation(): +1 moves toward decreasing target
 * rotation (the next photo clockwise), -1 toward increasing rotation. The
 * current photo is skipped so a step always reaches another photo when one
 * exists.
 */
export function nextPhotoRotation(currentRotation, photoAngles, direction) {
  if (!Number.isFinite(currentRotation) || !Array.isArray(photoAngles)
    || photoAngles.length === 0 || !direction) return currentRotation;

  const EPSILON = 1e-5;
  let bestDelta = null;
  for (const angle of photoAngles) {
    if (!Number.isFinite(angle)) continue;
    const center = -angle;
    const clockwise = (((center - currentRotation) % TAU) + TAU) % TAU;
    if (clockwise <= EPSILON) continue;
    // Negative dir means targetRotation grows (counter-clockwise): take the
    // smallest positive angular delta. Positive dir means targetRotation
    // shrinks: take the equivalent negative delta closest to zero.
    const delta = direction > 0 ? clockwise - TAU : clockwise;
    if (bestDelta === null
      || (direction > 0 ? delta > bestDelta : delta < bestDelta)) {
      bestDelta = delta;
    }
  }
  return bestDelta === null ? currentRotation : currentRotation + bestDelta;
}

/** Nearest photo centre to the current rotation (used when a drag settles). */
export function nearestPhotoRotation(currentRotation, photoAngles) {
  if (!Number.isFinite(currentRotation) || !Array.isArray(photoAngles)) return currentRotation;
  let best = currentRotation;
  let bestDistance = Infinity;
  for (const angle of photoAngles) {
    if (!Number.isFinite(angle)) continue;
    const center = -angle;
    let delta = (((center - currentRotation) % TAU) + TAU) % TAU;
    if (delta > Math.PI) delta -= TAU;
    if (Math.abs(delta) < bestDistance) {
      bestDistance = Math.abs(delta);
      best = currentRotation + delta;
    }
  }
  return best;
}

/**
 * Rotation stops for one step. Occupied scenes contribute their actual photo
 * angles, so multiple photos there are visited one by one. A scene with no
 * photos still contributes its empty centre, which lets the tree keep turning
 * through blank areas and never get stuck when there are zero or few photos.
 */
export function buildRotationStops(photoAngles, occupiedStations, stationCount) {
  const stops = [];
  if (Array.isArray(photoAngles)) {
    for (const angle of photoAngles) {
      if (Number.isFinite(angle)) stops.push(angle);
    }
  }
  const occupied = occupiedStations instanceof Set
    ? occupiedStations
    : new Set(occupiedStations || []);
  if (Number.isInteger(stationCount) && stationCount > 0) {
    for (let station = 0; station < stationCount; station += 1) {
      if (!occupied.has(station)) stops.push((station / stationCount) * TAU);
    }
  }
  return stops;
}
