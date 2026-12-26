# Turn Negative

**Independent Koma Press UI control 83/180** · Actual existing source, not a static component set.

[turn-negative.js](turn-negative.js) · [turn-negative.css](turn-negative.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Load a local PNG, JPEG, or WebP image, turn it by quarter turns, or flip it in the currently displayed horizontal or vertical direction. The actual canvas pixels are transformed. Undo reverses a single action, and Cancel Changes restores the original local image. Download PNG exports the displayed orientation and exact pixel dimensions, not its CSS size.

- The image is decoded in the browser and never uploaded or stored. Decoding honors supported original orientation metadata. The image limits are 20 MiB, 16 million pixels and 8192 pixels on either side.
- The public `element.dimensions` getter returns the exported `{ width, height }`, or `null` when empty. No image filename is sent or persisted.
- Native file selection and buttons work with keyboard and touch. Reduced motion removes the small proof impression after edits. Changing the input file replaces the edit history only after successful decoding.

The original `negative-desk.webp` (1024 × 1536) is included. Run `node verify.cjs --pack` for full visual, canvas behavior and package verification; `--source-only` is a functional diagnostic. No public registry release is implied.

## Original artwork brief
Portrait 1024×1536 manga print-shop still life: a human hand turns one translucent photo negative over a rectangular light table while an old contact sheet and chalk marks fan out on the counter. Stark black nib ink, textured warm cream paper, one vermilion accent, narrow vintage film gutters, no text or recognizable IP. Compose the film and hand in the center third for the mobile strip crop.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-turn-negative` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./turn-negative.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./turn-negative.js"></script>
```

The authored host is `koma-turn-negative`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-turn-negative")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaTurnNegative` | Exported native custom-element class. |
| `dimensions` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-empty]` | `<p>` | Authored structural, visual or status marker. |
| `[data-transform]` | `<button>` | type="button", disabled |
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-cancel]` | `<button>` | type="button", disabled |
| `[data-download]` | `<button>` | type="button", disabled |
| `[data-status]` | `<p>` | role="status" |
| `koma-turn-negative` | `<koma-turn-negative>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="negative-file"` | file |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the actual orientation result for visual proof correction. Quarter turns can swap decoded width and height; a flip applies in the currently displayed orientation rather than a fixed original axis. Undo reverses one operation and Cancel Changes returns to the original decoded image. The dimensions getter reflects actual export canvas size, not how large artwork appears on a narrow screen.

Test an asymmetric non-square image so clockwise/counterclockwise turns and both flip directions are distinguishable, then Undo and Cancel. A new image replaces edit history only after successful decode; invalid or oversized choices should leave the prior edit usable. Downloaded PNG contains real transformed canvas pixels; it is not a metadata-only EXIF update. Preserve labelled native controls and use reported dimensions to drive downstream local processing. Source orientation handling depends on browser decoding, and re-encoding does not promise preservation of source metadata.

## Original artwork and visual state

Original source-demo artwork: [negative-desk.webp](negative-desk.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await host.evaluate(e=>e.dimensions),{width:w,height:h})
assert.deepEqual(pixels,vector(labels))
assert.equal(await host.evaluate(e=>e.dimensions),null)
assert.equal(download.suggestedFilename(),'turn-negative.png')
assert.deepEqual(result,{width:2,height:3,rgba:vector('FCEBDA')})
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
