# Duplicate List Checker

Paste a line-separated list and group actual equal values. Toggle case or edge-whitespace normalization and switch between duplicate groups and all groups.

Labeled textarea, native checkboxes, text counts and table with actual line numbers. Matched rows fade briefly after changes; reduced motion removes animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-duplicate-list-checker` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./duplicate-list-checker`.

`groupDuplicates(text,options)` groups actual normalized lines with original strings and 1-based line numbers, reporting total, unique, duplicate group and extra entry counts. `mountDuplicateChecker(root)` exposes copied state/destroy and `koma-duplicate-list` events with counts, no source text.
