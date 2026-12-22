# Favorite Collection Manager

Search a proof catalog, add or remove favorites, and review your ordered collection separately. Every selected item is real catalog data, and the collection can be cleared locally.

Labeled search, stable favorite toggles, exact saved list, focus recovery on deletion and a live count. Collection items settle when added and removed; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-favorite-collection-manager` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./favorite-collection-manager`.

`updateCollection(ids,id,action)` validates catalog ids and maintains ordered unique favorites. `mountFavoriteCollection(root)` exposes copied ids/destroy and `koma-favorite-collection` events. Catalog search changes only visible cards, not saved list; focus moves to a surviving remove button or search after deletion. All state in memory; distinct from a single bookmarked card.
