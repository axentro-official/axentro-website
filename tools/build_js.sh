#!/bin/sh
# Minify the readable sources in tools/js-src into assets/js (what the site serves).
set -e
cd "$(dirname "$0")/.."
ESBUILD=${ESBUILD:-esbuild}
for f in tools/js-src/*.js; do
  n=$(basename "$f")
  $ESBUILD "$f" --minify --target=es2017 --legal-comments=none --log-level=warning --outfile="assets/js/$n"
done
echo "built $(ls tools/js-src/*.js | wc -l) files"
