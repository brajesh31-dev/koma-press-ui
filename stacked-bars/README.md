# Stacked Bars

Change ink-category counts per print run and toggle which categories appear. Compare the exact visible subtotals and original totals against one shared scale.

Labeled number fields, native checkboxes, numeric totals and direct text segment values; color never conveys category alone. The grouped colored segments resize when values or legend filters change; reduced motion removes transition.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-stacked-bars` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./stacked-bars`.

`stackGeometry(groups, visible)` validates a 3×3 count grid and category flags; computes shared visible scale, original totals, visible subtotals and exact normalized segment widths. `mountStackedBars(root)` exposes copied state/destroy and `koma-stacked-bars` events.
