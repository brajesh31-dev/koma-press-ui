# Image Lightbox

Open either original manga illustration at full fit in a native modal lightbox. Navigate actual images with buttons or arrow keys, inspect dimensions, then close with Escape or the Close button.

Named thumbnail buttons, native modal, descriptive image alternatives and caption, Arrow/Escape and focus restoration. Lightbox opens with a short opacity reveal, disabled by reduced motion.

Serve `index.html` with independent script, CSS and dedicated original WebP assets. Planned install: `npm i @brajesh31-dev/koma-image-lightbox` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./image-lightbox`.

`nextImage(index,delta,length)` cycles valid original image indices. `mountImageLightbox(root)` manages native modal, two independent illustrations, actual decoded dimensions, contained image fit, Arrow/Escape navigation, opener focus and `koma-image-lightbox` events. Original images: moonlit canal and mountain station at dawn. No external images, network submission, or cropping.
