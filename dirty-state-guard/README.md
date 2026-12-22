# Dirty State Guard

Edit title/note in a local sample editor. Compare actual fields with the saved in-memory snapshot. Clean drafts leave directly; changed drafts open a native focus-managed dialog with save/discard/keep options. Discard restores saved values; Save updates snapshot. While editor is dirty, beforeunload listener requests a native browser warning; it is removed when clean. No persistent storage or server submission. `shouldGuard(current,saved)` compares actual field strings. `mountDirtyStateGuard(root)` exposes state/destroy and emits `koma-dirty-state`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-dirty-state-guard` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./dirty-state-guard`.
