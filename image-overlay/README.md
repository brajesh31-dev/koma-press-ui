# Image Overlay

**Independent Koma Press UI control 119/180** · Actual existing source, not a static component set.

[image-overlay.js](image-overlay.js) · [image-overlay.css](image-overlay.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose independently decoded base and overlay PNG/JPEG/WebP files (signature checked, up to 8 MB/4 MP each). The overlay is aspect-fitted centered over base dimensions. Native range sets actual Canvas source-over globalAlpha from 0–100%; PNG export is the composed pixels with base width/height. File errors retain previous valid image. No upload. `compositeOverlay(canvas,base,top,opacity)` performs real local composition; `mountImageOverlay(root)` exposes state/destroy and emits `koma-image-overlay`. Bitmaps and Blob URLs are released.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-overlay` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./image-overlay`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-image-overlay` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./image-overlay.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./image-overlay.js"></script>
```

The source operates on the authored marker `[data-image-overlay]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `compositeOverlay(canvas,base,top,opacity)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountImageOverlay(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-image-overlay`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-image-overlay]");
control.addEventListener("koma-image-overlay", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountImageOverlay` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-image-overlay]` | `<section>` | aria-label="Image overlay" |
| `[data-base]` | `<input>` | type="file", id="overlay-base" |
| `[data-top]` | `<input>` | type="file", id="overlay-top" |
| `[data-output]` | `<canvas>` | role="img", aria-label="Actual two-image alpha composite" |
| `[data-size]` | `<p>` | Authored structural, visual or status marker. |
| `[data-opacity-out]` | `<output>` | Authored structural, visual or status marker. |
| `[data-opacity]` | `<input>` | type="range", id="overlay-opacity", min="0", max="100", step="1" |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="overlay-base"` | file |
| `id="overlay-top"` | file |
| `id="overlay-opacity"` | range, min=0, max=100, step=1 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Select two independent local input images, with each bounded to eight megabytes and four megapixels. The base establishes the output canvas dimensions. The top image is centered with aspect fit, then composed source-over under the selected opacity from zero to one hundred percent.

A consumer should model the two image inputs separately: replacing the overlay does not replace the base dimensions. Zero opacity should produce the base appearance alone; at full opacity the overlay still obeys its authored alpha and fit. The resulting PNG is a local composition, not an upload or remote mutation.

Try differently shaped base and overlay images, opacity endpoints and a middle value, and a failed replacement of either side. Inspect output dimensions and representative composition pixels, and confirm that changing the base recalculates alignment instead of retaining old coordinates.

## Original artwork and visual state

Original source-demo artwork: [image-overlay.webp](image-overlay.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await pixel(0,0),[255,0,0,255])
assert.deepEqual(await pixel(3,1),[255,0,0,255])
assert.deepEqual(await pixel(3,1),[0,0,255,255])
assert.equal(bytes.readUInt32BE(16),8)
assert.equal(bytes.readUInt32BE(20),4)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
