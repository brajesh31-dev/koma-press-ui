# Multi-step Undo/Redo

Edit a proof and automatically track each input state. Travel backward and forward across actual edits; a new edit after undo discards the old redo branch.

Native labeled textarea, undo/redo buttons, local keyboard shortcut handling and exact history counts. History state indicator updates with every transition; reduced motion disables transitions.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-multi-step-undo-redo` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./multi-step-undo-redo`.

`createHistory(initial,limit)` tracks automatic edit snapshots in bounded memory, returns copied state and supports repeatable undo/redo, duplicate suppression, reset and redo truncation after branching. `mountMultiStepHistory(root)` exposes current state/destroy and `koma-multi-history` events without text. This differs from explicit saved draft snapshots; browser storage is never used.
