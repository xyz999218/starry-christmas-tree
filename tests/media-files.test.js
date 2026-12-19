import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_UPLOAD_BYTES,
  MAX_VIDEO_BYTES,
  fileToMedia,
  isImageFile,
  isMediaFile,
  isVideoFile,
} from '../src/image-utils.js';

test('image and video files are recognised by MIME type or extension', () => {
  assert.equal(isImageFile({ name: 'a.jpg', type: 'image/jpeg' }), true);
  assert.equal(isImageFile({ name: 'a.webp', type: '' }), true);
  assert.equal(isVideoFile({ name: 'clip.mp4', type: 'video/mp4' }), true);
  assert.equal(isVideoFile({ name: 'CLIP.MOV', type: '' }), true);
  assert.equal(isMediaFile({ name: 'clip.webm', type: '' }), true);
  assert.equal(isMediaFile({ name: 'notes.txt', type: 'text/plain' }), false);
  assert.equal(isImageFile(null), false);
  assert.equal(isVideoFile(null), false);
});

test('video files have a larger upload limit than still images', () => {
  assert.ok(Number.isFinite(MAX_UPLOAD_BYTES) && MAX_UPLOAD_BYTES > 0);
  assert.ok(Number.isFinite(MAX_VIDEO_BYTES));
  assert.ok(MAX_VIDEO_BYTES > MAX_UPLOAD_BYTES);
});

test('unsupported files are rejected before touching the DOM', async () => {
  await assert.rejects(
    () => fileToMedia({ name: 'notes.txt', type: 'text/plain', size: 12 }),
    /不是图片或视频/,
  );
});
