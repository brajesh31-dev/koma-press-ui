# List Grouping

Group actual proof records by paper stock, stage or editor. Expand or collapse groups, and see the exact membership and record counts without dropping entries.

Native select and details/summary, actual membership counts, expand/collapse group controls. Group disclosures use native open state without motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-list-grouping` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./list-grouping`.

`groupRecords(records,key)` builds ordered groups by stock, stage or editor, retaining every record. `mountListGrouping(root)` exposes copied state/destroy and `koma-list-grouping` events. Native details show/hide actual group membership; expand/collapse preserves all records.
