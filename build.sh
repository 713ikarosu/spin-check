#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

PASSWORD="${1:-${STATICRYPT_PASSWORD:-}}"
if [ -z "$PASSWORD" ]; then
  echo "Usage: $0 <password>" >&2
  echo "       STATICRYPT_PASSWORD=<password> $0" >&2
  exit 1
fi

echo "[1/3] Inlining CSS/JS into a single HTML..."
INLINED_PATH=$(node build.js)

echo "[2/3] Encrypting with StatiCrypt..."
npx --yes staticrypt "$INLINED_PATH" \
  -p "$PASSWORD" \
  -d docs \
  --short \
  --template-title "SPIN セルフチェック" \
  --template-instructions "限定公開のためパスワードが必要です。" \
  --template-button "解錠" \
  --template-placeholder "パスワード" \
  --template-error "パスワードが違います" \
  --template-remember "このブラウザで記憶する" \
  --template-color-primary "#4f46e5" \
  --template-color-secondary "#eef2ff" \
  > /dev/null

echo "[3/3] Cleaning up..."
rm -rf .build

echo
echo "OK -> docs/index.html"
