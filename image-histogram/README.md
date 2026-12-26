# Image Histogram

**Independent Koma Press UI control 120/180** · Actual existing source, not a static component set.

[image-histogram.js](image-histogram.js) · [image-histogram.css](image-histogram.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Select an image, compute brightness using rounded Rec. 709-weighted sRGB byte values and count 8, 16 or 32 equal-width intensity bins. Fully transparent pixels excluded; other decoded pixels count equally. Accessible bar buttons reveal exact counts and percentages, and JSON exports all bin ranges/counts, dimensions and measured mean. Source image signature checked, limited to 8 MB/4 MP. Invalid choices preserve previous result. `luminance(r,g,b)`, `buildHistogram(rgba,bins)` provide pixel math; `mountImageHistogram(root)` exposes state/destroy and emits `koma-image-histogram`. No upload.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-image-histogram` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./image-histogram`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-image-histogram` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./image-histogram.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./image-histogram.js"></script>
```

The source operates on the authored marker `[data-image-histogram]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `luminance(r,g,b)` | Exported function. See operation notes and the implementation for return values and effects. |
| `buildHistogram(rgba,bins=16)` | Exported function. See operation notes and the implementation for return values and effects. |
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountImageHistogram(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-image-histogram`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-image-histogram]");
control.addEventListener("koma-image-histogram", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountImageHistogram` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-image-histogram]` | `<section>` | aria-label="Image histogram" |
| `[data-file]` | `<input>` | type="file", id="hist-file" |
| `[data-bins]` | `<select>` | id="hist-bins" |
| `[data-source]` | `<canvas>` | role="img", aria-label="Decoded image" |
| `[data-stats]` | `<p>` | Authored structural, visual or status marker. |
| `[data-bars]` | `<div>` | role="group", aria-label="Measured luminance bins" |
| `[data-bin-detail]` | `<p>` | role="status" |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="hist-file"` | file |
| `id="hist-bins"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

This histogram summarizes decoded local pixel bytes under its eight-megabyte and four-megapixel input limits. It computes rounded weighted Rec.709-style luminance from RGB bytes and assigns samples to eight, sixteen or thirty-two equal-width bins. Fully transparent samples are excluded, while other alpha values count equally.

Each bar is an accessible selectable control whose count and percentage are derived from measured samples. The mean and local JSON export reflect this byte-domain measurement. Do not market it as linear physical luminance, ICC-aware analysis or a histogram of the encoded compressed bitstream.

Test a grayscale ramp with known occupied bins, a fully transparent region, bin-count changes and invalid input. Keyboard-select a bar and compare its detail to the JSON counts. For a valid nonempty sample set the bin totals should agree with the reported sample count.

## Original artwork and visual state

Original source-demo artwork: [image-histogram.webp](image-histogram.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(luminance(255,0,0),54)
assert.equal(luminance(0,255,0),182)
assert.equal(luminance(0,0,255),18)
assert.equal(r.considered,3)
assert.equal(r.bins[3].count,1)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
