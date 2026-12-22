# Dataset Diff Table

Compare two editable sets of keyed editorial records. Added, removed, changed and unchanged records are computed from their actual values.

Labeled inputs, real table with headers and status text; change classes never depend on color alone. Changing result rows fade briefly; reduced motion removes animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-dataset-diff-table` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./dataset-diff-table`.

`parseRecords(text)` validates up to 30 unique keyed records with id, title and positive pages; `diffRecords(before,after)` compares title/pages by key and returns previous/next and change. `mountDatasetDiff(root)` exposes a copied state, destroy method and `koma-dataset-diff` events. Values render as text, never markup.
