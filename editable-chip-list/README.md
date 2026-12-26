# Editable Chip List

**Independent Koma Press UI control 72/180** · Actual existing source, not a static component set.

[editable-chip-list.js](editable-chip-list.js) · [editable-chip-list.css](editable-chip-list.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Edit and remove labels from an existing local list. Activate Edit to open the field and select its current label; press Enter/Save to confirm or Escape/Cancel to restore the original. Blank, duplicate case-insensitive, and over-40-Unicode-code-point labels are rejected without changing the underlying list. Opening another editor discards the unsaved prior draft. Undo rolls back one rename or removal, retaining exact item order, and restores focus to that item's Edit button.

Adapt the scaffold in `index.html`. Each row has a stable `data-chip-id`, visible label, and a named hidden field. Native FormData contains only committed values in DOM order. `labels` exposes a fresh list, and `koma-chips-change` bubbles once for each rename, removal, or undo, carrying `{action, id, labels}`. Unsaved edits and invalid submissions do not emit events. Nothing is stored or sent.

The original press-block WebP `label-press-blocks.webp` is included (1440 × 480). Behavior-only verification: `node verify.cjs --behavior-only`. Run `node verify.cjs --pack` with Node Playwright to verify behavior, artwork and clean installation. Planned package: `@brajesh31-dev/koma-editable-chip-list`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-editable-chip-list` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./editable-chip-list.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./editable-chip-list.js"></script>
```

The authored host is `koma-editable-chip-list`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-editable-chip-list")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaEditableChipList` | Exported native custom-element class. |
| `labels` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-chips-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-editable-chip-list");
control.addEventListener("koma-chips-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-chips]` | `<ul>` | aria-label="Existing labels" |
| `[data-chip-id]` | `<li>` | Authored structural, visual or status marker. |
| `[data-label]` | `<span>` | Authored structural, visual or status marker. |
| `[data-edit]` | `<button>` | type="button", aria-label="Edit Cover proof" |
| `[data-remove]` | `<button>` | type="button", aria-label="Remove Cover proof" |
| `[data-empty]` | `<p>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |
| `[data-editor]` | `<template>` | Authored structural, visual or status marker. |
| `[data-save]` | `<button>` | type="button" |
| `[data-cancel]` | `<button>` | type="button" |
| `[data-edit-error]` | `<p>` | role="status" |
| `koma-editable-chip-list` | `<koma-editable-chip-list>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="labels"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use stable row data-chip-id values when adapting the supplied initial chips, because undo and events identify the specific committed record. An edit is a draft until Save/Enter; Escape/Cancel or opening another editor discards unsaved changes. Duplicate checking is case-insensitive and blank/over-length labels are invalid. Keep the original list order when reading native repeated FormData or the fresh labels snapshot. Do not reassign IDs on rename: a rename changes a label, not record identity.

Test a valid rename, a duplicate different only by case, removal and one-step undo. Verify the hidden named fields remain committed while editing, order is restored after undo, and focus returns to the appropriate Edit button. A Unicode code point limit differs from a naive UTF-16 length. The component is not a backend tag manager; native values need application validation before any external save. If a typed label appears unsaved in FormData, that is expected until explicit valid commit.

## Original artwork and visual state

Original source-demo artwork: [label-press-blocks.webp](label-press-blocks.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await root.evaluate(el=>el.labels),expected)
assert.deepEqual(await page.locator('form').evaluate(form=>new FormData(form).getAll('labels')),expected)
assert.equal(await editor.evaluate(el=>[el===document.activeElement,el.selectionStart,el.selectionEnd].join(',')),'true,0,11')
assert.equal(await root.locator('.chip-editor').evaluate(el=>getComputedStyle(el).animationName),'none')
assert.equal(await edit('Cover proof').evaluate(el=>document.activeElement===el),true)
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
