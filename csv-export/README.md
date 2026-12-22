# CSV Export

Edit actual print records and generate matching UTF-8 CSV bytes. Preview the exact serialized content, then download it with a real CSV file.

Native input labels, explicit spreadsheet formula protection, exact textual preview and keyboard-accessible download. Preview refreshes with edited data; no nonessential motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-csv-export` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./csv-export`.

`quoteCSV(value)` escapes comma/quotes/newlines; `protectFormula(value)` prefixes formula-like text; `serializeCSV(records, protect)` returns exact CSV and protection count. `mountCSVExport(root)` exposes copied state/destroy and `koma-csv-export` events. Default formula protection reduces spreadsheet formula risks but does not guarantee safe behavior in every spreadsheet; raw output is explicitly labeled. Download bytes are tested against the preview.
