# FormData Review

Edit a local demo form (title, bounded quantity, repeated checkbox options, priority radio, note). Review reads actual ordered native FormData, retaining repeated names and excluding unchecked, disabled and unnamed fields. Values appear as literal text using DOM textContent. Invalid native fields prevent review; changing a form invalidates any previously reviewed output. Download JSON preserves the exact ordered name/value pairs. `orderedEntries(formData)` serializes string entries and file metadata if supplied; `mountFormdataReview(root)` exposes state/destroy and emits `koma-formdata-review`. No submission, uploads or storage.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-formdata-review` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./formdata-review`.
