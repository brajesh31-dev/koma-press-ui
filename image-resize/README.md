# Image Resize

**Independent Koma Press UI control 117/180** · Actual existing source, not a static component set.

[image-resize.js](image-resize.js) · [image-resize.css](image-resize.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose width/height as whole pixels 1–1024 and contain (aspect-preserving transparent margins) or stretch mode. The actual canvas output has exact selected dimensions. PNG export contains these real pixels, not a screenshot or metadata-only change. Local PNG, JPEG and WebP files are signature checked and limited to 8 MB/16 MP. Invalid dimensions and rejected files preserve prior valid output. `validImageSize(w,h)` and `resizeRect(sw,sh,w,h,mode)` implement actual geometry. `mountImageResize(root)` exposes state/destroy and emits `koma-image-resize`. URLs revoked and image bitmaps closed on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-resize` (not staged or published). Verify via `node verify.cjs` and local `npm pack ./image-resize`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-image-resize` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./image-resize.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./image-resize.js"></script>
```

The source operates on the authored marker `[data-image-resize]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validImageSize(w,h)` | Exported function. See operation notes and the implementation for return values and effects. |
| `resizeRect(sw,sh,w,h,mode)` | Exported function. See operation notes and the implementation for return values and effects. |
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountImageResize(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-image-resize`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-image-resize]");
control.addEventListener("koma-image-resize", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountImageResize` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-image-resize]` | `<section>` | aria-label="Image resize" |
| `[data-file]` | `<input>` | type="file", id="resize-file" |
| `[data-resize-form]` | `<form>` | Authored structural, visual or status marker. |
| `[data-width]` | `<input>` | type="number", id="resize-width", min="1", max="1024", step="1", required |
| `[data-height]` | `<input>` | type="number", id="resize-height", min="1", max="1024", step="1", required |
| `[data-mode]` | `<select>` | id="resize-fit" |
| `[data-result]` | `<canvas>` | role="img", aria-label="Actual resized image output" |
| `[data-source-size]` | `<p>` | Authored structural, visual or status marker. |
| `[data-output-size]` | `<output>` | Authored structural, visual or status marker. |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="resize-file"` | file |
| `id="resize-width"` | number, min=1, max=1024, step=1, required |
| `id="resize-height"` | number, min=1, max=1024, step=1, required |
| `id="resize-fit"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The resize operation uses an accepted local source within eight megabytes and sixteen megapixels. Exact target width and height must be whole numbers from 1 through 1024. Contain mode fits source aspect ratio with transparent margins; stretch mode fills the target rectangle using independent axis scaling.

Use requested target width and height as the output dimensions, distinct from the source dimensions and fitted rectangle. The PNG is an actual locally generated raster of the requested size. Invalid inputs should preserve the previous valid result rather than silently coercing values into an unintended resize.

Test a wide source into a square target in both modes, dimensions 1 and 1024, fractional or out-of-range numeric input, and an invalid replacement file. Inspect the resulting PNG size and transparent margins in contain mode; a consumer should not confuse CSS display width with actual raster width.

## Original artwork and visual state

Original source-demo artwork: [image-resize.webp](image-resize.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(resizeRect(200,100,100,100,'contain'),{x:0,y:25,width:100,height:50})
assert.deepEqual(resizeRect(200,100,100,100,'stretch'),{x:0,y:0,width:100,height:100})
assert.deepEqual(await pixel(4,4),[0,0,0,0])
assert.deepEqual(await pixel(10,50),[181,61,45,255])
assert.deepEqual(await pixel(4,4),[181,61,45,255])
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
