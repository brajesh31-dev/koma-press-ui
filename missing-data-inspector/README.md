# Missing Data Inspector

Inspect actual JSON proof records for absent fields, null values, blank strings, zero, false and present values. Filter the cells without confusing valid zero or false with missing data.

Labeled editor, explicit state labels, header cells and summary counts; invalid data clears stale results. Result rows fade on filter or input changes; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-missing-data-inspector` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./missing-data-inspector`.

`classifyCell(record, field)` distinguishes absent, null, blank, zero, false and other present. `inspectRecords(text)` validates scalar inspected fields and returns cell list, counts and missing total. `mountMissingInspector(root)` exposes copied state/destroy and `koma-missing-inspector` events. Literal input renders as text, never markup.
