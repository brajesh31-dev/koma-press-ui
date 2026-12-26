# List Grouping

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/list-grouping/) · [Local demo](index.html) · [Runtime](list-grouping.js) · [Styles](list-grouping.css) · [Verification](verify.cjs)

Group actual proof records by paper stock, stage or editor. Expand or collapse groups, and see the exact membership and record counts without dropping entries.

## Developer contract

Native select and details/summary, actual membership counts, expand/collapse group controls. Group disclosures use native open state without motion.

`groupRecords(records,key)` builds ordered groups by stock, stage or editor, retaining every record. `mountListGrouping(root)` exposes copied state/destroy and `koma-list-grouping` events. Native details show/hide actual group membership; expand/collapse preserves all records.

### Actual public exports

- `const RECORDS=Object.freeze([['Cover','Card','Approved','Aki'],['Chapter one','Newsprint','Draft','Ren'],['Chapter two','Newsprint','Review','Aki'],['Poster','Coated','Review','Mika'],['`
- `function groupRecords(records,key)`
- `mountListGrouping(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-list-grouping` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,key:select.value,groups:data.map(g=>({name:g.name,count:g.items.length})),expanded}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-list-grouping`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/list-grouping/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountListGrouping} from './list-grouping.js';
// Use the complete, unchanged section data-control aria-label="List Grouping" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"List Grouping\"]");
if (root) {
  const control = mountListGrouping(root);
  root.addEventListener('koma-list-grouping', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="List Grouping">`. Selected native controls from its actual markup:

- `<select id="group" data-group>`
- `<button data-expand type="button">`
- `<button data-collapse type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Stock grouping of six records returns Card2, Newsprint2, Coated2; switch to stage regroup and still retain all six. Collapse a native group hides display only.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{groupRecords,RECORDS}=await import('./list-grouping.js');const g=groupRecords(RECORDS,'stock');assert.deepEqual(g.map(x=>[x.name,x.items.length]),[['Card',2],['Newsprint',2],['Coated',2]]);assert.equal(groupRecords(RECORDS,'unknown'),null);assert.equal(groupRecords(RECORDS,'stage').flatMap(g=>g.items).length,6);
```

## Accessibility, troubleshooting and safety

Expand/Collapse changes details state, not grouped membership. Invalid grouping key rejects. Verify count and underlying record identities.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local catalog groups, no remote data modification or sorting commitment.

## Verification

```sh
cd list-grouping
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
