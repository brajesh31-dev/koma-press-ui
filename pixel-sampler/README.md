# Pixel Sampler

**Independent Koma Press UI control 115/180** · Actual existing source, not a static component set.

[pixel-sampler.js](pixel-sampler.js) · [pixel-sampler.css](pixel-sampler.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Decode a local PNG, JPEG or WebP and read actual canvas RGBA bytes at any coordinate. Click the image, use arrow keys (one pixel), enter numeric X/Y or select center. RGB hex and byte alpha are displayed separately; fully transparent pixels may have RGB cleared by decoding/compositing. File signature and 8 MB/16 MP limits protect local handling; invalid file retains previous image. No uploads. `pixelAt(rgba,width,height,x,y)` indexes RGBA bytes; `colorHex(rgba)` formats RGB hex; `mountPixelSampler(root)` exposes state/destroy and emits `koma-pixel-sampler`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-pixel-sampler` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./pixel-sampler`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-pixel-sampler` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./pixel-sampler.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./pixel-sampler.js"></script>
```

The source operates on the authored marker `[data-pixel-sampler]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `pixelAt(rgba,width,height,x,y)` | Exported function. See operation notes and the implementation for return values and effects. |
| `colorHex(rgba)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPixelSampler(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-pixel-sampler`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-pixel-sampler]");
control.addEventListener("koma-pixel-sampler", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountPixelSampler` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-pixel-sampler]` | `<section>` | aria-label="Pixel sampler" |
| `[data-file]` | `<input>` | type="file", id="sampler-file" |
| `[data-image]` | `<canvas>` | role="img", aria-label="Image pixel selection; use arrow keys to move one pixel" |
| `[data-marker]` | `<span>` | Authored structural, visual or status marker. |
| `[data-dimensions]` | `<p>` | Authored structural, visual or status marker. |
| `[data-swatch]` | `<span>` | Authored structural, visual or status marker. |
| `[data-hex]` | `<output>` | Authored structural, visual or status marker. |
| `[data-rgba]` | `<p>` | Authored structural, visual or status marker. |
| `[data-x]` | `<input>` | type="number", id="sampler-x", min="0", max="95", step="1" |
| `[data-y]` | `<input>` | type="number", id="sampler-y", min="0", max="63", step="1" |
| `[data-center]` | `<button>` | type="button" |
| `[data-sample]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="sampler-file"` | file |
| `id="sampler-x"` | number, min=0, max=95, step=1 |
| `id="sampler-y"` | number, min=0, max=63, step=1 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Inspect a decoded local image within the eight-megabyte and sixteen-megapixel limits. The component maps pointer selection to actual source-pixel coordinates, offers numeric x/y selection and moves by one pixel using the keyboard. Hex color reports RGB while alpha is reported separately.

Image decoding and canvas representation may discard hidden RGB in fully transparent pixels, so this tool describes decoded values rather than necessarily recovering encoded hidden color. A host should keep source x/y, not CSS coordinates, as the selection. The local image remains client-side.

Use an asymmetric checker fixture with differently colored corners and alpha values. Test all four corners, one-pixel keyboard motion, the center action and coordinates outside bounds. Compare the reported RGBA against known decoded pixels, then replace the source with different dimensions to verify old coordinates are not reused incorrectly.

## Original artwork and visual state

Original source-demo artwork: [pixel-sampler.webp](pixel-sampler.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(pixelAt(new Uint8Array([1,2,3,4,5,6,7,8]),2,1,1,0),[5,6,7,8])
assert.equal(colorHex([181,61,45,255]),'#B53D2D')
assert.throws(()=>pixelAt(new Uint8Array(4),1,1,1,0),RangeError)
assert.equal(await hex.textContent(),'#B53D2D')
assert.equal(await hex.textContent(),'#E7C58A')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
