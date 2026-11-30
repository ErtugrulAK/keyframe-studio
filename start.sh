#!/bin/sh
# macOS / Linux: needs Node.js 18 or newer (https://nodejs.org).
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js 18 or newer is needed: https://nodejs.org"
  exit 1
fi
exec node server.mjs --open "$@"
