# Manifest Index Export

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/manifest-index-export/) · [Local demo](index.html) · [Runtime](manifest-index-export.js) · [Styles](manifest-index-export.css) · [Verification](verify.cjs)

Search the actual generated package manifest index by name or description. Preview and download the precise JSON catalog or only matching entries, using the same validated package metadata.

## Developer contract

Labeled search and export scope, explicit counts, exact readable JSON preview and download. Search and preview update in place with no decorative motion.

`generate-index.cjs` generates the actual standalone catalog JS snapshot from the root package.json and each component manifest. Run `node manifest-index-export/generate-index.cjs . manifest-index-export/catalog-index.js` from the repository root after changes. `filterIndex` and `serializeIndex` produce actual filtered JSON output. `mountManifestExport(root)` provides exact preview/download bytes and local search events. The root catalog gate verifies the generated snapshot is current.

### Actual public exports

- `function filterIndex(entries,query)`
- `function serializeIndex(entries)`
- `mountManifestExport(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-manifest-index` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,matched:matched.length,count}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-manifest-index-export`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/manifest-index-export/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountManifestExport} from './manifest-index-export.js';
// Use the complete, unchanged section data-control aria-label="Manifest Index Export" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Manifest Index Export\"]");
if (root) {
  const control = mountManifestExport(root);
  root.addEventListener('koma-manifest-index', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Manifest Index Export">`. Selected native controls from its actual markup:

- `<input id="query" data-query type="search" placeholder="Try typography or crop">`
- `<select id="scope" data-scope>`
- `<button data-download type="button">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Filter generated actual catalog for crop; includes crop-window. Export all or matching entries; parse JSON and compare exact generated entry list, no duplicate slugs.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{CATALOG}=await import('./catalog-index.js');const{filterIndex,serializeIndex}=await import('./manifest-index-export.js');assert(CATALOG.length>=176);assert.equal(new Set(CATALOG.map(r=>r.slug)).size,CATALOG.length);assert.equal(CATALOG.filter(r=>r.slug==='manifest-index-export').length,1);assert.deepEqual(JSON.parse(serializeIndex(CATALOG)).entries,CATALOG);assert(filterIndex(CATALOG,'crop').some(r=>r.slug==='crop-window'));
```

## Accessibility, troubleshooting and safety

If index stale after legitimate manifest changes, regenerate using actual generate-index.cjs root command and verify root catalog gate. Do not hand-edit fake entries or claim registry publication from package names.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Source metadata export, no remote package publication, registry authentication, or fabricated catalog count.

## Verification

```sh
cd manifest-index-export
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
