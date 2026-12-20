import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  worker: {
    // MediaPipe's WASM glue uses importScripts(), so the gesture worker must
    // be a classic worker. Keep its dependencies bundled into one IIFE.
    format: 'iife',
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
