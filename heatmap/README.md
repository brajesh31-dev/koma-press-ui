# Heatmap

Inspect a real numeric proof matrix. Move between cells with arrow keys or touch, change the selected value, and see the corresponding density band and summary.

Real table, row and column labels, exact numeric values, fixed-scale legend and roving keyboard focus. Cell density changes on editing; reduced motion removes transitions.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-heatmap` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./heatmap`.

`densityBand(value)` returns one of four fixed numeric bands or null; `nextCell(index,key)` computes bounded grid navigation. `mountHeatmap(root)` exposes copied state/destroy and `koma-heatmap` events. Invalid edits do not overwrite prior matrix values; all four cell text colors exceed 4.5:1 contrast.
