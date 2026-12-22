# Image Histogram

Select an image, compute brightness using rounded Rec. 709-weighted sRGB byte values and count 8, 16 or 32 equal-width intensity bins. Fully transparent pixels excluded; other decoded pixels count equally. Accessible bar buttons reveal exact counts and percentages, and JSON exports all bin ranges/counts, dimensions and measured mean. Source image signature checked, limited to 8 MB/4 MP. Invalid choices preserve previous result. `luminance(r,g,b)`, `buildHistogram(rgba,bins)` provide pixel math; `mountImageHistogram(root)` exposes state/destroy and emits `koma-image-histogram`. No upload.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-histogram` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./image-histogram`.
