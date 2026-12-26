# Binding Checklist

**Independent Koma Press UI control 94/180** · Actual existing source, not a static component set.

[binding-checklist.js](binding-checklist.js) · [binding-checklist.css](binding-checklist.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A hierarchical, local proof checklist. Edit individual leaf tasks, toggle all editable leaves in a single branch, or toggle them across the whole checklist. Native checkboxes show a mixed (indeterminate) parent whenever some, but not all, of its editable children are checked. Fixed required entries are visibly checked and disabled; bulk controls never change them.

Use `branches` to supply a list of `{id,label,leaves}`, with each leaf `{id,label,checked?,fixed?}`. IDs must be unique within their tier. `selected` and `new FormData(checklist.form).getAll('binding')` return checked **editable leaf IDs**, never branch IDs or disabled fixed controls. If your host requires fixed items in the submission payload, add those authoritative IDs in the host's data model rather than overriding native disabled semantics.

Undo restores up to twenty committed selections. Reset uses the native form defaults and itself can be undone. Actual changes emit a single `koma-binding-checklist` with `{action,selected}`. No submissions or persisted state are implied.

## Original artwork

Original `binding-desk.webp` depicts: close oblique view of a hand-bound manga, sewing frame, stacked folded signatures and a single vermilion thread through an ink-drawn binding bench; black hatch on cream paper, no text/UI/logos. The original illustration is included.

Run `node verify.cjs --pack` to verify the full demo and local archive. Planned npm name `@brajesh31-dev/koma-binding-checklist`, not staged/published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-binding-checklist` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./binding-checklist.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./binding-checklist.js"></script>
```

The authored host is `koma-binding-checklist`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-binding-checklist")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaBindingChecklist` | Exported native custom-element class. |
| `selected`, `form` | Getter(s) exposed by the class source. |
| `branches` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-binding-checklist`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-binding-checklist");
control.addEventListener("koma-binding-checklist", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-binding-checklist` | `<koma-binding-checklist>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat editable leaf IDs, fixed required entries and branch/master controls as separate state categories. A fixed leaf is checked and disabled and stays unchanged during all editable bulk actions. Native FormData intentionally excludes disabled fixed entries; if a backend needs them, derive those authoritative IDs from the caller's model, not by overriding native disabled semantics. Parent mixed state is computed from editable leaves, so indeterminate does not mean a fixed requirement is unsatisfied.

Test a branch with checked/unchecked editable items plus a fixed checked item, branch/master toggle, mixed state, undo and native reset. Verify the ordered selected editable IDs equal the named binding checkboxes' FormData. Undo restores committed selections, including a reset transaction within history capacity. Use the branches inputs as actual model data; this is a local checklist and not task completion in a remote system. If a fixed item never appears in FormData, that is the native contract, not a bug.

## Original artwork and visual state

Original source-demo artwork: [binding-desk.webp](binding-desk.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await payload(),['imposition'])
assert.equal(await mixed(gather),true)
assert.equal(await mixed(master),true)
assert.equal(await finish.isChecked(),false)
assert.equal(await mixed(finish),false)
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
