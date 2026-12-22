# Recent Item History

Open actual local proof details and track the four most recently opened unique items. Reopen a recent item to move it to the top, or clear the history.

Native open buttons with selection indication, ordered recent list, timestamps and live status. Recent items settle into their actual recency order; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-recent-item-history` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./recent-item-history`.

`recordVisit(history,id,time,limit)` moves the opened catalog id to the top, deduplicates by id and caps the local history. `mountRecentHistory(root)` exposes copied active/recent state, destroy and `koma-recent-history` events. Clear history leaves the current detail open.
