import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GIFT_EXTENSION,
  GIFT_FORMAT,
  createGiftPackage,
  parseGiftPackage,
  suggestedGiftFilename,
} from '../src/gift-package.js';

const photoSrc = `data:image/jpeg;base64,${Buffer.from([0xff, 0xd8, 0xff, 0xd9, 1, 2, 3]).toString('base64')}`;

test('a gift package round-trips photos, videos, placement and greeting', async () => {
  const videoBytes = new Uint8Array([0, 1, 2, 3, 250, 251, 252, 253]);
  const archive = createGiftPackage({
    stationCount: 5,
    meta: { title: '给你的星夜', to: '小星', from: '我', message: '圣诞快乐' },
    videoBytes: new Map([['video-1', { bytes: videoBytes, type: 'video/webm' }]]),
    photos: [
      {
        id: 'photo-1',
        caption: '初雪',
        kind: 'photo',
        station: 2,
        createdAt: 111,
        src: photoSrc,
        placement: { angle: 1.2, y: 4.6 },
      },
      {
        id: 'video-1',
        caption: '笑声',
        kind: 'video',
        station: 3,
        createdAt: 222,
        src: photoSrc,
        placement: { angle: -0.4, y: 3.1 },
      },
    ],
  });
  assert.ok(archive instanceof Uint8Array);
  assert.ok(archive.byteLength > 0);
  const gift = parseGiftPackage(archive);
  assert.equal(gift.stationCount, 5);
  assert.deepEqual(gift.meta, { title: '给你的星夜', to: '小星', from: '我', message: '圣诞快乐' });
  assert.equal(gift.photos.length, 2);
  assert.equal(gift.photos[0].id, 'photo-1');
  assert.equal(gift.photos[0].caption, '初雪');
  assert.equal(gift.photos[0].src, photoSrc);
  assert.equal(gift.photos[0].kind, 'photo');
  assert.equal(gift.photos[0].placement.angle, 1.2);
  assert.equal(gift.photos[0].placement.y, 4.6);
  assert.equal(gift.photos[1].kind, 'video');
  assert.equal(gift.photos[1].videoBlob.type, 'video/webm');
  assert.deepEqual(new Uint8Array(await gift.photos[1].videoBlob.arrayBuffer()), videoBytes);
  assert.equal(gift.photos[1].src, photoSrc);
});

test('gift packages include the manifest format and reject unrelated files', () => {
  const archive = createGiftPackage({ photos: [], stationCount: 4, meta: { title: '空树' } });
  const gift = parseGiftPackage(archive);
  assert.equal(gift.photos.length, 0);
  assert.equal(gift.meta.title, '空树');
  assert.throws(() => parseGiftPackage(new TextEncoder().encode('not a zip')), /有效的星夜礼物/);
  assert.throws(() => parseGiftPackage(new Uint8Array()), /空的/);
  assert.equal(GIFT_FORMAT, 'starry-christmas-gift');
});

test('packing a video without its original bytes fails instead of silently losing it', () => {
  assert.throws(() => createGiftPackage({
    photos: [{ id: 'v', caption: '视频', kind: 'video', src: photoSrc, station: 0 }],
    stationCount: 4,
  }), /没有找到原文件/);
});

test('gift filenames are descriptive, safe and keep the gift extension', () => {
  const name = suggestedGiftFilename({ to: '小星<>', title: '给你的:星夜?' });
  assert.ok(name.startsWith('给小星-'));
  assert.ok(name.endsWith(GIFT_EXTENSION));
  assert.ok(!/[<>:"/\\|?*]/.test(name));
  assert.match(suggestedGiftFilename({}), /星夜礼物-\d{4}-\d{2}-\d{2}\.xmasgift$/);
});
