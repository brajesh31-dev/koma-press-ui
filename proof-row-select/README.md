# Proof Row Select

**Independent Koma Press UI control 89/180** · Actual existing source, not a static component set.

[proof-row-select.js](proof-row-select.js) · [proof-row-select.css](proof-row-select.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Filter a semantic proof table and assemble a multi-row working set. The master checkbox applies only to visible eligible records. Hidden choices remain checked, appear in the selection count, and are still submitted through normal `FormData` when used inside a consumer form. The demo itself does not send the form anywhere.

- The un-named master is checked only when all visible eligible rows are selected. One or more but not all visible selections produce a native indeterminate state; no visible eligible rows disables it.
- Put stable record keys on enabled, named `proof` checkboxes. Hold records use the real disabled attribute, never count and are excluded from `FormData`.
- Filtering matches all entered, case-insensitive title/plate/status terms. Reset restores the initial checkboxes and filter. Native checkbox/keyboard behavior is preserved.
- `element.selection` returns the selected enabled keys in table order. User selection changes emit `koma-proof-selection` with `{selected}`. Filtering does not emit a selection change.

The original `proof-stack.webp` is included. Run `node verify.cjs --pack` for normal artwork, browser and clean offline package verification. No public registry availability is implied.

## Original artwork brief
A 1536×1024 landscape manga imposition bench, top-down view: stacked staggered galley proof strips with four abstract framed ink drawings, pencil crop marks, a translucent red registration guide and an ink-smudged binder clip. Keep the focal shapes on the central horizontal line for the banner crop. Real hand-brushed black ink, warm fibrous cream and one vermilion accent, no readable labels, copied franchise panels or IP.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-proof-row-select` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./proof-row-select.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./proof-row-select.js"></script>
```

The authored host is `koma-proof-row-select`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-proof-row-select")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaProofRowSelect` | Exported native custom-element class. |
| `selection` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-proof-selection`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-proof-row-select");
control.addEventListener("koma-proof-selection", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-query]` | `<input>` | type="search", name="query", id="proof-query" |
| `[data-count]` | `<p>` | role="status" |
| `[data-select-visible]` | `<input>` | type="checkbox", aria-label="Select all visible available proofs" |
| `[data-empty]` | `<p>` | Authored structural, visual or status marker. |
| `koma-proof-row-select` | `<koma-proof-row-select>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="query" id="proof-query"` | search |
| `name="proof"` | checkbox |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Separate the visible subset from the selected working set. Filtering retains hidden selected records and their native FormData entries. The unnamed master checkbox applies only to visible eligible rows, uses native indeterminate state for a mixed set and disables when there are no eligible visible rows. Hold records are disabled, not counted or submitted. Consumers should use selection or FormData.getAll for the full working set instead of reading only visible selected rows.

Test a filter that hides an already selected row, select all in the remaining visible set, clear the filter, and verify hidden retained values and master checked/indeterminate state. Try a filter with no eligible records and verify hold rows never become selected. Reset restores checkboxes and filter. Filtering alone does not emit a selection-change event. Keep unique row identifiers and actual labeled native inputs. A working set is local data; the demo does not submit proofs or grant permissions.

## Original artwork and visual state

Original source-demo artwork: [proof-stack.webp](proof-stack.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await selection(),[])
assert.equal(await status.textContent(),'0 selected · 0 of 4 available shown.')
assert.deepEqual(await formValues(),['bridge'])
assert.equal(await page.locator('tbody tr:not([hidden])').count(),3)
assert.deepEqual(await formValues(),['bridge','station'])
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
