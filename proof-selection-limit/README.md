# Proof Selection Limit

Choose one to three of six native named proof checkboxes. A fourth choice is rejected immediately without changing prior checked values, and a readable status explains capacity. User can remove any choice and add another. Zero choices disable local review; reviewed values preserve actual named FormData order. Clear/reset restore empty/default values. This is a quota selection, not a bulk checklist, radio card or transfer list. `canSelect(currentCount,limit)` validates remaining capacity; `mountProofLimit(root)` exposes state/destroy and emits `koma-proof-limit`. No storage or submission.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-proof-selection-limit` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./proof-selection-limit`.
