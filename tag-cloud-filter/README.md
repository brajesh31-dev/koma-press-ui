# Tag Cloud Filter

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/tag-cloud-filter/) · [Local demo](index.html) · [Runtime](tag-cloud-filter.js) · [Styles](tag-cloud-filter.css) · [Verification](verify.cjs)

Choose several tags and switch between all-tags and any-tag matching. Each facet displays the actual total matching items, and the catalog lists real filtered proofs.

## Developer contract

Native pressed buttons and labeled matching mode, real result list and live counts. Tags resize by real counts and selected states; reduced motion removes transitions.

`filterProofs(items,selected,mode)` computes actual AND or OR membership, and `facetCounts` computes prospective result counts for toggling additions. `mountTagCloud(root)` exposes copied selection/result state, destroy and `koma-tag-cloud` events. Unlike tag entry, this filters existing tagged data.

### Actual public exports

- `const PROOFS=Object.freeze([['Cover proof',['color','cover']],['Chapter one',['ink','chapter']],['Chapter two',['ink','chapter','revised']],['Poster proof',['color','revised']],['Credits`
- `const TAGS=Object.freeze([...new Set(PROOFS.flatMap(p=>p.tags))].sort())`
- `function filterProofs(items,selected,mode='all')`
- `function facetCounts(items,selected,mode)`
- `mountTagCloud(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-tag-cloud` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,selected:chosen,mode:mode.value,count:current.length}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-tag-cloud-filter`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/tag-cloud-filter/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountTagCloud} from './tag-cloud-filter.js';
// Use the complete, unchanged section data-control aria-label="Tag Cloud Filter" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Tag Cloud Filter\"]");
if (root) {
  const control = mountTagCloud(root);
  root.addEventListener('koma-tag-cloud', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Tag Cloud Filter">`. Selected native controls from its actual markup:

- `<select id="mode" data-mode>`
- `<button type="button" data-clear>`
- `<ul data-results class="results">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

With local catalogue and tags color/chapter, AND returns actual Insert sample only; OR returns five. No selection returns six. Facet count is prospective matching count.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{PROOFS,filterProofs,facetCounts}=await import('./tag-cloud-filter.js');assert.equal(filterProofs(PROOFS,[]).length,6);assert.deepEqual(filterProofs(PROOFS,['color','chapter'],'all').map(p=>p.title),['Insert sample']);assert.equal(filterProofs(PROOFS,['color','chapter'],'any').length,5);assert.equal(facetCounts(PROOFS,['color'],'all').ink,0);
```

## Accessibility, troubleshooting and safety

If no results, inspect active tags and all/any setting; don't clear selections silently. Pressed state and actual list count are the authority.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Native local catalogue filter, not tags generated or remote search.

## Verification

```sh
cd tag-cloud-filter
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
