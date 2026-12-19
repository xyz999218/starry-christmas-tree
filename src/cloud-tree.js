/**
 * Shareable online trees.
 *
 * Uses BrewPage's anonymous JSON service (https://brewpage.app) as a tiny
 * serverless key/value backend. A tree is one unlisted JSON document (the
 * manifest) plus media chunk documents; every document lasts at most 30 days
 * without an account. The manifest's write token lives only in the link's
 * URL fragment, so recipients who get the full link can also add to the tree.
 */
export const CLOUD_TREE_FORMAT = 'starry-christmas-link-tree';
export const CLOUD_TREE_VERSION = 1;
export const CLOUD_NAMESPACE = 'starrytree';
export const CLOUD_TTL_DAYS = 30;
export const CLOUD_API_BASE = 'https://brewpage.app/api';
export const CLOUD_CHUNK_CHARS = 700000;
export const MAX_CLOUD_MEDIA_BYTES = 24 * 1024 * 1024;

export class CloudTreeError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'CloudTreeError';
    this.status = status;
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function cloudRequest(method, path, { body, token, retries = 3 } = {}) {
  const url = `${CLOUD_API_BASE}${path}`;
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    let response;
    try {
      response = await fetch(url, {
        method,
        headers: {
          ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
          ...(token ? { 'X-Owner-Token': token } : {}),
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (error) {
      lastError = new CloudTreeError('连不上在线礼物服务，请检查网络后再试');
      if (attempt < retries) {
        await wait(500 * (attempt + 1));
        continue;
      }
      throw lastError;
    }
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    if (response.ok) return { data, response };
    const serverMessage = data && (data.message || data.error);
    let message;
    if (response.status === 404 || response.status === 410) {
      message = '礼物链接不存在，或已经过期（匿名在线链接最长 30 天）';
    } else if (response.status === 401 || response.status === 403) {
      message = '这条礼物链接的编辑钥匙无效或已失效';
    } else if (response.status === 429) {
      message = '在线礼物服务暂时繁忙，请稍等几秒再试';
    } else if (response.status === 413) {
      message = '在线礼物单次容量超限，请减少照片或改用可转交礼物文件';
    } else {
      message = typeof serverMessage === 'string' && serverMessage
        ? `在线礼物服务：${serverMessage}`
        : `在线礼物服务返回 ${response.status}`;
    }
    lastError = new CloudTreeError(message, response.status);
    if ((response.status === 429 || response.status >= 500) && attempt < retries) {
      const retryAfter = Number(response.headers.get('retry-after'));
      await wait(Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(8000, retryAfter * 1000)
        : 700 * (attempt + 1));
      continue;
    }
    throw lastError;
  }
  throw lastError;
}

function base64FromDataUrl(src) {
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(src || '');
  if (!match || !match[2]) throw new CloudTreeError('这张照片没有可上传的数据');
  return { mime: match[1] || 'image/jpeg', base64: match[3] };
}

/** Convert bytes to base64 without overflowing String.fromCharCode. */
export function bytesToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function estimateDataUrlBytes(src) {
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(src || '');
  if (!match) return 0;
  if (!match[2]) return match[3].length;
  const base64 = match[3];
  const padding = base64.endsWith('==') ? 2 : (base64.endsWith('=') ? 1 : 0);
  return Math.max(0, Math.floor(base64.length * 3 / 4) - padding);
}

async function uploadBase64Chunks(base64, onProgress) {
  const chunks = [];
  if (!base64) return chunks;
  for (let offset = 0; offset < base64.length; offset += CLOUD_CHUNK_CHARS) {
    const piece = base64.slice(offset, offset + CLOUD_CHUNK_CHARS);
    const { data } = await cloudRequest('POST', `/json?ns=${CLOUD_NAMESPACE}&ttl=${CLOUD_TTL_DAYS}`, {
      body: { c: piece },
    });
    if (!data || !data.id || !data.namespace) {
      throw new CloudTreeError('在线礼物服务没有返回存储编号');
    }
    chunks.push(`${data.namespace}/${data.id}`);
    if (onProgress) {
      onProgress(Math.min(base64.length, offset + piece.length), base64.length);
    }
  }
  return chunks;
}

async function downloadBase64Chunks(chunks, onProgress) {
  if (!Array.isArray(chunks) || chunks.length === 0) {
    throw new CloudTreeError('这份礼物的媒体数据不完整');
  }
  const parts = [];
  for (const ref of chunks) {
    if (typeof ref !== 'string' || !/^[a-z0-9-]{1,32}\/[A-Za-z0-9_-]{1,48}$/.test(ref)) {
      throw new CloudTreeError('这份礼物的媒体引用损坏了');
    }
    const { data } = await cloudRequest('GET', `/json/${ref}`);
    if (!data || typeof data.c !== 'string') {
      throw new CloudTreeError('这份礼物的媒体分片损坏了');
    }
    parts.push(data.c);
    if (onProgress) onProgress(parts.length, chunks.length);
  }
  return parts.join('');
}

function makeManifest({ photos, stationCount, meta, revision, expiresAt }) {
  return {
    format: CLOUD_TREE_FORMAT,
    version: CLOUD_TREE_VERSION,
    revision,
    updatedAt: new Date().toISOString(),
    expiresAt: expiresAt || null,
    stationCount,
    gift: meta || {},
    photos: photos.map((photo) => ({
      id: photo.id,
      caption: photo.caption,
      kind: photo.kind === 'video' ? 'video' : 'photo',
      station: Number.isInteger(photo.station) ? photo.station : 0,
      createdAt: Number.isFinite(photo.createdAt) ? photo.createdAt : Date.now(),
      placement: photo.placement
        && Number.isFinite(photo.placement.angle)
        && Number.isFinite(photo.placement.y)
        ? { angle: photo.placement.angle, y: photo.placement.y }
        : undefined,
      media: photo.cloudMedia,
    })),
  };
}

export { makeManifest as buildCloudManifest };

/** Upload one already-compressed media item and return its reusable descriptors. */
export async function uploadCloudMedia({ src, kind, videoBlob, onProgress }) {
  const cover = base64FromDataUrl(src);
  const coverChunks = await uploadBase64Chunks(cover.base64, onProgress);
  let video = null;
  if (kind === 'video') {
    if (!(videoBlob instanceof Blob) || videoBlob.size === 0) {
      throw new CloudTreeError('视频原文件不在内存里，无法上传到在线礼物');
    }
    const bytes = new Uint8Array(await videoBlob.arrayBuffer());
    const base64 = bytesToBase64(bytes);
    const videoChunks = await uploadBase64Chunks(base64, onProgress);
    video = { type: videoBlob.type || 'video/mp4', chunks: videoChunks };
  }
  return { cover: { mime: cover.mime, chunks: coverChunks }, video };
}

export async function createCloudTree(manifest) {
  const { data } = await cloudRequest('POST', `/json?ns=${CLOUD_NAMESPACE}&ttl=${CLOUD_TTL_DAYS}`, {
    body: manifest,
  });
  if (!data || !data.id || !data.namespace || !data.ownerToken) {
    throw new CloudTreeError('在线礼物服务没有返回可用的链接');
  }
  return {
    ns: data.namespace,
    id: data.id,
    key: data.ownerToken,
    expiresAt: data.expiresAt || null,
    revision: manifest.revision,
  };
}

export async function updateCloudTree({ ns, id, key }, manifest) {
  if (!key) throw new CloudTreeError('这条礼物链接是只读的，没有编辑钥匙');
  const { data } = await cloudRequest('PUT', `/json/${ns}/${id}`, {
    body: manifest,
    token: key,
  });
  return {
    ns,
    id,
    key,
    expiresAt: (data && data.expiresAt) || manifest.expiresAt || null,
    revision: manifest.revision,
  };
}

export async function fetchCloudManifest(ns, id) {
  if (!/^[a-z0-9-]{1,32}$/.test(ns) || !/^[A-Za-z0-9_-]{1,48}$/.test(id)) {
    throw new CloudTreeError('礼物链接格式不正确');
  }
  const { data } = await cloudRequest('GET', `/json/${ns}/${id}`);
  if (!data || data.format !== CLOUD_TREE_FORMAT) {
    throw new CloudTreeError('这个网址不是星夜礼物的链接');
  }
  if (data.version !== CLOUD_TREE_VERSION) {
    throw new CloudTreeError('这份礼物的版本和当前页面不一致');
  }
  if (!Array.isArray(data.photos)) throw new CloudTreeError('礼物里的回忆列表损坏了');
  return data;
}

/** Fetch a manifest and all media chunks into browser-ready photo records. */
export async function fetchCloudTree(ns, id, { onProgress } = {}) {
  const manifest = await fetchCloudManifest(ns, id);
  const records = manifest.photos.slice(0, 60);
  const total = records.length;
  const photos = [];
  for (let index = 0; index < records.length; index += 1) {
    const entry = records[index];
    if (!entry || typeof entry !== 'object' || !entry.media || !entry.media.cover) {
      throw new CloudTreeError('这份礼物缺少某一段回忆的媒体数据');
    }
    if (onProgress) onProgress(index, total);
    const coverBase64 = await downloadBase64Chunks(entry.media.cover.chunks);
    const src = `data:${entry.media.cover.mime || 'image/jpeg'};base64,${coverBase64}`;
    const kind = entry.kind === 'video' ? 'video' : 'photo';
    let videoBlob = null;
    if (kind === 'video') {
      if (!entry.media.video || !Array.isArray(entry.media.video.chunks)) {
        throw new CloudTreeError(`第 ${index + 1} 段视频的数据不完整`);
      }
      const videoBase64 = await downloadBase64Chunks(entry.media.video.chunks);
      const bytes = base64ToBytes(videoBase64);
      videoBlob = new Blob([bytes], { type: entry.media.video.type || 'video/mp4' });
    }
    const photo = {
      id: typeof entry.id === 'string' ? entry.id.slice(0, 100) : `cloud-photo-${index + 1}`,
      caption: typeof entry.caption === 'string' ? entry.caption.slice(0, 40) : '',
      kind,
      station: Number.isInteger(entry.station) && entry.station >= 0 ? entry.station : 0,
      createdAt: Number.isFinite(entry.createdAt) ? entry.createdAt : Date.now(),
      src,
      videoBlob,
      cloudMedia: entry.media,
    };
    if (entry.placement
      && Number.isFinite(entry.placement.angle)
      && Number.isFinite(entry.placement.y)) {
      photo.placement = {
        angle: entry.placement.angle,
        y: Math.max(1.55, Math.min(7.4, entry.placement.y)),
      };
    }
    photos.push(photo);
  }
  if (onProgress) onProgress(total, total);
  return {
    meta: manifest.gift || {},
    stationCount: Number.isInteger(manifest.stationCount) ? manifest.stationCount : 4,
    photos,
    revision: Number.isFinite(manifest.revision) ? manifest.revision : 1,
    expiresAt: manifest.expiresAt || null,
  };
}

export function cloudTreeLink({ ns, id, key }, origin = window.location.origin, pathname = window.location.pathname) {
  const link = `${origin}${pathname}?tree=${encodeURIComponent(`${ns}/${id}`)}`;
  return key ? `${link}#k=${encodeURIComponent(key)}` : link;
}
