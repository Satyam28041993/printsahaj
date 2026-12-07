#!/usr/bin/env bash
# Copy the PrintSahaj CRM demo (an offline Flutter web build) into the site.
#
# The demo is built in the CRM repo (Satyam28041993/Inpack-CRM, client
# "printsahaj_demo"):
#   scripts/build_web.sh printsahaj_demo      # → build/web, base href /crm/demo/
# Then, from this repo:
#   web/scripts/sync-crm-demo.sh <path-to-crm-repo>/build/web
#
# It lands in web/public/crm/demo/ and ships with the next site deploy as
# printsahaj.com/crm/demo/. The demo has no backend: all data is made up and
# lives in the visitor's browser tab.
set -euo pipefail
SRC="${1:?usage: sync-crm-demo.sh <crm-repo>/build/web}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$HERE/public/crm/demo"

test -f "$SRC/index.html" || { echo "No index.html in $SRC" >&2; exit 1; }
grep -q '<base href="/crm/demo/">' "$SRC/index.html" || {
  echo "Build was not made with base href /crm/demo/ (use client printsahaj_demo)" >&2; exit 1; }

rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$SRC"/. "$DEST"/

# The JS build only loads canvaskit.{js,wasm} and canvaskit/chromium/. The
# skwasm / wimp / webparagraph renderers, debug symbols and source maps are
# never fetched: drop them to keep the upload small.
rm -rf "$DEST/canvaskit/skwasm"* "$DEST/canvaskit/wimp"* "$DEST/canvaskit/webparagraph"
find "$DEST" \( -name '*.symbols' -o -name '*.map' \) -delete
# Empty folders upset the FTP deploy (see .github/workflows/deploy-website.yml).
find "$DEST" -mindepth 1 -type d -empty -delete

du -sh "$DEST"
