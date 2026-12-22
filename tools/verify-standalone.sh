#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
# Integrated helper modules are invoked directly by the root browser suite.
mapfile -t dirs < <(node --input-type=module -e 'import fs from "node:fs";const p=JSON.parse(fs.readFileSync("package.json"));for(const d of p.files)if(fs.existsSync(d+"/package.json"))console.log(d)')
shard="${KOMA_SHARD_INDEX:-0}"
count="${KOMA_SHARD_COUNT:-1}"
[[ "$shard" =~ ^[0-9]+$ && "$count" =~ ^[1-9][0-9]*$ && "$shard" -lt "$count" ]]
serial=0
for d in "${dirs[@]}"; do
 case "$d" in panel-cut|speech-note|station-nav|paper-bookmark|chapter-pagination|ledger-sort|receipt-reveal|night-mode-switch|draft-history|ink-progress-steps) continue;; esac
 if (( serial++ % count != shard )); then continue; fi
 test -f "$d/verify.cjs" || { echo "Missing browser tests: $d"; exit 1; }
 node "$d/verify.cjs"
done
