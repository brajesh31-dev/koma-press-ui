# Side Sheet

Edit actual proof details in a native modal side sheet. Save commits the draft to the visible proof card, while Cancel or Escape leaves the saved record intact.

Native modal dialog, labeled fields, validation, Escape dismissal and invoker focus restoration. The right-side drawer slides in, disabled under reduced motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-side-sheet` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./side-sheet`.

`validateProof(record)` checks actual details. `mountSideSheet(root)` exposes copied saved data, open/destroy and `koma-side-sheet` events. Native modal dialog keeps background interaction inert; cancel, close and Escape preserve saved values, Save commits the draft, and focus returns to the invoker.
