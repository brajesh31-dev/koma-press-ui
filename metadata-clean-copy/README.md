# Metadata-Clean Copy

Decode valid PNG, JPEG or WebP locally (8 MB/16 MP limit), draw real pixels and encode a fresh PNG. Compare dimensions, byte sizes and measured tEXt/zTXt/iTXt/eXIf PNG chunk type counts; metadata values are not inspected, and JPEG/WebP source metadata is not measured. Identifying image pixels and other ancillary chunks may remain. This is not an anonymity or complete metadata-removal guarantee. `validSignature(bytes,mime)`, `countPngTextExif(bytes)` and `addExampleTextChunk(png)` support local measurement and example creation. `mountCleanCopy(root)` exposes state/destroy and emits `koma-clean-copy`. No uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-metadata-clean-copy` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./metadata-clean-copy`.
