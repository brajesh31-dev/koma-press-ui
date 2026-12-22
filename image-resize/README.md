# Image Resize

Choose width/height as whole pixels 1–1024 and contain (aspect-preserving transparent margins) or stretch mode. The actual canvas output has exact selected dimensions. PNG export contains these real pixels, not a screenshot or metadata-only change. Local PNG, JPEG and WebP files are signature checked and limited to 8 MB/16 MP. Invalid dimensions and rejected files preserve prior valid output. `validImageSize(w,h)` and `resizeRect(sw,sh,w,h,mode)` implement actual geometry. `mountImageResize(root)` exposes state/destroy and emits `koma-image-resize`. URLs revoked and image bitmaps closed on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-resize` (not staged or published). Verify via `node verify.cjs` and local `npm pack ./image-resize`.
