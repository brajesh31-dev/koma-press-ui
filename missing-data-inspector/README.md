# Missing Data Inspector

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/missing-data-inspector/) · [Local demo](index.html) · [Runtime](missing-data-inspector.js) · [Styles](missing-data-inspector.css) · [Verification](verify.cjs)

Inspect actual JSON proof records for absent fields, null values, blank strings, zero, false and present values. Filter the cells without confusing valid zero or false with missing data.

## Developer contract

Labeled editor, explicit state labels, header cells and summary counts; invalid data clears stale results. Result rows fade on filter or input changes; reduced motion disables animation.

`classifyCell(record, field)` distinguishes absent, null, blank, zero, false and other present. `inspectRecords(text)` validates scalar inspected fields and returns cell list, counts and missing total. `mountMissingInspector(root)` exposes copied state/destroy and `koma-missing-inspector` events. Literal input renders as text, never markup.

### Actual public exports

- `const FIELDS=Object.freeze(['pages','note','approved']),STATES=Object.freeze(['absent','null','blank','zero','false','present'])`
- `function classifyCell(record,field)`
- `function inspectRecords(text)`
- `mountMissingInspector(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-missing-inspector` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,filter:filter.value,counts:{...data.counts},missing:data.missing}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-missing-data-inspector`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/missing-data-inspector/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountMissingInspector} from './missing-data-inspector.js';
// Use the complete, unchanged section data-control aria-label="Missing Data Inspector" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Missing Data Inspector\"]");
if (root) {
  const control = mountMissingInspector(root);
  root.addEventListener('koma-missing-inspector', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Missing Data Inspector">`. Selected native controls from its actual markup:

- `<textarea id="records" rows="5" data-records spellcheck="false">`
- `<select id="filter" data-filter>`
- `<button type="button" data-reset>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Compare absent property, x:null, x:' ', x:0, x:false and x:'0'. Numeric zero and false are present meaningful values, blank text distinct from absent.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{classifyCell,inspectRecords}=await import('./missing-data-inspector.js');assert.equal(classifyCell({},'x'),'absent');assert.equal(classifyCell({x:0},'x'),'zero');assert.equal(classifyCell({x:false},'x'),'false');assert.equal(classifyCell({x:'0'},'x'),'present');assert.equal(classifyCell({x:'  '},'x'),'blank');assert.equal(inspectRecords('[{"id":"a","pages":{} }]'),null);assert.equal(inspectRecords('[{"id":"a"},{"id":"a"}]'),null);assert.equal(inspectRecords('[]').missing,0);
```

## Accessibility, troubleshooting and safety

Invalid record structures or duplicate IDs clear stale results. Filter by actual state counts, not JS truthiness; never collapse false/zero into missing.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

No external dataset repair or data collection; inspect fictional scalar records locally.

## Verification

```sh
cd missing-data-inspector
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
