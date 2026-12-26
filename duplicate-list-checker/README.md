# Duplicate List Checker

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/duplicate-list-checker/) · [Local demo](index.html) · [Runtime](duplicate-list-checker.js) · [Styles](duplicate-list-checker.css) · [Verification](verify.cjs)

Paste a line-separated list and group actual equal values. Toggle case or edge-whitespace normalization and switch between duplicate groups and all groups.

## Developer contract

Labeled textarea, native checkboxes, text counts and table with actual line numbers. Matched rows fade briefly after changes; reduced motion removes animation.

`groupDuplicates(text,options)` groups actual normalized lines with original strings and 1-based line numbers, reporting total, unique, duplicate group and extra entry counts. `mountDuplicateChecker(root)` exposes copied state/destroy and `koma-duplicate-list` events with counts, no source text.

### Actual public exports

- `function groupDuplicates(text,`
- `mountDuplicateChecker(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-duplicate-list` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,total:data.total,unique:data.unique,duplicateGroups:data.duplicateGroups,extraEntries:data.extraEntries}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-duplicate-list-checker`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/duplicate-list-checker/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDuplicateChecker} from './duplicate-list-checker.js';
// Use the complete, unchanged section data-control aria-label="Duplicate List Checker" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Duplicate List Checker\"]");
if (root) {
  const control = mountDuplicateChecker(root);
  root.addEventListener('koma-duplicate-list', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Duplicate List Checker">`. Selected native controls from its actual markup:

- `<textarea id="list" data-list rows="7" maxlength="12000">`
- `<input data-case type="checkbox">`
- `<input data-trim type="checkbox" checked>`
- `<input data-only type="checkbox" checked>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Input a,A, leading-space a, blank line,B with ignoreCase+trim: total4 unique2 duplicate group1 extra entries2, original line numbers1,2,3,5 retained.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{groupDuplicates}=await import('./duplicate-list-checker.js');assert.deepEqual(groupDuplicates('a\nA\n a\n\nB',{ignoreCase:true,trim:true}),{total:4,unique:2,duplicateGroups:1,extraEntries:2,groups:[{key:'a',lines:[{number:1,raw:'a'},{number:2,raw:'A'},{number:3,raw:' a'}]},{key:'b',lines:[{number:5,raw:'B'}]}]});assert.equal(groupDuplicates(' a\na',{trim:false}).unique,2);assert.equal(groupDuplicates('__proto__\n__proto__').duplicateGroups,1);
```

## Accessibility, troubleshooting and safety

Without trimming, leading whitespace can distinguish entries. Blank line handling is source-defined; use actual totals and original line numbers, not only displayed group key.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local duplicate detection, no automatic deletion, deduplication or external processing.

## Verification

```sh
cd duplicate-list-checker
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
