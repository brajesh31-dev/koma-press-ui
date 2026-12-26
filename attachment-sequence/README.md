# Attachment Sequence

**Independent Koma Press UI control 86/180** · Actual existing source, not a static component set.

[attachment-sequence.js](attachment-sequence.js) · [attachment-sequence.css](attachment-sequence.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A local file collator, not an upload service. Choose several files, change their order with native buttons, remove individual files, or undo the last change. Each actual File object is appended to the containing form's FormData under the configured name, in visible order, retaining exact filename and bytes. The demo reviews names locally without sending anything.

Load the CSS and module, then use `<koma-attachment-sequence name="pages" max-files="6"></koma-attachment-sequence>` inside a form. Use a unique form name; other fields are preserved. Limits apply only to the number of attachments (1–30, default 6). `.files` returns a fresh ordered array containing the original File objects. User actions emit `koma-attachments-change` with `{files,source}`; native reset clears and emits no custom event. Removing, reordering and undo transfer focus predictably. Files aren't decoded or uploaded.

## Artwork gate

The included original `binding-tray.webp` (1080 × 720) depicts a fictional bindery with staggered steel sheet trays and press clamp. The physical tray metaphor informs the actual file order control; the illustration is not an interface. Run the normal full verification before release.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-attachment-sequence` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./attachment-sequence.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./attachment-sequence.js"></script>
```

The authored host is `koma-attachment-sequence`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-attachment-sequence")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaAttachmentSequence` | Exported native custom-element class. |
| `files`, `maxFiles` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-attachments-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-attachment-sequence");
control.addEventListener("koma-attachments-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-attachment-sequence` | `<koma-attachment-sequence>` | name="pages" |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Place the host inside the intended containing form with a unique field name. The selected File objects are original browser values, and FormData uses the current visible order. No MIME sniffing, preview decoding or byte transformation is performed by this component; max-files is a count limit, not an individual file-size or security limit. Other form fields are preserved. Reordering, removal and undo operate on the exact retained File objects, not copied filenames or invented placeholders.

Test multiple files with identical names but different content, reorder and inspect actual FormData file sequence, remove and undo, hit max-files, and native form reset. Keep the native file picker available to keyboard users and verify focus after moves/removal. Reading fresh files arrays does not modify internal order. An outer form may choose to upload data; the demo is a local collator only, and integrating an upload requires separate authorization and validation.

## Original artwork and visual state

Original source-demo artwork: [binding-tray.webp](binding-tray.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(result,{files:expected,other:'preserve'})
assert.deepEqual(await c.evaluate(e=>e.files.map(f=>f.name)),expected.map(x=>x[0]))
assert.equal(await c.locator('li').count(),6)
assert.match(await c.locator('.as-status').textContent(),/1 exceed/)
assert.match(await c.locator('.as-status').textContent(),/limit reached/i)
```

Mode flags found in verifier source: `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
