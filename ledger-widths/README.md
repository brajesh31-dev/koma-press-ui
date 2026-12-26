# Ledger Widths

**Independent Koma Press UI control 91/180** · Actual existing source, not a static component set.

[ledger-widths.js](ledger-widths.js) · [ledger-widths.css](ledger-widths.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Resize fixed-content table columns by dragging their header rules or using keyboard and native numeric controls. Every width is applied to the actual column in CSS pixels. Columns are independent, so the total width changes and overflows horizontally inside a labeled stage rather than changing page width.

## Integration

Use the authored table shown in index.html as a template. Give each col a unique data-column key, and positive integer data-width, data-min and data-max values. Match the key on the header's focusable data-handle separator and its labeled numeric input's data-width. Add data-undo and data-reset buttons and a status live region. Import ledger-widths.js and load ledger-widths.css. The custom element auto-mounts; use `mountLedgerWidths(root)` on alternative matching markup.

Dragging adjusts the actual width immediately. Release commits one history entry for the entire drag. Escape, pointer cancellation and lost pointer capture restore the starting widths without a commit. Use Arrow Left/Right to adjust by 8 px, Shift + Arrow by 24 px, and Home/End for limits. Numeric values outside bounds are rejected. Undo restores the last width transaction; Reset restores the original widths and clears history.

Read the fresh `.widths` mapping from the custom element or mounted API. Committed changes emit `koma-ledger-widths-change` with an action and widths. Table cells never duplicate or regenerate, and resize feedback has no timed motion.

## Original artwork

The dedicated original `ledger-ruling-table.webp` is included. Run normal validation before release.

Artwork brief: wide horizontal 2.4:1 manga proof-room illustration with one ink-stained print worker moving an L square sideways across open unlettered ledger paper. Three parallel red-black ruled columns visibly vary in width, each with blank cream interiors; pen, wooden tabletop, stacks of loose cloth-bound forms implied at the edges. Dramatic dry-brush black, uncoated aged cream, one short vermilion ruling stroke. Central horizontal hand-and-rule composition for narrow cropping. No numbers, letters, typography, famous characters or logos. Do not reuse the page map or print tray illustrations.

Package name: @brajesh31-dev/koma-ledger-widths. No npm publication.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-ledger-widths` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./ledger-widths.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./ledger-widths.js"></script>
```

The authored host is `koma-ledger-widths`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-ledger-widths")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `mountLedgerWidths(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `KomaLedgerWidths` | Exported native custom-element class. |
| `widths` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-ledger-widths-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-ledger-widths");
control.addEventListener("koma-ledger-widths-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountLedgerWidths` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-column]` | `<col>` | Authored structural, visual or status marker. |
| `[data-width]` | `<col>` | Authored structural, visual or status marker. |
| `[data-handle]` | `<span>` | role="separator", aria-label="Resize Proof title" |
| `koma-ledger-widths` | `<koma-ledger-widths>` | Authored structural, visual or status marker. |
| `[data-max]` | `<col>` | Authored structural, visual or status marker. |
| `[data-min]` | `<col>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use a width mapping keyed by each stable column ID. The actual col widths are independent CSS pixel values; adjusting one column changes the total table extent rather than squeezing another column to compensate. Keep the labelled scrollable stage and corresponding header handle/numeric input keys. Drag changes actual width while active; releasing commits one undo transaction. Escape, pointercancel or lost capture restore the starting mapping without a commit.

Test min/max through keyboard Home/End, 8-pixel arrows and Shift 24-pixel steps, invalid numeric input, a desktop pointer resize with cancel and Undo/Reset. Verify the real col width and no duplicated body cells; do not use a mock width readout as evidence. The mounted widths mapping is a fresh view of current values, while the event reports committed action and widths. Application persistence is separate. If the numeric field and handle fail to move the expected column, check all three matching data-column keys and actual width bounds. The page may horizontally scroll only within the stage.

## Original artwork and visual state

Original source-demo artwork: [ledger-ruling-table.webp](ledger-ruling-table.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await widget.locator('thead th').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().width)),expected)
assert.equal(await widget.locator('table').evaluate(el=>el.getBoundingClientRect().width),expected.reduce((a,b)=>a+b))
assert.deepEqual(await widget.evaluate(el=>Object.values(el.widths)),expected)
assert.equal(await first.getAttribute('aria-valuenow'),'215')
assert.equal(await widget.locator('[role=status]').textContent(),'Resize canceled.')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
