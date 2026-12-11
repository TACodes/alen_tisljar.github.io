#!/usr/bin/env bash
# Adds ?v=<content hash> to the CSS/JS links in index.html, so browsers
# fetch a file again as soon as it changes. Run after editing CSS or JS.
set -euo pipefail
cd "$(dirname "$0")/.."
for f in assets/css/retro.css assets/js/cv-data.js assets/js/sprite.js assets/js/world.js assets/js/scene.js assets/js/game.js; do
  v=$(sha256sum "$f" | cut -c1-8)
  sed -i -E "s#\"$f(\\?v=[0-9a-f]+)?\"#\"$f?v=$v\"#" index.html
done
grep -oE 'assets/(css|js)/[a-z-]+\.(css|js)\?v=[0-9a-f]+' index.html
