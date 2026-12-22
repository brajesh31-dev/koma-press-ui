# Ink Progress Steps

A read-only ordered status tracker. The host supplies each step; no implicit clicks, routing, or background work occurs. Visible text differentiates **Complete**, **Current**, **Upcoming**, and **Skipped** (optional only). The current list item uses `aria-current="step"`, and a polite status announces the actual completed and skipped counts.

```html
<link rel="stylesheet" href="./ink-progress-steps.css">
<script type="module" src="./ink-progress-steps.js"></script>
<koma-ink-progress-steps label="Project stages"></koma-ink-progress-steps>
<script type="module">
await customElements.whenDefined('koma-ink-progress-steps');
document.querySelector('koma-ink-progress-steps').steps = [
  {id:'brief', label:'Brief', status:'complete'},
  {id:'ink', label:'Extra ink pass', status:'current', optional:true},
  {id:'proof', label:'Proof', status:'upcoming'}
];
</script>
```

- Pass unique nonempty string `id` values, a `label`, an optional `description` and `optional: true` where appropriate. Invalid state is rejected without replacing the current steps. At most one step may be current; required steps cannot be skipped. The getter returns copies.
- The separate `workflow-demo.js` wires real native buttons to advance, skip the current optional step, or undo exact prior state. The issue is only a demonstration; no print job is submitted.
- Set `data-motion="forward"` or `"reverse"` before supplying updated steps to use the corresponding ink impression. Motion is disabled under reduced motion.
- Original illustration: `cat-storyboard.webp`. Planned npm scope `@brajesh31-dev/koma-ink-progress-steps`; not staged or published. Use `npm pack` locally.
