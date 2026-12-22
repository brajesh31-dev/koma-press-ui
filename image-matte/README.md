# Image Matte

Choose a PNG/WebP/JPEG source (matching signature, up to 8 MB/16 MP), choose real color picker or paper stock preset, and composite actual source pixels over opaque matte canvas. Download actual JPEG preserving input dimensions; JPEG is lossy and decoded colors may vary slightly from exact preview. Invalid image choices keep the previous copy. No upload or network. `validMatte(value)`, `signature(bytes,mime)`, `compositeOnto(canvas,source,matte)` check and compose actual preview. `mountImageMatte(root)` exposes state/destroy and emits `koma-image-matte`. Bitmap and Blob URLs released on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-matte` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and local `npm pack ./image-matte`.
