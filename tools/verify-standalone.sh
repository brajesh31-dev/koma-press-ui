#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
# These three helper modules are invoked directly by the integrated browser suite.
mapfile -t dirs < <(node --input-type=module -e 'import fs from "node:fs";const p=JSON.parse(fs.readFileSync("package.json"));for(const d of p.files)if(fs.existsSync(d+"/package.json"))console.log(d)')
for d in "${dirs[@]}"; do
 case "$d" in panel-cut|speech-note|station-nav|paper-bookmark|chapter-pagination|ledger-sort|receipt-reveal|night-mode-switch) continue;; esac
 test -f "$d/verify.cjs" || { echo "Missing browser tests: $d"; exit 1; }
 node "$d/verify.cjs"
done
