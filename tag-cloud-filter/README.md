# Tag Cloud Filter

Choose several tags and switch between all-tags and any-tag matching. Each facet displays the actual total matching items, and the catalog lists real filtered proofs.

Native pressed buttons and labeled matching mode, real result list and live counts. Tags resize by real counts and selected states; reduced motion removes transitions.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-tag-cloud-filter` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./tag-cloud-filter`.

`filterProofs(items,selected,mode)` computes actual AND or OR membership, and `facetCounts` computes prospective result counts for toggling additions. `mountTagCloud(root)` exposes copied selection/result state, destroy and `koma-tag-cloud` events. Unlike tag entry, this filters existing tagged data.
