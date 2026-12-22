#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
mkdir -p "$temp/archives" "$temp/consumer"
export npm_config_cache="$temp/cache"
(cd "$root/panel-cut"; npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$root/speech-note"; npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$root"; npm pack --ignore-scripts --pack-destination "$temp/archives" --silent)
(cd "$temp/consumer"; echo '{"private":true}' > package.json; npm install --ignore-scripts --offline --no-audit --no-fund "$temp/archives/"*.tgz)
for file in index.html panel-cut.js panel-cut.css arrival.webp turn.webp horizon.webp; do
 cmp "$root/panel-cut/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-panel-cut/$file"
 cmp "$root/panel-cut/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-press-ui/panel-cut/$file"
done

for file in index.html speech-note.js speech-note.css ink-studio.webp; do
 cmp "$root/speech-note/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-speech-note/$file"
 cmp "$root/speech-note/$file" "$temp/consumer/node_modules/@brajesh31-dev/koma-press-ui/speech-note/$file"
done
