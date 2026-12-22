# Proof Tree

A single-selection hierarchy for folders or sections. Nested groups expand and collapse; an actual selected item exposes the full path and its unique key. This is a tree view rather than a link list or a breadcrumb.

Start from the `<koma-proof-tree>` markup in the demo and import the module and `/style.css`. The tree has one labeled `role=tree` list with keyed `role=treeitem` children. A branch owns a `role=group`; set its starting `aria-expanded` state. Its line supplies a text label and a pointer disclosure area without nesting focusable controls. The optional `initial` attribute selects a visible key. Read `value` and `path`, or select a visible item silently with `select(key)`. A committed user selection emits `koma-proof-tree` with `{key,path}`. If a collapsed branch contains the selected child, selection returns to the branch.

Arrow keys traverse visible items or the parent and child relationship. Home/End jump to the start/end. Enter and Space select the focused item; the pointer may choose the label or toggle a branch via its expander. One tab stop enters the tree; Tab leaves normally. Nothing is sent, stored or opened.

The planned npm name is `@brajesh31-dev/koma-proof-tree`. Original `stacked-proofs.webp` is included. Run the normal browser and offline-package verification before release.
