# Overflow Action Toolbar

Resize the toolbar to move actual controls into a More disclosure. Every visible or overflow action edits the same proof preview, and state follows the control wherever it moves.

Real action buttons maintain pressed state, More disclosure, Escape dismissal and focus restoration on resize. Preview style updates from actions; no nonessential movement.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-overflow-action-toolbar` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./overflow-action-toolbar`.

`visibleCount(width,widths,moreWidth,gap)` calculates a fitting prefix from measured button widths. `mountOverflowToolbar(root)` moves the same real button nodes using ResizeObserver, preserves actual formatting, provides accessible disclosure and Escape/focus recovery, and exposes state/destroy and `koma-overflow-toolbar` events.
