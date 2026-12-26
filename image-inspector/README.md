# Image Inspector

**Independent Koma Press UI control 81/180** · Actual existing source, not a static component set.

[image-inspector.js](image-inspector.js) · [image-inspector.css](image-inspector.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Read actual decoded metadata for a locally chosen PNG, JPEG or WebP. The inspector shows the browser-decoded dimensions, exact reduced aspect ratio, exact file byte count, and the JPEG EXIF orientation tag when present within the first 256 KiB. The dimensions describe the browser’s decoded orientation, not necessarily the raw JPEG matrix. No EXIF orientation check is performed for PNG or WebP. Neither files nor metadata are uploaded, persisted, or submitted.

Serve `index.html` over HTTP. Import the component module and `/style.css` for reuse. Wrap a native file picker, preview image, result region, and live status in `<koma-image-inspector>`; the demo shows the `data-inspect-*` markup hooks. `inspect(file)` returns a Promise resolving to success or failure; `metadata` is a copy of the latest valid result or null; `clear()` revokes the preview URL and clears the input. New selections and removal also revoke URLs. Files over 16 MiB and files that do not identify as PNG, JPEG, or WebP are rejected. A recognized file must still be decoded by the browser.

The planned npm name is `@brajesh31-dev/koma-image-inspector`. The original fictional `negative-reader.webp` (1248 × 832) depicts a darkroom worker inspecting negatives. Normal verification includes the artwork and installed package. The `--functional-only` test mode checks local controls with generated test fixtures, not artwork or release readiness.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-image-inspector` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./image-inspector.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./image-inspector.js"></script>
```

The authored host is `koma-image-inspector`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-image-inspector")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaImageInspector` | Exported native custom-element class. |
| `metadata` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-inspect-file]` | `<input>` | type="file", id="inspect-file", disabled |
| `[data-inspect-clear]` | `<button>` | type="button", disabled |
| `[data-inspect-status]` | `<p>` | role="status" |
| `[data-inspect-result]` | `<figure>` | Authored structural, visual or status marker. |
| `[data-inspect-preview]` | `<img>` | Authored structural, visual or status marker. |
| `koma-image-inspector` | `<koma-image-inspector>` | Authored structural, visual or status marker. |
| `[data-inspect-name]` | `<h2>` | Authored structural, visual or status marker. |
| `[data-inspect-format]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-inspect-dimensions]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-inspect-aspect]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-inspect-bytes]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-inspect-orientation]` | `<dd>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="inspect-file"` | file, disabled |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the inspector with local file objects to read measured metadata without exposing the file. The returned dimensions are what the browser decoded (and may reflect EXIF orientation), not necessarily the raw stored JPEG axis order. The aspect ratio is reduced exactly from those decoded dimensions, and byte count refers to the source file. The limited JPEG orientation probe examines only the early segment of a JPEG; absent or unreadable orientation does not imply every metadata tag is known.

When integrating, await inspect(file) and check its success result before reading the latest valid metadata. A rejected signature or failed decoder should not be mistaken for a successfully processed file. Test PNG/JPEG/WebP, wrong signatures, oversize input, clear/new selection and an image with orientation metadata. Preserve the native file picker, text output and live status. Browser-decoded image inspection does not prove a file is free from malicious payloads or hidden identifying metadata.

## Original artwork and visual state

Original source-demo artwork: [negative-reader.webp](negative-reader.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.equal(await comp.evaluate(el=>el.metadata),null)
assert.equal(await page.locator('[data-inspect-name]').textContent(),unsafe)
```

Mode flags found in verifier source: `--browser`, `--functional-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
