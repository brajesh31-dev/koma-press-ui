# Proof Lanes

**Independent Koma Press UI control 88/180** · Actual existing source, not a static component set.

[proof-lanes.js](proof-lanes.js) · [proof-lanes.css](proof-lanes.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

An editable Kanban for a local proof-review workflow. **Move** opens a native destination and position form. Choose another status lane or a different position in the same lane, then apply. Escape or **Cancel move** discards the pending transaction; **Undo last change** restores the actual previous lane and order. In Review has a two-item capacity in the demo: a move into a full lane cannot be applied and nothing is deleted or displaced.

```html
<link rel="stylesheet" href="./proof-lanes.css">
<script type="module" src="./proof-lanes.js"></script>
<koma-proof-lanes></koma-proof-lanes>
<script type="module">
await customElements.whenDefined('koma-proof-lanes');
document.querySelector('koma-proof-lanes').model={
 lanes:[{id:'queue',label:'Queued'},{id:'review',label:'In review',capacity:2}],
 tasks:[{id:'chapter1',title:'Chapter 1 proof',lane:'queue'}]
};
</script>
```

- The model setter validates unique IDs, valid lanes and capacities before replacing state. The viewer keeps up to 20 undo snapshots in memory, not localStorage; reloading the demo resets it.
- Read the ordered task IDs from `snapshot` or expand **Ordered status data**. Applied moves and undo emit one bubbling `koma-proof-lanes` event with `{action,taskId,lanes}`. Cancel, merely opening, and blocked moves do not emit state-changing events.
- Native buttons/selects support keyboard and touch. This works entirely on one page and sends no proof, file or status update to any service.

## Original artwork

The dedicated `proof-routing.webp` depicts three staggered physical print trays in a manga proof room, inked stacks of paper passing from the left queue toward a third hand-stamped tray, cream pulp and black brush with one vermilion accent, no letters, interface or logos. The original illustration is included.

Use `node verify.cjs --pack` for the complete browser and offline package gate. Planned `@brajesh31-dev/koma-proof-lanes` is not staged or published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-proof-lanes` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./proof-lanes.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./proof-lanes.js"></script>
```

The authored host is `koma-proof-lanes`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-proof-lanes")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaProofLanes` | Exported native custom-element class. |
| `snapshot` | Getter(s) exposed by the class source. |
| `model` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-proof-lanes`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-proof-lanes");
control.addEventListener("koma-proof-lanes", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-proof-lanes` | `<koma-proof-lanes>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the model setter to provide complete authoritative lane IDs, capacity and tasks. Opening Move creates a pending transaction; applying a valid destination/position updates the actual lane and order. A full destination rejects the move without dropping/displacing tasks. Reordering within one lane is still an actual position operation. Undo restores the last committed model snapshot, not a guessed animation state. The fresh snapshot is ordered task IDs per lane and can be used to render a local workflow summary.

Test a capacity overflow, a same-lane reorder, a cross-lane move, cancellation and multi-step undo. Preserve native selectors/buttons and their focus path; no drag-only operation is required. Programmatic model replacement validates before replacing state, and user move/undo emits one actual state event. This component is a local proof board; consumer backend changes, user permissions and authoritative task state are independent. A lane capacity cannot represent external reservation or access control by itself.

## Original artwork and visual state

Original source-demo artwork: [proof-routing.webp](proof-routing.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await get(),initial)
assert.equal(await undo.isDisabled(),true)
assert.equal(await destination.evaluate(e=>e===document.activeElement),true)
assert.equal(await apply.isDisabled(),true)
assert.match(await page.getByRole('status').textContent(),/In review is full \(2\/2\)/)
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
