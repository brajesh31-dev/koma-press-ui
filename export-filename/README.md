# Export Filename

**Independent Koma Press UI control 85/180** · Actual existing source, not a static component set.

[export-filename.js](export-filename.js) · [export-filename.css](export-filename.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Edit a local export label and choose its .txt, .md or .json extension independently. The preview shows the actual NFC-normalized filename and complete sample content. Download creates a matching Blob in the browser; no file path, permission or network request is needed.

## Integration

Import export-filename.js, load export-filename.css, and render `<koma-export-filename basename="koma-proof" extension="txt"></koma-export-filename>`. The component downloads the built-in proof in the chosen format. Use `validateExportFilename(base, extension)` independently for your own content; it returns a normalized filename or a descriptive error. No hidden control characters, path separators, Windows-reserved device names, leading/trailing spaces or periods, or names over 255 UTF-8 bytes are allowed. Internal periods are allowed and do not determine the chosen extension.

Edits are validated as you type and valid transactions are recorded on leaving the filename field or selecting a different extension. Undo restores the previous valid label or discards an invalid draft. Reset returns to the initial sample and clears undo history. The `.filename` property exposes the current valid preview and is null for an invalid draft. The confirmation describes a download request, not a guaranteed save to disk.

## Original artwork and verification

`binder-label-press.webp` (1380 × 600) depicts a fictional label press and bound paper jackets. It accompanies the actual portable filename validation and downloadable content; run the normal verifier for behavior and artwork. `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate. Planned package @brajesh31-dev/koma-export-filename. No npm publication.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-export-filename` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./export-filename.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./export-filename.js"></script>
```

The authored host is `koma-export-filename`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-export-filename")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validateExportFilename(basename,extension)` | Exported function. See operation notes and the implementation for return values and effects. |
| `KomaExportFilename` | Exported native custom-element class. |
| `filename` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-export-filename` | `<koma-export-filename>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat the validated result as a portable filename label, not a filesystem path or authorization to overwrite a file. The basename is normalized to NFC, the separately selected extension determines the sample content encoding, and internal periods do not select the extension. The validator rejects hidden control characters, separators, reserved device names and unsuitable leading/trailing characters. The UTF-8 byte limit matters for non-ASCII names, so do not substitute simplistic JavaScript character-count validation.

Use validateExportFilename independently for your app's content label and handle its descriptive error, rather than treating an invalid draft as a committed name. Undo restores a previous valid transaction or discards the invalid draft; reset restores initial sample and clears history. Test multi-byte names, uppercase device-name patterns, invalid separators and switching txt/md/json while preserving the basename. A Download action only requests browser-managed saving; the component cannot promise a particular disk location or successful overwrite.

## Original artwork and visual state

Original source-demo artwork: [binder-label-press.webp](binder-label-press.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await value.textContent(),'koma-proof.txt')
assert.match(await error.textContent(),new RegExp(phrase,'i'))
assert.equal(await base.getAttribute('aria-invalid'),'true')
assert.equal(await widget.evaluate(el=>el.filename),null)
assert.equal(await value.textContent(),'Café proof.v2.txt')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
