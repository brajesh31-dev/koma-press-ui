# Palette Extractor

**Independent Koma Press UI control 116/180** · Actual existing source, not a static component set.

[palette-extractor.js](palette-extractor.js) · [palette-extractor.css](palette-extractor.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Decode a local PNG/JPEG/WebP (valid signature, 8 MB/16 MP limits), downsample to at most 128×128 preserving aspect ratio with nearest-neighbor, then quantize RGB into 16-step buckets. Ignore alpha=0 pixels and count all other samples equally; rank by frequency, tie-break by bucket index and use actual averaged RGB. Choose 3–8 groups, show hex/count/percentage and download the measured JSON. It is an approximate palette of sampled pixels, not exact full-image frequencies; only local bytes are handled. `extractPalette(rgba,limit)` returns considered/total and color records; `mountPaletteExtractor(root)` exposes state/destroy and emits `koma-palette-extractor`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-palette-extractor` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./palette-extractor`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-palette-extractor` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./palette-extractor.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./palette-extractor.js"></script>
```

The source operates on the authored marker `[data-palette-extractor]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `imageSignature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `extractPalette(rgba,limit=5)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPaletteExtractor(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-palette-extractor`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-palette-extractor]");
control.addEventListener("koma-palette-extractor", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountPaletteExtractor` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-palette-extractor]` | `<section>` | aria-label="Palette extractor" |
| `[data-file]` | `<input>` | type="file", id="palette-file" |
| `[data-limit]` | `<select>` | id="palette-limit" |
| `[data-source]` | `<canvas>` | role="img", aria-label="Actual sampled image" |
| `[data-sample-count]` | `<p>` | Authored structural, visual or status marker. |
| `[data-colors]` | `<ol>` | aria-label="Extracted palette" |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="palette-file"` | file |
| `id="palette-limit"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The extractor analyzes a nearest-neighbor downsample capped at 128 by 128, preserving aspect ratio. It groups RGB into sixteen-step buckets, ignores fully transparent samples, and counts other samples equally. Ranking is by observed frequency with deterministic bucket ordering on ties; displayed colors are averaged bucket values.

Choose three to eight groups and use the actual sampled dimensions and counts when presenting results. The therefore approximate palette reflects the downsample, not a full-resolution color census or an ICC-aware color science measurement. JSON export contains measured results from the local pixels.

Try a synthetic image with unequal color areas, another with tied bucket counts and a transparent region. Test palette-size changes, compare sampled dimensions against the input aspect ratio, and ensure a rejected replacement does not display stale output under a new filename.

## Original artwork and visual state

Original source-demo artwork: [palette-extractor.webp](palette-extractor.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(result.considered,3)
assert.equal(result.total,4)
assert.deepEqual(result.colors[0],{hex:'#FC0101',rgb:[252,1,1],count:2,fraction:2/3})
assert.equal(extractPalette(new Uint8Array(16),3).colors.length,0)
assert.equal(await page.locator('li').count(),5)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
