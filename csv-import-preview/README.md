# CSV Import Preview

Paste CSV or choose a local file, parse quoted and multiline cells, and preview real columns and records. Invalid quoting or unequal column counts are rejected.

Labeled paste and file controls, explicit parse errors and accessible preview table. Valid result rows fade in briefly; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-csv-import-preview` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./csv-import-preview`.

`parseCSV(source)` handles UTF-8 BOM, LF/CRLF, escaped quotes, embedded line breaks and exact column counts, returning header/rows or an error. `mountCSVImport(root)` exposes copied state/destroy and `koma-csv-import` events. Files are read locally with a 64 KiB cap; their raw line endings are parsed before textarea normalization. Cell contents render as literal text.
