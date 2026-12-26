# Margin Annotation

**Independent Koma Press UI control 98/180** · Actual existing source, not a static component set.

[margin-annotation.js](margin-annotation.js) · [margin-annotation.css](margin-annotation.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Attach an editorial note to an identified passage in a reading preview. Select any of four demo passages with native radios, enter a note and save. Marks appear under the original excerpt; note records keep their original passage ID even after choosing another passage. Edit, remove, undo removal, or clear all. There is no network request and no claim of real document persistence.

Load `margin-annotation.js` and `margin-annotation.css`, then use `<koma-margin-annotation></koma-margin-annotation>`. The `.annotations` getter returns fresh objects with id, passage and note; changes emit `koma-annotations-change` with source and annotations. The form's hidden annotations field includes the same JSON. Each passage has at most one note; notes are plain text (180 UTF-16 units maximum). Undo does not overwrite a newer note. Reset clears all notes. A radio-and-textarea flow is usable without drawing a pointer-based text selection.

## Artwork gate
Original `margin-annotation-desk.webp` depicts: 1200×600 editorial manga scene, overhead close-up of loose manuscript sheets with handwritten proofreader strokes (no legible type), an ink-black pen, red wax pencil and cream paper, antique printing-room window shadows. Detailed framing, subtle halftone, deliberate dark ink shadows; no borrowed IP. The note markings in the actual control reflect state, not baked artwork.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-margin-annotation` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./margin-annotation.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./margin-annotation.js"></script>
```

The authored host is `koma-margin-annotation`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-margin-annotation")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

This authored module has no named exports. Reuse the actual matching HTML and native control behavior; no exported mount function or framework-style API is implied.

Named custom events actually dispatched in source:

- `koma-annotations-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-margin-annotation");
control.addEventListener("koma-annotations-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-margin-annotation` | `<koma-margin-annotation>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Attach a note to a stable passage identifier, not whichever passage becomes selected after a later interaction. The component stores one note per supplied demo passage; textarea edits remain local drafts until Save. Notes are trimmed/validated by the real implementation and rendered as plain text. Remove and Undo preserve the original passage relationship; undo refuses to overwrite a newer note. The fresh annotation snapshot and hidden JSON are equivalent committed records, not full document markup.

Test choosing two different passages, adding a note to each, editing, removing/undoing and selecting another passage during a draft. Check blank and over-length input, clear/reset and exact JSON records. Native radios and an ordinary textarea offer an equivalent path without drawing a text selection. Application persistence, user identity and editorial collaboration are outside this local source. If a note appears under a different selected radio, inspect its stored id rather than assuming current selection reassigns it.

## Original artwork and visual state

Original source-demo artwork: [margin-annotation-desk.webp](margin-annotation-desk.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await c.evaluate(e=>e.annotations.map(n=>[n.id,n.note])),expected)
assert.deepEqual(await c.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('annotations')).map(n=>[n.id,n.note])),expected)
assert.equal(await c.locator('.passage.noted').count(),expected.length)
assert.equal(await editor.inputValue(),'')
assert.equal(await editor.inputValue(),'Fix <type & spacing>')
```

Mode flags found in verifier source: `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
