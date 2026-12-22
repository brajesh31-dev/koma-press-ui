# Pinned Quick Actions

Pin and arrange useful editor actions in a custom shelf. Run pinned tools to uppercase, lowercase, trim or duplicate an actual editable proof; unpin or move an action without changing its function.

Native pin toggles, move buttons and actual action buttons, focus recovery and live status. Pinned action rows settle after changes, disabled under reduced motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-pinned-quick-actions` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./pinned-quick-actions`.

`reorderPin(ids,id,direction)` computes a bounded adjacent move, while `runPinnedAction(id,text)` executes actual text transformations under the proof size cap. `mountPinnedActions(root)` exposes copied pin order/destroy and `koma-pinned-actions` events. Unlike generic panel reordering, the shelf controls actual runnable document tools.
