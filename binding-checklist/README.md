# Binding Checklist

A hierarchical, local proof checklist. Edit individual leaf tasks, toggle all editable leaves in a single branch, or toggle them across the whole checklist. Native checkboxes show a mixed (indeterminate) parent whenever some, but not all, of its editable children are checked. Fixed required entries are visibly checked and disabled; bulk controls never change them.

Use `branches` to supply a list of `{id,label,leaves}`, with each leaf `{id,label,checked?,fixed?}`. IDs must be unique within their tier. `selected` and `new FormData(checklist.form).getAll('binding')` return checked **editable leaf IDs**, never branch IDs or disabled fixed controls. If your host requires fixed items in the submission payload, add those authoritative IDs in the host's data model rather than overriding native disabled semantics.

Undo restores up to twenty committed selections. Reset uses the native form defaults and itself can be undone. Actual changes emit a single `koma-binding-checklist` with `{action,selected}`. No submissions or persisted state are implied.

## Original artwork

Original `binding-desk.webp` depicts: close oblique view of a hand-bound manga, sewing frame, stacked folded signatures and a single vermilion thread through an ink-drawn binding bench; black hatch on cream paper, no text/UI/logos. The original illustration is included.

Run `node verify.cjs --pack` to verify the full demo and local archive. Planned npm name `@brajesh31-dev/koma-binding-checklist`, not staged/published.
