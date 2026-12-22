# Proof Lanes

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
