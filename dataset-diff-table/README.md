# Dataset Diff Table

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/dataset-diff-table/) · [Local demo](index.html) · [Runtime](dataset-diff-table.js) · [Styles](dataset-diff-table.css) · [Verification](verify.cjs)

Compare two editable sets of keyed editorial records. Added, removed, changed and unchanged records are computed from their actual values.

## Developer contract

Labeled inputs, real table with headers and status text; change classes never depend on color alone. Changing result rows fade briefly; reduced motion removes animation.

`parseRecords(text)` validates up to 30 unique keyed records with id, title and positive pages; `diffRecords(before,after)` compares title/pages by key and returns previous/next and change. `mountDatasetDiff(root)` exposes a copied state, destroy method and `koma-dataset-diff` events. Values render as text, never markup.

### Actual public exports

- `function parseRecords(value)`
- `function diffRecords(before,after)`
- `mountDatasetDiff(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-dataset-diff` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,count:current?.length??null,filter:f.value}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-dataset-diff-table`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/dataset-diff-table/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDatasetDiff} from './dataset-diff-table.js';
// Use the complete, unchanged section data-control aria-label="Dataset Diff Table" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Dataset Diff Table\"]");
if (root) {
  const control = mountDatasetDiff(root);
  root.addEventListener('koma-dataset-diff', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Dataset Diff Table">`. Selected native controls from its actual markup:

- `<textarea id="before" data-before spellcheck="false" rows="5">`
- `<textarea id="after" data-after spellcheck="false" rows="5">`
- `<select id="filter" data-filter>`
- `<button type="button" data-reset>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Two keyed records both id a with pages1 versus2 produce changed; duplicate id within one dataset or pages0 rejected. Add/remove classifications follow keyed identity.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const {parseRecords,diffRecords}=await import('./dataset-diff-table.js');assert.equal(parseRecords('[{"id":"a","title":"one","pages":1},{"id":"a","title":"two","pages":2}]'),null);assert.equal(parseRecords('[{"id":"x","title":"x","pages":0}]'),null);assert.equal(parseRecords('[]').length,0);assert.deepEqual(diffRecords([{id:'a',title:'X',pages:1}],[{id:'a',title:'X',pages:2}]).map(r=>r.change),['changed']);
```

## Accessibility, troubleshooting and safety

Filter changes visible result rows only; invalid JSON or duplicate IDs must clear stale data. Verify actual count and table headers, not color classification alone.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Use fictional editorial records; literal strings render as text, no remote write or persistence.

## Verification

```sh
cd dataset-diff-table
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
