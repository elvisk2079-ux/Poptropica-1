#!/bin/sh
# Rebuild everything: packs/u<unit>-<n>-<name>.js -> ../u<unit>/<name>.html, then the main page.
# New picture names -> first run  python3 engine/icons.py <path to Noto icons.json>  (npm pack @iconify-json/noto)
set -e
cd "$(dirname "$0")"
for f in packs/*.js; do
  n=$(basename "$f" .js); u=$(echo "$n" | sed 's/^u\([0-9]*\)-.*/\1/'); name=$(echo "$n" | sed 's/^u[0-9]*-[0-9]*-//')
  mkdir -p ../u$u; python3 engine/build.py "$f" "../u$u/$name.html"
done
python3 hub.py
