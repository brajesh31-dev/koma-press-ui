# Image Matte

**Independent Koma Press UI control 114/180** · Actual existing source, not a static component set.

[image-matte.js](image-matte.js) · [image-matte.css](image-matte.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose a PNG/WebP/JPEG source (matching signature, up to 8 MB/16 MP), choose real color picker or paper stock preset, and composite actual source pixels over opaque matte canvas. Download actual JPEG preserving input dimensions; JPEG is lossy and decoded colors may vary slightly from exact preview. Invalid image choices keep the previous copy. No upload or network. `validMatte(value)`, `signature(bytes,mime)`, `compositeOnto(canvas,source,matte)` check and compose actual preview. `mountImageMatte(root)` exposes state/destroy and emits `koma-image-matte`. Bitmap and Blob URLs released on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-matte` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and local `npm pack ./image-matte`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-image-matte` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./image-matte.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./image-matte.js"></script>
```

The source operates on the authored marker `[data-image-matte]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validMatte(value)` | Exported function. See operation notes and the implementation for return values and effects. |
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `compositeOnto(canvas,source,matte)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountImageMatte(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-image-matte`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-image-matte]");
control.addEventListener("koma-image-matte", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountImageMatte` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-image-matte]` | `<section>` | aria-label="Image matte" |
| `[data-file]` | `<input>` | type="file", id="matte-file" |
| `[data-color]` | `<input>` | type="color", id="matte-color" |
| `[data-stock]` | `<button>` | type="button" |
| `[data-matte]` | `<canvas>` | role="img", aria-label="Opaque image composited onto chosen matte" |
| `[data-color-value]` | `<output>` | Authored structural, visual or status marker. |
| `[data-size]` | `<p>` | Authored structural, visual or status marker. |
| `[data-save]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="matte-file"` | file |
| `id="matte-color"` | color |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Composite decoded local PNG/JPEG/WebP pixels over a selected opaque matte. Source acceptance is bounded at eight megabytes and sixteen megapixels. A native color input or palette preset changes the actual background under transparent imagery; a JPEG download has source pixel dimensions.

JPEG encoding is lossy, so the final decoded RGB bytes need not equal the screen preview exactly. The useful invariant is opaque compositing at unchanged dimensions, not byte-for-byte color equality. A failed file replacement should retain the previous valid image; image resources and object URLs are managed locally.

Test a transparent PNG with a saturated matte, an opaque JPEG, a partially transparent edge and an invalid replacement. Reopen the exported JPEG to check dimensions and lack of alpha. Integrate with local file selection; no upload or third-party processing is needed.

## Original artwork and visual state

Original source-demo artwork: [image-matte.webp](image-matte.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await pix(1,1),[244,223,180,255])
assert.deepEqual(await pix(1,1),[255,255,255,255])
assert.deepEqual(await pix(85,78),[28,24,21,255])
assert.deepEqual(await pix(3,3),[170,64,46,255])
assert.deepEqual(await pix(60,60),[0,255,0,255])
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
