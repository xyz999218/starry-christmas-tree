/**
 * Compact, reliable gift links.
 *
 * Media files are uploaded once each to YukisBox's anonymous file host
 * (https://yukiapi.site), which serves them directly with CORS enabled. The
 * tree manifest (titles, positions and the media URLs) is compressed into the
 * link's #t= fragment. Nothing mutable lives on a third-party JSON database;
 * opening a link only needs one small decode plus the media requests.
 */
import { strFromU8, strToU8, unzlibSync, zlibSync } from 'fflate';

export const LINK_GIFT_FORMAT = 'starry-christmas-link-gift';
export const LINK_GIFT_VERSION = 1;
export const LINK_UPLOAD_URL = 'https://yukiapi.site/upload';
export const LINK_FILE_BASE = 'https://yukiapi.site/file/';
export const MAX_LINK_PHOTOS = 60;
export const MAX_LINK_MEDIA_BYTES = 256 * 1024 * 1024;
export const MAX_LINK_CODE_CHARS = 120000;

export class LinkGiftError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'LinkGiftError';
    this.status = status;
  }
}

function base64FromDataUrl(src) {
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(src || '');
  if (!match || !match[2]) throw new LinkGiftError('这张封面没有可上传的数据');
  return { mime: match[1] || 'image/jpeg', base64: match[3] };
}

function bytesFromBase64(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function base64FromBytes(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function dataUrlFromBytes(bytes, mime) {
  return `data:${mime || 'image/jpeg'};base64,${base64FromBytes(bytes)}`;
}

function imageExtension(mime) {
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/gif') return 'gif';
  return 'jpg';
}

export function estimateLinkBytes(src, videoBlob) {
  const match = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/.exec(src || '');
  let cover = 0;
  if (match) {
    if (match[2]) {
      const padding = match[3].endsWith('==') ? 2 : (match[3].endsWith('=') ? 1 : 0);
      cover = Math.max(0, Math.floor(match[3].length * 3 / 4) - padding);
    } else {
      cover = match[3].length;
    }
  }
  return cover + (videoBlob instanceof Blob ? videoBlob.size : 0);
}

async function uploadBlob(blob, filename, timeoutMs = 180000) {
  const form = new FormData();
  form.append('file', blob, filename);
  let response;
  try {
    response = await fetch(LINK_UPLOAD_URL, {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
      throw new LinkGiftError('上传媒体超时了，请换个小一点的照片/视频或稍后重试');
    }
    throw new LinkGiftError('连不上媒体托管服务，请检查网络后再试');
  }
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!response.ok || !data || data.success !== true || !data.uid) {
    if (response.status === 429) {
      throw new LinkGiftError('媒体上传太快被暂时限流，请等一分钟再试');
    }
    const message = data && data.message;
    throw new LinkGiftError(
      typeof message === 'string' && message
        ? `媒体托管服务：${message}`
        : `媒体托管服务返回 ${response.status}`,
      response.status,
    );
  }
  return `${LINK_FILE_BASE}${encodeURIComponent(data.uid)}`;
}

/**
 * Upload the cover (and original video when kind='video') to the anonymous
 * file host. Returns direct HTTPS URLs, reusable for later link generations.
 */
export async function uploadLinkMedia({ src, kind, videoBlob, id = 'media', onProgress }) {
  const cover = base64FromDataUrl(src);
  if (onProgress) onProgress('cover');
  const coverUrl = await uploadBlob(
    new Blob([bytesFromBase64(cover.base64)], { type: cover.mime }),
    `starry-${id}.${imageExtension(cover.mime)}`,
  );
  let videoUrl = null;
  if (kind === 'video') {
    if (!(videoBlob instanceof Blob) || videoBlob.size === 0) {
      throw new LinkGiftError('视频原文件不在内存里，无法上传');
    }
    if (onProgress) onProgress('video');
    videoUrl = await uploadBlob(
      videoBlob,
      `starry-${id}.${videoBlob.type?.includes('webm') ? 'webm' : 'mp4'}`,
    );
  }
  return {
    coverUrl,
    videoUrl,
    videoType: videoUrl ? (videoBlob?.type || 'video/mp4') : null,
  };
}

export function buildLinkManifest({ photos, stationCount, meta = {} }) {
  if (!Array.isArray(photos)) throw new LinkGiftError('没有可分享的回忆');
  if (photos.length > MAX_LINK_PHOTOS) throw new LinkGiftError(`一棵树最多分享 ${MAX_LINK_PHOTOS} 段回忆`);
  return {
    format: LINK_GIFT_FORMAT,
    version: LINK_GIFT_VERSION,
    createdAt: new Date().toISOString(),
    stationCount: Number.isInteger(stationCount) && stationCount > 0 ? stationCount : 4,
    gift: {
      title: typeof meta.title === 'string' ? meta.title.trim().slice(0, 40) : '',
      from: typeof meta.from === 'string' ? meta.from.trim().slice(0, 24) : '',
      to: typeof meta.to === 'string' ? meta.to.trim().slice(0, 24) : '',
      message: typeof meta.message === 'string' ? meta.message.trim().slice(0, 180) : '',
    },
    photos: photos.map((photo) => {
      if (!photo.linkMedia || !photo.linkMedia.coverUrl) {
        throw new LinkGiftError('有一段回忆还没有上传到媒体托管服务');
      }
      const entry = {
        id: typeof photo.id === 'string' ? photo.id.slice(0, 100) : '',
        caption: typeof photo.caption === 'string' ? photo.caption.trim().slice(0, 40) : '',
        kind: photo.kind === 'video' ? 'video' : 'photo',
        station: Number.isInteger(photo.station) && photo.station >= 0 ? photo.station : 0,
        createdAt: Number.isFinite(photo.createdAt) ? photo.createdAt : Date.now(),
        coverUrl: photo.linkMedia.coverUrl,
        videoUrl: photo.kind === 'video' ? photo.linkMedia.videoUrl : null,
        videoType: photo.kind === 'video' ? (photo.linkMedia.videoType || 'video/mp4') : null,
      };
      if (photo.placement
        && Number.isFinite(photo.placement.angle)
        && Number.isFinite(photo.placement.y)) {
        entry.placement = { angle: photo.placement.angle, y: photo.placement.y };
      }
      if (entry.kind === 'video' && !entry.videoUrl) {
        throw new LinkGiftError('有一段视频缺少原文件地址');
      }
      return entry;
    }),
  };
}

function bytesToBase64Url(bytes) {
  return base64FromBytes(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(input) {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - input.length % 4) % 4);
  return bytesFromBase64(padded);
}

export function encodeLinkCode(manifest) {
  const json = JSON.stringify(manifest);
  if (json.length > 100000) throw new LinkGiftError('这棵树的信息太长，无法装进一条链接');
  const compressed = zlibSync(strToU8(json), { level: 9 });
  const code = bytesToBase64Url(compressed);
  if (code.length > MAX_LINK_CODE_CHARS) throw new LinkGiftError('这棵树的信息太长，无法装进一条链接');
  return code;
}

export function decodeLinkCode(code) {
  if (typeof code !== 'string' || !code || code.length > MAX_LINK_CODE_CHARS || !/^[A-Za-z0-9_-]+$/.test(code)) {
    throw new LinkGiftError('这条礼物链接的格式不正确');
  }
  let manifest;
  try {
    const json = strFromU8(unzlibSync(base64UrlToBytes(code)));
    manifest = JSON.parse(json);
  } catch {
    throw new LinkGiftError('这条礼物链接已经损坏，请向发送者重新要一条');
  }
  if (!manifest || manifest.format !== LINK_GIFT_FORMAT) {
    throw new LinkGiftError('这条网址不是星夜礼物的链接');
  }
  if (manifest.version !== LINK_GIFT_VERSION) {
    throw new LinkGiftError('这份礼物的版本和当前页面不一致');
  }
  if (!Array.isArray(manifest.photos)) throw new LinkGiftError('礼物里的回忆列表损坏了');
  if (manifest.photos.length > MAX_LINK_PHOTOS) throw new LinkGiftError('礼物里的回忆数量超出了限制');
  return manifest;
}

function assertAllowedMediaUrl(url) {
  if (typeof url !== 'string' || !url.startsWith(LINK_FILE_BASE)) {
    throw new LinkGiftError('礼物里的媒体地址不受支持');
  }
  return url;
}

async function downloadMedia(url) {
  let response;
  try {
    response = await fetch(assertAllowedMediaUrl(url), { signal: AbortSignal.timeout(180000) });
  } catch (error) {
    if (error instanceof LinkGiftError) throw error;
    throw new LinkGiftError('下载礼物媒体失败，请检查网络后再试');
  }
  if (!response.ok) {
    throw new LinkGiftError(`礼物媒体下载失败（${response.status}）`);
  }
  return {
    bytes: new Uint8Array(await response.arrayBuffer()),
    type: response.headers.get('content-type') || 'application/octet-stream',
  };
}

/** Decode a link fragment and fetch its media into browser-ready records. */
export async function fetchLinkGift(code, { onProgress } = {}) {
  const manifest = decodeLinkCode(code);
  const photos = [];
  const total = manifest.photos.length;
  for (let index = 0; index < total; index += 1) {
    const entry = manifest.photos[index];
    if (!entry || typeof entry !== 'object') throw new LinkGiftError('礼物里的回忆不完整');
    if (onProgress) onProgress(index, total);
    const cover = await downloadMedia(entry.coverUrl);
    const coverType = (entry.coverUrl.match(/\.(png|webp|gif)(?:\?|$)/i)?.[1] === 'png')
      ? 'image/png'
      : (cover.type.startsWith('image/') ? cover.type : 'image/jpeg');
    const src = dataUrlFromBytes(cover.bytes, coverType);
    const kind = entry.kind === 'video' ? 'video' : 'photo';
    let videoBlob = null;
    if (kind === 'video') {
      const video = await downloadMedia(entry.videoUrl);
      const type = entry.videoType || video.type || 'video/mp4';
      videoBlob = new Blob([video.bytes], { type: type.startsWith('video/') ? type : 'video/mp4' });
    }
    const photo = {
      id: typeof entry.id === 'string' && entry.id ? entry.id.slice(0, 100) : `link-photo-${index + 1}`,
      caption: typeof entry.caption === 'string' ? entry.caption.slice(0, 40) : '',
      kind,
      station: Number.isInteger(entry.station) && entry.station >= 0 ? entry.station : 0,
      createdAt: Number.isFinite(entry.createdAt) ? entry.createdAt : Date.now(),
      src,
      videoBlob,
      linkMedia: {
        coverUrl: entry.coverUrl,
        videoUrl: kind === 'video' ? entry.videoUrl : null,
        videoType: kind === 'video' ? (entry.videoType || 'video/mp4') : null,
      },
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
    manifest,
  };
}

export function linkGiftUrl(code, origin = window.location.origin, pathname = window.location.pathname) {
  return `${origin}${pathname}#t=${code}`;
}

export function readLinkCodeFromHash(hash = window.location.hash) {
  try {
    const params = new URLSearchParams(String(hash || '').replace(/^#/, ''));
    return params.get('t') || '';
  } catch {
    return '';
  }
}
