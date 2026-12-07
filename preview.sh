#!/usr/bin/env sh
# Local preview — GitHub Pages serves .wasm as application/wasm, and so does
# Python's http.server on a recent Python. Open http://localhost:8080/
cd "$(dirname "$0")" || exit 1
exec python3 -m http.server "${1:-8080}"
