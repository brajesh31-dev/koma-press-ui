# Favorite Collection Manager

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/favorite-collection-manager/) · [Local demo](index.html) · [Runtime](favorite-collection-manager.js) · [Styles](favorite-collection-manager.css) · [Verification](verify.cjs)

Search a proof catalog, add or remove favorites, and review your ordered collection separately. Every selected item is real catalog data, and the collection can be cleared locally.

## Developer contract

Labeled search, stable favorite toggles, exact saved list, focus recovery on deletion and a live count. Collection items settle when added and removed; reduced motion disables animation.

`updateCollection(ids,id,action)` validates catalog ids and maintains ordered unique favorites. `mountFavoriteCollection(root)` exposes copied ids/destroy and `koma-favorite-collection` events. Catalog search changes only visible cards, not saved list; focus moves to a surviving remove button or search after deletion. All state in memory; distinct from a single bookmarked card.

### Actual public exports

- `const CATALOG=Object.freeze([['cover','Cover proof'],['chapter1','Chapter one'],['chapter2','Chapter two'],['poster','Poster print'],['insert','Folded insert'],['credits','Credits sheet'`
- `function updateCollection(ids,id,action)`
- `mountFavoriteCollection(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-favorite-collection` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,ids:[...ids]}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-favorite-collection-manager`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/favorite-collection-manager/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountFavoriteCollection} from './favorite-collection-manager.js';
// Use the complete, unchanged section data-control aria-label="Favorite Collection Manager" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Favorite Collection Manager\"]");
if (root) {
  const control = mountFavoriteCollection(root);
  root.addEventListener('koma-favorite-collection', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Favorite Collection Manager">`. Selected native controls from its actual markup:

- `<input id="catalog-search" data-search type="search" placeholder="Try cover or chapter">`
- `<ul data-catalog-list>`
- `<ol data-saved-list>`
- `<button data-clear type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Add cover to existing chapter2 creates [chapter2,cover]; duplicate add stays unique. Removing cover preserves chapter2. Search only changes catalog visibility, not favorites.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{updateCollection}=await import('./favorite-collection-manager.js');assert.deepEqual(updateCollection(['chapter2'],'cover','add'),['chapter2','cover']);assert.deepEqual(updateCollection(['cover'],'cover','add'),['cover']);assert.deepEqual(updateCollection(['cover','chapter2'],'cover','remove'),['chapter2']);assert.equal(updateCollection([], 'unknown','add'),null);
```

## Accessibility, troubleshooting and safety

If item disappears from visible search, collection still has it until explicitly removed. Clear ordered collection and verify focus recovery after deletion.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

In-memory favorites demo; no external account or persistent bookmark synchronization.

## Verification

```sh
cd favorite-collection-manager
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
