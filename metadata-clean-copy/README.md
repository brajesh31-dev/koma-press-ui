# Metadata-Clean Copy

**Independent Koma Press UI control 112/180** · Actual existing source, not a static component set.

[metadata-clean-copy.js](metadata-clean-copy.js) · [metadata-clean-copy.css](metadata-clean-copy.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Decode valid PNG, JPEG or WebP locally (8 MB/16 MP limit), draw real pixels and encode a fresh PNG. Compare dimensions, byte sizes and measured tEXt/zTXt/iTXt/eXIf PNG chunk type counts; metadata values are not inspected, and JPEG/WebP source metadata is not measured. Identifying image pixels and other ancillary chunks may remain. This is not an anonymity or complete metadata-removal guarantee. `validSignature(bytes,mime)`, `countPngTextExif(bytes)` and `addExampleTextChunk(png)` support local measurement and example creation. `mountCleanCopy(root)` exposes state/destroy and emits `koma-clean-copy`. No uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-metadata-clean-copy` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./metadata-clean-copy`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-metadata-clean-copy` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./metadata-clean-copy.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./metadata-clean-copy.js"></script>
```

The source operates on the authored marker `[data-clean-copy]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validSignature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `countPngTextExif(bytes)` | Exported function. See operation notes and the implementation for return values and effects. |
| `addExampleTextChunk(png)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountCleanCopy(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-clean-copy`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-clean-copy]");
control.addEventListener("koma-clean-copy", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountCleanCopy` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-clean-copy]` | `<section>` | aria-label="Metadata clean copy" |
| `[data-file]` | `<input>` | type="file", id="copy-image" |
| `[data-pixels]` | `<canvas>` | role="img", aria-label="Decoded pixels in fresh PNG" |
| `[data-dimensions]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-source-size]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-output-size]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-source-meta]` | `<output>` | Authored structural, visual or status marker. |
| `[data-output-meta]` | `<output>` | Authored structural, visual or status marker. |
| `[data-save]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-clear]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="copy-image"` | file |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

This control makes a new PNG from locally decoded image pixels. The eight-megabyte and sixteen-megapixel bounds limit accepted input. The source counts a specific set of PNG ancillary metadata chunks (tEXt, zTXt, iTXt and eXIf) before/after; it is not a complete JPEG, WebP or general metadata forensic scanner.

The resulting PNG is a re-encode, not an edited original file. A host must not present the result as proof of anonymity: identifying pixels and unmeasured information can remain, and the original still exists. The reported dimensions and bytes describe the actual local conversion. File handling stays in the browser; there is no upload requirement.

Try a PNG with known counted chunks, a plain PNG and a JPEG, compare output dimensions and byte size, then test an unsupported or excessive file. Treat metadata-count zero only as zero of the checked chunk types, not a guarantee that every form of identifying information has been removed.

## Original artwork and visual state

Original source-demo artwork: [metadata-clean-copy.webp](metadata-clean-copy.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(countPngTextExif(new Uint8Array([137,80,78,71,13,10,26,10])),null)
assert.equal(await page.locator('[data-source-meta]').textContent(),'1')
assert.equal(await page.locator('[data-output-meta]').textContent(),'0')
assert.equal(countPngTextExif(new Uint8Array(png)),0)
assert.equal(png.readUInt32BE(16),96)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
