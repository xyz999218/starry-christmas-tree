#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

PORT="${1:-4173}"

if ! command -v node >/dev/null 2>&1; then
  echo "找不到 Node.js。请先安装 Node.js 20 或更新版本：https://nodejs.org/"
  exit 1
fi

if [ ! -f "dist/index.html" ]; then
  echo "找不到 dist/index.html，请先运行：pnpm install && pnpm run build"
  exit 1
fi

echo "星夜圣诞树：http://127.0.0.1:${PORT}"
node server.mjs "${PORT}" dist
