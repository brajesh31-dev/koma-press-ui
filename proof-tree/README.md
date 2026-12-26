# Proof Tree

**Independent Koma Press UI control 93/180** · Actual existing source, not a static component set.

[proof-tree.js](proof-tree.js) · [proof-tree.css](proof-tree.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A single-selection hierarchy for folders or sections. Nested groups expand and collapse; an actual selected item exposes the full path and its unique key. This is a tree view rather than a link list or a breadcrumb.

Start from the `<koma-proof-tree>` markup in the demo and import the module and `/style.css`. The tree has one labeled `role=tree` list with keyed `role=treeitem` children. A branch owns a `role=group`; set its starting `aria-expanded` state. Its line supplies a text label and a pointer disclosure area without nesting focusable controls. The optional `initial` attribute selects a visible key. Read `value` and `path`, or select a visible item silently with `select(key)`. A committed user selection emits `koma-proof-tree` with `{key,path}`. If a collapsed branch contains the selected child, selection returns to the branch.

Arrow keys traverse visible items or the parent and child relationship. Home/End jump to the start/end. Enter and Space select the focused item; the pointer may choose the label or toggle a branch via its expander. One tab stop enters the tree; Tab leaves normally. Nothing is sent, stored or opened.

The planned npm name is `@brajesh31-dev/koma-proof-tree`. Original `stacked-proofs.webp` is included. Run the normal browser and offline-package verification before release.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-proof-tree` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./proof-tree.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./proof-tree.js"></script>
```

The authored host is `koma-proof-tree`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-proof-tree")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaProofTree` | Exported native custom-element class. |
| `value`, `path` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-proof-tree`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-proof-tree");
control.addEventListener("koma-proof-tree", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-proof-tree]` | `<ul>` | role="tree", aria-labelledby="entry-list" |
| `[data-key]` | `<li>` | role="treeitem", aria-labelledby="label-cover" |
| `[data-tree-line]` | `<div>` | Authored structural, visual or status marker. |
| `[data-tree-toggle]` | `<span>` | Authored structural, visual or status marker. |
| `[data-tree-label]` | `<span>` | id="label-cover" |
| `[data-tree-path]` | `<output>` | Authored structural, visual or status marker. |
| `koma-proof-tree` | `<koma-proof-tree>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use one labelled tree list with stable unique keys and actual nested branch groups. The visible item set is determined by expanded ancestors. The tree uses one roving tab stop, with arrow keys for visible navigation and parent/child movement; selecting a focused item is distinct from expanding a branch. The returned value is the selected key, and path derives the actual hierarchy. If a collapsed branch contains the selected child, selection returns to the branch so the selected state remains visible.

Test deep nesting, right/left branch interaction, Home/End, Enter/Space, and a programmatic select of a visible versus hidden key. Preserve role=tree/treeitem/group relationships and unique data keys. A pointer expander is an interaction area, not an invitation to nest another independent focusable button inside the tree item. The event reports actual key/path only after committed user selection. This local explorer does not open a file or navigate externally; an application can map keys to its own authorized data.

## Original artwork and visual state

Original source-demo artwork: [stacked-proofs.webp](stacked-proofs.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.equal(await tree.getByRole('treeitem').count(),5)
assert.equal(await tree.locator('[tabindex="0"]').count(),1)
```

Mode flags found in verifier source: `--browser`, `--functional-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
