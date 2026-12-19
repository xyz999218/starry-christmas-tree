import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LINK_FILE_BASE,
  buildLinkManifest,
  decodeLinkCode,
  encodeLinkCode,
  fetchLinkGift,
  linkGiftUrl,
  readLinkCodeFromHash,
} from '../src/link-gift.js';

function sampleManifest() {
  return buildLinkManifest({
    stationCount: 6,
    meta: { title: '给你的星夜', to: '小星', from: '阿遥', message: '圣诞快乐' },
    photos: [
      {
        id: 'photo-1',
        caption: '初雪',
        kind: 'photo',
        station: 1,
        createdAt: 111,
        placement: { angle: 0.83, y: 5.35 },
        linkMedia: { coverUrl: `${LINK_FILE_BASE}cover1`, videoUrl: null, videoType: null },
      },
      {
        id: 'video-1',
        caption: '笑声',
        kind: 'video',
        station: 3,
        createdAt: 222,
        linkMedia: { coverUrl: `${LINK_FILE_BASE}cover2`, videoUrl: `${LINK_FILE_BASE}video2`, videoType: 'video/webm' },
      },
    ],
  });
}

test('a gift link compresses the whole manifest into a URL-safe fragment and decodes again', () => {
  const manifest = sampleManifest();
  const code = encodeLinkCode(manifest);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.ok(code.length < JSON.stringify(manifest).length);
  const decoded = decodeLinkCode(code);
  assert.equal(decoded.format, manifest.format);
  assert.equal(decoded.gift.to, '小星');
  assert.equal(decoded.stationCount, 6);
  assert.equal(decoded.photos.length, 2);
  assert.equal(decoded.photos[0].placement.y, 5.35);
  assert.equal(decoded.photos[1].kind, 'video');
  assert.equal(decoded.photos[1].videoUrl, `${LINK_FILE_BASE}video2`);
});

test('link URLs carry the compressed manifest after the hash and parse back', () => {
  const code = encodeLinkCode(sampleManifest());
  const url = linkGiftUrl(code, 'https://example.test', '/starry-christmas-tree/');
  assert.ok(url.startsWith('https://example.test/starry-christmas-tree/#t='));
  assert.equal(readLinkCodeFromHash(url.slice(url.indexOf('#'))), code);
  assert.equal(readLinkCodeFromHash('#foo=bar'), '');
});

test('broken or non-gift fragments are rejected', () => {
  assert.throws(() => decodeLinkCode('abc'), /损坏|格式/);
  assert.throws(() => decodeLinkCode(''), /格式/);
  assert.throws(() => decodeLinkCode('!!!'), /格式/);
});

test('fetching a link gift restores cover images, a playable video blob and placement', async () => {
  const manifest = sampleManifest();
  const code = encodeLinkCode(manifest);
  const cover1 = new Uint8Array([0xff, 0xd8, 1, 2, 3]);
  const cover2 = new Uint8Array([0xff, 0xd8, 4, 5, 6]);
  const video = new Uint8Array([10, 20, 30, 40, 250]);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const path = String(url).slice(LINK_FILE_BASE.length);
    if (path === 'cover1') return new Response(cover1, { headers: { 'content-type': 'image/jpeg' } });
    if (path === 'cover2') return new Response(cover2, { headers: { 'content-type': 'image/jpeg' } });
    if (path === 'video2') return new Response(video, { headers: { 'content-type': 'video/webm' } });
    return new Response('missing', { status: 404 });
  };
  try {
    const gift = await fetchLinkGift(code);
    assert.equal(gift.meta.from, '阿遥');
    assert.equal(gift.photos.length, 2);
    assert.equal(gift.photos[0].placement.angle, 0.83);
    assert.equal(gift.photos[0].placement.y, 5.35);
    assert.equal(gift.photos[0].kind, 'photo');
    assert.equal(gift.photos[0].src, `data:image/jpeg;base64,${Buffer.from(cover1).toString('base64')}`);
    assert.equal(gift.photos[1].kind, 'video');
    assert.equal(gift.photos[1].videoBlob.type, 'video/webm');
    assert.deepEqual(new Uint8Array(await gift.photos[1].videoBlob.arrayBuffer()), video);
    assert.equal(gift.photos[1].linkMedia.coverUrl, `${LINK_FILE_BASE}cover2`);
    assert.equal(gift.photos[1].linkMedia.videoUrl, `${LINK_FILE_BASE}video2`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
