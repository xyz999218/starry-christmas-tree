const DB_NAME = 'starry-christmas-tree';
const DB_VERSION = 2;
const STORE_NAME = 'photos';
const VIDEO_STORE_NAME = 'videos';

let dbPromise = null;

function openDatabase() {
  if (dbPromise) return dbPromise;
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is not available'));
  }
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt');
      }
      if (!db.objectStoreNames.contains(VIDEO_STORE_NAME)) {
        db.createObjectStore(VIDEO_STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };
    request.onerror = () => reject(request.error || new Error('Unable to open photo store'));
    request.onblocked = () => reject(new Error('Photo store is blocked'));
  }).catch((error) => {
    dbPromise = null;
    throw error;
  });
  return dbPromise;
}

function runTransaction(mode, storeNames, action) {
  return openDatabase().then((db) => new Promise((resolve, reject) => {
    const transaction = db.transaction(storeNames, mode);
    let result;
    try {
      result = action(storeNames.map((name) => transaction.objectStore(name)));
    } catch (error) {
      reject(error);
      return;
    }
    transaction.oncomplete = () => resolve(result);
    transaction.onerror = () => reject(transaction.error || new Error('Photo store error'));
    transaction.onabort = () => reject(transaction.error || new Error('Photo store aborted'));
  }));
}

export async function loadSavedPhotos() {
  let records = [];
  try {
    const db = await openDatabase();
    records = await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error || new Error('Unable to read photos'));
      transaction.onerror = () => reject(transaction.error || new Error('Photo store error'));
    });
  } catch (error) {
    records = [];
  }
  return records
    .filter((record) => record && typeof record.src === 'string')
    .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
}

/** Read a video blob on demand; metadata is loaded at boot, the video itself only when opened. */
export async function loadVideoBlob(id) {
  try {
    const db = await openDatabase();
    const record = await new Promise((resolve, reject) => {
      const transaction = db.transaction(VIDEO_STORE_NAME, 'readonly');
      const request = transaction.objectStore(VIDEO_STORE_NAME).get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error('Unable to read video'));
      transaction.onerror = () => reject(transaction.error || new Error('Video store error'));
    });
    return record && record.blob instanceof Blob ? record.blob : null;
  } catch (error) {
    return null;
  }
}

export function savePhotoRecord(record) {
  const clean = {
    id: record.id,
    caption: record.caption,
    src: record.src,
    station: record.station,
    createdAt: record.createdAt || Date.now(),
    kind: record.kind === 'video' ? 'video' : 'photo',
  };
  if (record.placement
    && Number.isFinite(record.placement.angle)
    && Number.isFinite(record.placement.y)) {
    clean.placement = { angle: record.placement.angle, y: record.placement.y };
  }
  return runTransaction('readwrite', [STORE_NAME, VIDEO_STORE_NAME], ([photos, videos]) => {
    photos.put(clean);
    if (clean.kind === 'video') {
      // A caption edit may happen before the video was opened, so only write a
      // new Blob when one is actually in memory. Otherwise keep the stored one.
      if (record.videoBlob instanceof Blob) {
        videos.put({
          id: clean.id,
          type: record.videoBlob.type || 'video/mp4',
          blob: record.videoBlob,
        });
      }
    } else {
      videos.delete(clean.id);
    }
    return clean;
  });
}

export function deletePhotoRecord(id) {
  return runTransaction('readwrite', [STORE_NAME, VIDEO_STORE_NAME], ([photos, videos]) => {
    photos.delete(id);
    videos.delete(id);
    return true;
  });
}
