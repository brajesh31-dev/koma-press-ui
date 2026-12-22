# Pixel Sampler

Decode a local PNG, JPEG or WebP and read actual canvas RGBA bytes at any coordinate. Click the image, use arrow keys (one pixel), enter numeric X/Y or select center. RGB hex and byte alpha are displayed separately; fully transparent pixels may have RGB cleared by decoding/compositing. File signature and 8 MB/16 MP limits protect local handling; invalid file retains previous image. No uploads. `pixelAt(rgba,width,height,x,y)` indexes RGBA bytes; `colorHex(rgba)` formats RGB hex; `mountPixelSampler(root)` exposes state/destroy and emits `koma-pixel-sampler`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-pixel-sampler` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./pixel-sampler`.
