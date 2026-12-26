# Form Draft Save

**Independent Koma Press UI control 62/180** · Actual existing source, not a static component set.

[form-draft-save.js](form-draft-save.js) · [form-draft-save.css](form-draft-save.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Save an optional print draft on this browser. The checkbox grants local storage consent. Clear empties both fields and removes the stored draft text, while keeping the checkbox setting. Turning off consent removes the saved copy and leaves the current editing session available. Storage denial leaves the form editable for the current page.

Serve this folder with a local static server and open `index.html`. Run `node verify.cjs` with Playwright and Chromium installed. Set `CHROMIUM_DIR` to use a particular Chromium executable.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-form-draft-save` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./form-draft-save.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./form-draft-save.js"></script>
```

The source operates on the authored marker `[data-draft]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `mountFormDraftSave(form)` | Exported function. See operation notes and the implementation for return values and effects. |
| `DRAFT_KEY` | Exported constant from the existing module. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountFormDraftSave` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-draft]` | `<form>` | Authored structural, visual or status marker. |
| `[data-clear]` | `<button>` | type="button" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="heading" id="heading"` | text |
| `name="notes" id="proof-notes"` | textarea |
| `name="remember"` | checkbox |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this as an opt-in workstation scratch draft, not account synchronization. The consent checkbox is separate from the actual heading/notes values. Turn consent off and the current editing fields remain, but the stored copy is removed. Clear removes text and the stored draft without necessarily changing the consent choice. Exact whitespace and newlines matter; do not trim or replace them in the host application simply because the screen looks similar.

The exported DRAFT_KEY is the source's storage identifier. If several forms share the same origin/key, they share that storage namespace; the demonstration is not a multi-user draft manager. Browser denial, quota or malformed stored data must not prevent ordinary editing. Verify the opt-out/copy-removal boundary using the actual storage state without reading unrelated browser keys. Avoid storing private or sensitive material in shared/browser-local storage. Native fields remain the source of current session text.

## Original artwork and visual state

Original source-demo artwork: [proof-drawer.webp](proof-drawer.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), mobile)
assert.equal(await stored(), null)
assert.deepEqual(await stored(), { heading:"  First proof  ", notes:"Ink on page one\n  Check trim.  " })
assert.equal(await heading.inputValue(), "  First proof  ")
assert.equal(await notes.inputValue(), "  Proof two\nSecond line  ")
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
