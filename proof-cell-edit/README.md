# Proof Cell Edit

**Independent Koma Press UI control 90/180** · Actual existing source, not a static component set.

[proof-cell-edit.js](proof-cell-edit.js) · [proof-cell-edit.css](proof-cell-edit.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Edit individual order quantities in a genuine table. Each row has a stable ID, whole-number quantity in the range 1–99, and price in integer cents. Committed values update the row subtotal and full total exactly, without changing another row. Native FormData preserves committed quantity values and table order. Unsaved values never become hidden form fields.

Enter/Save commits, Escape/Cancel discards. Tab commits a valid edit and moves to the next quantity button (Shift+Tab to the previous one); an invalid value is discarded on Tab with an announcement, so users never get stuck inside the cell. At boundaries focus moves to the table heading, enabled Undo, or Preview. Undo restores the previous quantity for the exact row, in last-in-first-out order. The preview sends nothing.

Adapt the scaffold in `index.html` with unique `data-row` IDs, integer `data-unit-cents`, labelled row headers and named hidden quantities. `lines` returns a fresh array of `{id, quantity, subtotalCents}`; `totalCents` is their exact sum. The bubbling `koma-proof-lines` event provides `{action, id, lines, totalCents}` once for each changed save or undo.

The original `proof-invoice.webp` is included; see `ART-BRIEF.md`. Run `node verify.cjs --pack` to test appearance, behavior and matching offline install. Planned package: `@brajesh31-dev/koma-proof-cell-edit`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-proof-cell-edit` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./proof-cell-edit.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./proof-cell-edit.js"></script>
```

The authored host is `koma-proof-cell-edit`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-proof-cell-edit")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaProofCellEdit` | Exported native custom-element class. |
| `lines`, `totalCents` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-proof-lines`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-proof-cell-edit");
control.addEventListener("koma-proof-lines", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-entry]` | `<h2>` | Authored structural, visual or status marker. |
| `[data-row]` | `<tr>` | Authored structural, visual or status marker. |
| `[data-quantity]` | `<td>` | Authored structural, visual or status marker. |
| `[data-edit]` | `<button>` | type="button", aria-label="Edit Cover proof quantity, 3" |
| `[data-subtotal]` | `<td>` | Authored structural, visual or status marker. |
| `[data-total]` | `<output>` | Authored structural, visual or status marker. |
| `[data-error]` | `<p>` | id="quantity-error", role="status" |
| `[data-status]` | `<p>` | role="status" |
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-preview]` | `<button>` | type="submit" |
| `[data-editor]` | `<template>` | Authored structural, visual or status marker. |
| `[data-save]` | `<button>` | type="button" |
| `[data-cancel]` | `<button>` | type="button" |
| `koma-proof-cell-edit` | `<koma-proof-cell-edit>` | Authored structural, visual or status marker. |
| `[data-unit-cents]` | `<tr>` | Authored structural, visual or status marker. |
| `[data-result]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="qty[cover]"` | hidden |
| `name="qty[ink]"` | hidden |
| `name="qty[binding]"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Operate on immutable row identity and integer cents rather than floating currency display. Only committed valid quantity values (1–99 whole units) update hidden fields, subtotal and exact total. The editor is a draft until Save/Enter or a valid Tab commit; invalid Tab discards with an announcement so focus can move. Escape cancels the draft and Undo restores the specific row's prior quantity, not a global latest visual field.

Test a changed save, a fractional/out-of-bound draft, Escape, Tab/Shift+Tab at first/last rows and successive undo. Verify the hidden native quantities retain stable DOM order and totalCents equals sum of subtotals. Preserve integer data-unit-cents, unique data-row IDs, labeled buttons and live status. The lines getter returns fresh records, not live mutable DOM references. If visual currency rounding differs, use totalCents for arithmetic. This source is a local proof/order-quantity editor, not a payment or actual order submission.

## Original artwork and visual state

Original source-demo artwork: [proof-invoice.webp](proof-invoice.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await root.evaluate(el=>el.lines.map(x=>[x.id,x.quantity,x.subtotalCents])),records)
assert.equal(await root.evaluate(el=>el.totalCents),cents)
assert.deepEqual(await page.locator('form').evaluate(form=>Array.from(new FormData(form).entries())),records.map(([id,qty])=>[`qty[${id}]`,String(qty)]))
assert.equal(await root.locator('[data-total]').textContent(),fmt.format(cents/100))
assert.deepEqual(await root.locator('[data-subtotal]').allTextContents(),records.map(([, ,amount])=>fmt.format(amount/100)))
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
