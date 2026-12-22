# Image Overlay

Choose independently decoded base and overlay PNG/JPEG/WebP files (signature checked, up to 8 MB/4 MP each). The overlay is aspect-fitted centered over base dimensions. Native range sets actual Canvas source-over globalAlpha from 0–100%; PNG export is the composed pixels with base width/height. File errors retain previous valid image. No upload. `compositeOverlay(canvas,base,top,opacity)` performs real local composition; `mountImageOverlay(root)` exposes state/destroy and emits `koma-image-overlay`. Bitmaps and Blob URLs are released.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-overlay` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./image-overlay`.
