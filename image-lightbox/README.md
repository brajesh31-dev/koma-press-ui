# Image Lightbox

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/image-lightbox/) · [Local demo](index.html) · [Runtime](image-lightbox.js) · [Styles](image-lightbox.css) · [Verification](verify.cjs)

Open either original manga illustration at full fit in a native modal lightbox. Navigate actual images with buttons or arrow keys, inspect dimensions, then close with Escape or the Close button.

## Developer contract

Named thumbnail buttons, native modal, descriptive image alternatives and caption, Arrow/Escape and focus restoration. Lightbox opens with a short opacity reveal, disabled by reduced motion.

`nextImage(index,delta,length)` cycles valid original image indices. `mountImageLightbox(root)` manages native modal, two independent illustrations, actual decoded dimensions, contained image fit, Arrow/Escape navigation, opener focus and `koma-image-lightbox` events. Original images: moonlit canal and mountain station at dawn. No external images, network submission, or cropping.

### Actual public exports

- `const IMAGES=Object.freeze([Object.freeze…)`
- `function nextImage(index,delta,length=IMAGES.length)`
- `mountImageLightbox(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-image-lightbox` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,index,title:item.title}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-image-lightbox`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/image-lightbox/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountImageLightbox} from './image-lightbox.js';
// Use the complete, unchanged div class="intro" data-lightbox-intro markup from index.html.
const root = document.querySelector("[data-lightbox-intro]");
if (root) {
  const control = mountImageLightbox(root);
  root.addEventListener('koma-image-lightbox', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<div class="intro" data-lightbox-intro>`. Selected native controls from its actual markup:

- `<button type="button" data-image="0" aria-label="Open Moonlit canal">`
- `<button type="button" data-image="1" aria-label="Open Mountain station">`
- `<dialog data-dialog aria-labelledby="lightbox-title">`
- `<button data-close type="button" aria-label="Close lightbox" autofocus>`
- `<button data-prev type="button">`
- `<button data-next type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Open original illustration, next/previous cycles between 2 items; nextImage(0,−1)=1, nextImage(1,1)=0, invalid index2→null. Inspect actual decoded natural dimensions.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{nextImage,IMAGES}=await import('./image-lightbox.js');assert.equal(nextImage(0,-1),1);assert.equal(nextImage(1,1),0);assert.equal(nextImage(2,1),null);assert.equal(IMAGES.length,2);
```

## Accessibility, troubleshooting and safety

Escape closes native modal and restores opener, Arrow navigation while open; image fits container rather than cropping. If decode fails check actual local asset exists; code-only archive may not include visual demo.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Original source gallery imagery preserved under existing notices; no external images, download or artwork redistribution through code-only package.

## Verification

```sh
cd image-lightbox
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
