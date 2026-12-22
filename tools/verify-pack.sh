#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
mkdir -p "$temp/archives" "$temp/consumer"
export npm_config_cache="$temp/cache"
(cd "$root/panel-cut"; npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$root"; npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$temp/consumer"; echo '{"private":true}' > package.json; npm install --ignore-scripts --offline --no-audit --no-fund "$temp/archives/"*.tgz)
for file in index.html panel-cut.js panel-cut.css arrival.webp turn.webp horizon.webp; do
 cmp "$root/panel-cut/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-panel-cut/$file"
 cmp "$root/panel-cut/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-press-ui/panel-cut/$file"
done
