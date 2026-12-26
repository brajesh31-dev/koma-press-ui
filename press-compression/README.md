# Press Compression

**Independent Koma Press UI control 84/180** · Actual existing source, not a static component set.

[press-compression.js](press-compression.js) · [press-compression.css](press-compression.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose a local PNG, JPEG, or WebP. The browser decodes and re-encodes it using Canvas at the requested JPEG or WebP quality, retaining original dimensions. The left and right previews show the actual source and output, with measured bytes and the exact size difference. The result may be larger than the source. Unsupported encoders do not silently substitute another format. JPEG flattens transparency onto white.

Inputs must be non-empty, at most 12 MiB and 16 megapixels. Changing source, format or quality hides the stale download immediately; only the newest encoding can publish its result. Each finished encoding emits bubbling `koma-compression-result` with `{type, quality, sourceBytes, outputBytes, width, height}`. The download is the actual encoded local Blob; no image leaves the device.

Import the module and stylesheet and adapt the demo markup. Planned package: `@brajesh31-dev/koma-press-compression`. Original `plate-compression.webp` artwork is included at 1440 × 480, depicting offset proofs at distinct ink densities. `node verify.cjs --behavior-only` tests with an in-browser PNG fixture, not a replacement illustration; `node verify.cjs --pack` also checks the artwork and installed package.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-compression` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-compression.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-compression.js"></script>
```

The authored host is `koma-press-compression`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-compression")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaPressCompression` | Exported native custom-element class. |

Named custom events actually dispatched in source:

- `koma-compression-result`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-press-compression");
control.addEventListener("koma-compression-result", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-source]` | `<input>` | type="file", id="compress-file" |
| `[data-format]` | `<select>` | id="compress-format" |
| `[data-quality-label]` | `<output>` | Authored structural, visual or status marker. |
| `[data-quality]` | `<input>` | type="range", id="compress-quality", min="10", max="100", step="1" |
| `[data-proofs]` | `<div>` | Authored structural, visual or status marker. |
| `[data-original]` | `<img>` | Authored structural, visual or status marker. |
| `[data-before]` | `<output>` | Authored structural, visual or status marker. |
| `[data-encoded]` | `<img>` | Authored structural, visual or status marker. |
| `[data-pending]` | `<span>` | Authored structural, visual or status marker. |
| `[data-after]` | `<output>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |
| `[data-download]` | `<a>` | Authored structural, visual or status marker. |
| `koma-press-compression` | `<koma-press-compression>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="compress-file"` | file |
| `id="compress-format"` | select |
| `id="compress-quality"` | range, min=10, max=100, step=1 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this when choosing output encoder and quality for an image proof, not when changing resolution. The source and output dimensions remain the decoded originals; reported byte counts measure actual blobs, so output can legitimately be larger. JPEG's opaque white backing differs from alpha-preserving WebP behavior. A requested unsupported encoder must not be silently presented as the requested type. Output state is associated with the newest asynchronous encoding attempt; previous download should become unavailable immediately after input changes.

Test quality/format changes while another encoding is pending, decoded dimensions, reported bytes versus actual Blob size, transparency on JPEG and invalid source signatures. Listen to the result event only after a finished valid encode. Use resulting type and outputBytes rather than projecting byte savings from slider position. The browser's encoder can vary between platforms; do not promise identical bytes or a fixed compression ratio across environments. Actual output remains local.

## Original artwork and visual state

Original source-demo artwork: [plate-compression.webp](plate-compression.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(webp.type,'image/webp')
assert.deepEqual(await root.evaluate(el=>el.events.at(-1)),{type:'image/webp',quality:76,sourceBytes:png.length,outputBytes:webp.bytes,width:180,height:119})
assert.equal(await root.locator('[data-before]').textContent(),new Intl.NumberFormat('en-US').format(png.length)+' B')
assert.equal(await root.locator('[data-after]').textContent(),new Intl.NumberFormat('en-US').format(webp.bytes)+' B')
assert.equal(jpeg.type,'image/jpeg')
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
