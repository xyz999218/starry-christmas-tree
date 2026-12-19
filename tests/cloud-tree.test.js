import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCloudManifest,
  cloudTreeLink,
  createCloudTree,
  estimateDataUrlBytes,
  fetchCloudTree,
  updateCloudTree,
  uploadCloudMedia,
} from '../src/cloud-tree.js';

function fakeBrewPage() {
  const docs = new Map();
  const tokens = new Map();
  let counter = 0;
  async function fakeFetch(input, options = {}) {
    const url = new URL(String(input));
    if (url.host !== 'brewpage.app') return originalFetch(input, options);
    const method = options.method || 'GET';
    const path = url.pathname;
    const headers = options.headers || {};
    const reply = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
    if (method === 'POST' && path === '/api/json') {
      const body = JSON.parse(options.body);
      counter += 1;
      const id = `doc${counter}`;
      const ns = url.searchParams.get('ns') || 'default';
      docs.set(`${ns}/${id}`, body);
      tokens.set(`${ns}/${id}`, `key-${id}`);
      return reply(201, { id, namespace: ns, ownerToken: `key-${id}`, expiresAt: '2099-01-01T00:00:00Z' });
    }
    const match = /^\/api\/json\/([^/]+)\/([^/]+)$/.exec(path);
    if (match) {
      const key = `${match[1]}/${match[2]}`;
      if (method === 'GET') {
        if (!docs.has(key)) return reply(404, { message: 'not found' });
        return reply(200, docs.get(key));
      }
      if (method === 'PUT') {
        if (headers['X-Owner-Token'] !== tokens.get(key)) return reply(403, { message: 'forbidden' });
        docs.set(key, JSON.parse(options.body));
        return reply(200, { id: match[2], namespace: match[1], expiresAt: '2099-01-01T00:00:00Z' });
      }
    }
    return reply(404, { message: 'unknown' });
  }
  const originalFetch = globalThis.fetch;
  globalThis.fetch = fakeFetch;
  return { docs, restore: () => { globalThis.fetch = originalFetch; } };
}

test('online media uploads as small JSON chunks and comes back byte-identical', async () => {
  const backend = fakeBrewPage();
  try {
    const coverBytes = new Uint8Array([0xff, 0xd8, 1, 2, 3, 4, 5]);
    const src = `data:image/jpeg;base64,${Buffer.from(coverBytes).toString('base64')}`;
    const videoBytes = new Uint8Array([10, 20, 30, 40, 250]);
    const media = await uploadCloudMedia({
      src,
      kind: 'video',
      videoBlob: new Blob([videoBytes], { type: 'video/webm' }),
    });
    assert.ok(media.cover.chunks.length >= 1);
    assert.ok(media.video.chunks.length >= 1);
    const photo = {
      id: 'p1',
      caption: '云端回忆',
      kind: 'video',
      station: 2,
      createdAt: 123,
      placement: { angle: 1.1, y: 4.2 },
      cloudMedia: media,
    };
    const manifest = buildCloudManifest({
      photos: [photo],
      stationCount: 5,
      meta: { title: '星夜', to: '小星', from: '阿遥', message: '圣诞快乐' },
      revision: 1,
    });
    const cloud = await createCloudTree(manifest);
    assert.equal(cloud.ns, 'starrytree');
    assert.ok(cloud.key);
    assert.equal(cloud.revision, 1);
    const fetched = await fetchCloudTree(cloud.ns, cloud.id);
    assert.equal(fetched.photos.length, 1);
    assert.equal(fetched.photos[0].caption, '云端回忆');
    assert.equal(fetched.photos[0].src, src);
    assert.equal(fetched.photos[0].placement.angle, 1.1);
    assert.equal(fetched.photos[0].placement.y, 4.2);
    assert.deepEqual(new Uint8Array(await fetched.photos[0].videoBlob.arrayBuffer()), videoBytes);
    assert.equal(fetched.meta.message, '圣诞快乐');
    assert.equal(fetched.stationCount, 5);

    const update = buildCloudManifest({
      photos: [photo],
      stationCount: 5,
      meta: { title: '更新后的星夜' },
      revision: 2,
      expiresAt: '2099-01-01T00:00:00Z',
    });
    const updated = await updateCloudTree(cloud, update);
    assert.equal(updated.revision, 2);
    const fetchedAgain = await fetchCloudTree(cloud.ns, cloud.id);
    assert.equal(fetchedAgain.revision, 2);
    assert.equal(fetchedAgain.meta.title, '更新后的星夜');
  } finally {
    backend.restore();
  }
});

test('cloud links carry the edit key in the fragment and omit it for read-only links', () => {
  const base = { ns: 'starrytree', id: 'AbC123' };
  const editable = cloudTreeLink({ ...base, key: 'secret key' }, 'https://example.test', '/tree/');
  assert.equal(editable, 'https://example.test/tree/?tree=starrytree%2FAbC123#k=secret%20key');
  const readonly = cloudTreeLink({ ...base, key: '' }, 'https://example.test', '/tree/');
  assert.equal(readonly, 'https://example.test/tree/?tree=starrytree%2FAbC123');
});

test('media byte estimation matches base64 decoding', () => {
  const bytes = new Uint8Array([1, 2, 3, 4, 5, 6, 7]);
  const src = `data:image/png;base64,${Buffer.from(bytes).toString('base64')}`;
  assert.equal(estimateDataUrlBytes(src), bytes.length);
  assert.equal(estimateDataUrlBytes('not a data url'), 0);
});
