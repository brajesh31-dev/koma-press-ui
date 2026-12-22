#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
mkdir -p "$temp/archives" "$temp/consumer"
export npm_config_cache="$temp/cache"
mapfile -t dirs < <(cd "$root"; node --input-type=module -e 'import fs from "node:fs";const p=JSON.parse(fs.readFileSync("package.json"));for(const d of p.files)if(fs.existsSync(d+"/package.json"))console.log(d)')
for d in "${dirs[@]}"; do (cd "$root/$d";npm pack --ignore-scripts --pack-destination "$temp/archives" --silent); done
(cd "$root";npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$temp/consumer";echo '{"private":true}' > package.json;npm install --ignore-scripts --offline --no-audit --no-fund "$temp/archives/"*.tgz)
for d in "${dirs[@]}"; do
  name="$(node -p "require('$root/$d/package.json').name")"
  while IFS= read -r -d '' asset; do
    rel="${asset#"$root/$d/"}"
    cmp "$asset" "$temp/consumer/node_modules/$name/$rel"
    cmp "$asset" "$temp/consumer/node_modules/@brajesh31-dev/koma-press-ui/$d/$rel"
  done < <(find "$root/$d" -maxdepth 1 -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.webp' \) -print0)
done
for f in index.html gallery.js; do cmp "$root/$f" "$temp/consumer/node_modules/@brajesh31-dev/koma-press-ui/$f"; done
echo "Verified ${#dirs[@]} independent archives and full-kit install."
