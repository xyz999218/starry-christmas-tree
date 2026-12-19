import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';

export const GIFT_FORMAT = 'starry-christmas-gift';
export const GIFT_VERSION = 1;
export const GIFT_EXTENSION = '.xmasgift';
export const MAX_GIFT_PHOTOS = 60;
export const MAX_GIFT_MEDIA_BYTES = 180 * 1024 * 1024;
export const MAX_GIFT_FILE_BYTES = 200 * 1024 * 1024;

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function cleanMeta(meta = {}) {
  return {
    title: cleanText(meta.title, 40),
    from: cleanText(meta.from, 24),
    to: cleanText(meta.to, 24),
    message: cleanText(meta.message, 180),
  };
}

function decodeDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string') throw new Error('照片数据不完整');
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(dataUrl);
  if (!match) throw new Error('照片不是可打包的数据');
  const mime = match[1] || 'image/jpeg';
  if (!match[2]) return { bytes: strToU8(decodeURIComponent(match[3])), mime };
  let binary;
  try {
    binary = atob(match[3]);
  } catch {
    throw new Error('照片数据损坏');
  }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return { bytes, mime };
}

function encodeDataUrl(bytes, mime = 'image/jpeg') {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

function safeId(value, index) {
  const text = typeof value === 'string' ? value.trim().slice(0, 100) : '';
  return text || `gift-photo-${index + 1}`;
}

/**
 * Bundle the whole tree into one self-contained .xmasgift archive.
 * Photos stay in their already-compressed data-URL form (decoded back to
 * binary, so there is no extra base64 inflation), and videos are embedded
 * byte-for-byte. Gift files can therefore be passed through a chat app and
 * imported without any account or server.
 */
export function createGiftPackage({
  photos,
  stationCount,
  meta = {},
  videoBytes = new Map(),
  maxPhotos = MAX_GIFT_PHOTOS,
}) {
  if (!Array.isArray(photos)) throw new Error('没有可打包的回忆');
  if (photos.length > maxPhotos) throw new Error(`一棵树最多打包 ${maxPhotos} 段回忆`);
  const files = {};
  const manifestPhotos = [];
  let totalMediaBytes = 0;

  photos.forEach((photo, index) => {
    if (!photo || typeof photo.src !== 'string') throw new Error('有一段回忆缺少图片数据');
    const cover = decodeDataUrl(photo.src);
    const coverName = `media/${index}.cover`;
    files[coverName] = cover.bytes;
    totalMediaBytes += cover.bytes.byteLength;

    const entry = {
      id: safeId(photo.id, index),
      caption: cleanText(photo.caption, 40),
      kind: photo.kind === 'video' ? 'video' : 'photo',
      station: Number.isInteger(photo.station) ? photo.station : 0,
      createdAt: Number.isFinite(photo.createdAt) ? photo.createdAt : Date.now(),
      cover: coverName,
      coverType: cover.mime,
    };
    if (photo.placement
      && Number.isFinite(photo.placement.angle)
      && Number.isFinite(photo.placement.y)) {
      entry.placement = { angle: photo.placement.angle, y: photo.placement.y };
    }
    if (entry.kind === 'video') {
      const video = videoBytes.get(photo.id) || videoBytes.get(String(photo.id));
      if (!video || !video.bytes || video.bytes.byteLength === 0) {
        throw new Error(`视频「${entry.caption || '未命名'}」没有找到原文件`);
      }
      const videoName = `media/${index}.video`;
      files[videoName] = video.bytes;
      entry.video = videoName;
      entry.videoType = typeof video.type === 'string' && video.type ? video.type : 'video/mp4';
      totalMediaBytes += video.bytes.byteLength;
    }
    manifestPhotos.push(entry);
  });

  if (totalMediaBytes > MAX_GIFT_MEDIA_BYTES) {
    const mb = Math.round(MAX_GIFT_MEDIA_BYTES / 1024 / 1024);
    throw new Error(`礼物媒体超过 ${mb} MB，请减少视频数量或换小一点的视频`);
  }

  const manifest = {
    format: GIFT_FORMAT,
    version: GIFT_VERSION,
    exportedAt: new Date().toISOString(),
    stationCount: Number.isInteger(stationCount) && stationCount > 0 ? stationCount : 4,
    gift: cleanMeta(meta),
    photos: manifestPhotos,
  };
  files['gift.json'] = strToU8(JSON.stringify(manifest));
  // Photos and videos are already compressed; STORE avoids wasting time and
  // makes packing a large video much faster than deflating it again.
  return zipSync(files, { level: 0 });
}

/**
 * Validate and unpack a gift archive into browser-ready records.
 * Media blobs are reconstructed only in memory; the caller persists them to
 * IndexedDB just like photos the recipient uploaded themselves.
 */
export function parseGiftPackage(bytes, { maxPhotos = MAX_GIFT_PHOTOS } = {}) {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength === 0) {
    throw new Error('礼物文件是空的');
  }
  if (bytes.byteLength > MAX_GIFT_FILE_BYTES) {
    throw new Error('礼物文件太大，无法在这台设备上打开');
  }
  let files;
  try {
    files = unzipSync(bytes, {
      filter: (file) => file.name === 'gift.json' || /^media\/\d+\.(cover|video)$/.test(file.name),
    });
  } catch {
    throw new Error('这不是一份有效的星夜礼物文件');
  }
  const manifestBytes = files['gift.json'];
  if (!manifestBytes) throw new Error('礼物文件里没有树的信息');
  let manifest;
  try {
    manifest = JSON.parse(strFromU8(manifestBytes));
  } catch {
    throw new Error('礼物文件的信息损坏了');
  }
  if (!manifest || manifest.format !== GIFT_FORMAT) {
    throw new Error('这不是星夜的礼物文件');
  }
  if (manifest.version !== GIFT_VERSION) {
    throw new Error('这份礼物来自更新或更旧的版本，暂时打不开');
  }
  if (!Array.isArray(manifest.photos)) throw new Error('礼物里的回忆列表损坏了');
  if (manifest.photos.length > maxPhotos) throw new Error(`礼物里超过了 ${maxPhotos} 段回忆`);
  const stationCount = Number.isInteger(manifest.stationCount)
    ? Math.max(1, Math.min(10, manifest.stationCount))
    : 4;

  const photos = [];
  let totalMediaBytes = 0;
  manifest.photos.forEach((entry, index) => {
    if (!entry || typeof entry !== 'object') throw new Error('礼物里的回忆不完整');
    const kind = entry.kind === 'video' ? 'video' : 'photo';
    // Do not trust paths from the file; derive all archive paths from our
    // own index and format.
    const safeCoverName = `media/${index}.cover`;
    const coverBytes = files[safeCoverName];
    if (!coverBytes || coverBytes.byteLength === 0) throw new Error(`第 ${index + 1} 段回忆缺少图片`);
    totalMediaBytes += coverBytes.byteLength;
    const src = encodeDataUrl(coverBytes, typeof entry.coverType === 'string' && entry.coverType.startsWith('image/') ? entry.coverType : 'image/jpeg');
    const photo = {
      id: safeId(entry.id, index),
      caption: cleanText(entry.caption, 40),
      kind,
      station: Number.isInteger(entry.station) && entry.station >= 0 ? entry.station : 0,
      createdAt: Number.isFinite(entry.createdAt) ? entry.createdAt : Date.now(),
      src,
    };
    if (entry.placement
      && Number.isFinite(entry.placement.angle)
      && Number.isFinite(entry.placement.y)) {
      photo.placement = {
        angle: entry.placement.angle,
        y: Math.max(1.55, Math.min(7.4, entry.placement.y)),
      };
    }
    if (kind === 'video') {
      const videoBytes = files[`media/${index}.video`];
      if (!videoBytes || videoBytes.byteLength === 0) throw new Error(`第 ${index + 1} 段视频缺少文件`);
      totalMediaBytes += videoBytes.byteLength;
      photo.videoBlob = new Blob([videoBytes], {
        type: typeof entry.videoType === 'string' && entry.videoType.startsWith('video/') ? entry.videoType : 'video/mp4',
      });
    }
    photos.push(photo);
  });
  if (totalMediaBytes > MAX_GIFT_MEDIA_BYTES) throw new Error('礼物里的媒体太大，无法打开');
  return { meta: cleanMeta(manifest.gift), stationCount, photos };
}

export function suggestedGiftFilename(meta = {}) {
  const safe = (value) => (typeof value === 'string' ? value.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').trim() : '');
  const to = safe(meta.to).slice(0, 16);
  const title = safe(meta.title).slice(0, 20) || '星夜礼物';
  const date = new Date().toISOString().slice(0, 10);
  return `${to ? `给${to}-` : ''}${title}-${date}${GIFT_EXTENSION}`;
}
