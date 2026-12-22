# Palette Extractor

Decode a local PNG/JPEG/WebP (valid signature, 8 MB/16 MP limits), downsample to at most 128×128 preserving aspect ratio with nearest-neighbor, then quantize RGB into 16-step buckets. Ignore alpha=0 pixels and count all other samples equally; rank by frequency, tie-break by bucket index and use actual averaged RGB. Choose 3–8 groups, show hex/count/percentage and download the measured JSON. It is an approximate palette of sampled pixels, not exact full-image frequencies; only local bytes are handled. `extractPalette(rgba,limit)` returns considered/total and color records; `mountPaletteExtractor(root)` exposes state/destroy and emits `koma-palette-extractor`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-palette-extractor` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./palette-extractor`.
