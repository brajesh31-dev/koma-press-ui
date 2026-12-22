# Export Filename

Edit a local export label and choose its .txt, .md or .json extension independently. The preview shows the actual NFC-normalized filename and complete sample content. Download creates a matching Blob in the browser; no file path, permission or network request is needed.

## Integration

Import export-filename.js, load export-filename.css, and render `<koma-export-filename basename="koma-proof" extension="txt"></koma-export-filename>`. The component downloads the built-in proof in the chosen format. Use `validateExportFilename(base, extension)` independently for your own content; it returns a normalized filename or a descriptive error. No hidden control characters, path separators, Windows-reserved device names, leading/trailing spaces or periods, or names over 255 UTF-8 bytes are allowed. Internal periods are allowed and do not determine the chosen extension.

Edits are validated as you type and valid transactions are recorded on leaving the filename field or selecting a different extension. Undo restores the previous valid label or discards an invalid draft. Reset returns to the initial sample and clears undo history. The `.filename` property exposes the current valid preview and is null for an invalid draft. The confirmation describes a download request, not a guaranteed save to disk.

## Original artwork and verification

`binder-label-press.webp` (1380 × 600) depicts a fictional label press and bound paper jackets. It accompanies the actual portable filename validation and downloadable content; run the normal verifier for behavior and artwork. `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate. Planned package @brajesh31-dev/koma-export-filename. No npm publication.
