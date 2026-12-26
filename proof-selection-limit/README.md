# Proof Selection Limit

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/proof-selection-limit/) · [Local demo](index.html) · [Runtime](proof-selection-limit.js) · [Styles](proof-selection-limit.css) · [Verification](verify.cjs)

Choose one to three of six native named proof checkboxes. A fourth choice is rejected immediately without changing prior checked values, and a readable status explains capacity. User can remove any choice and add another. Zero choices disable local review; reviewed values preserve actual named FormData order. Clear/reset restore empty/default values. This is a quota selection, not a bulk checklist, radio card or transfer list. `canSelect(currentCount,limit)` validates remaining capacity; `mountProofLimit(root)` exposes state/destroy and emits `koma-proof-limit`. No storage or submission.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function canSelect(currentCount,limit=3)`
- `mountProofLimit(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-proof-limit` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-proof-selection-limit`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/proof-selection-limit/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountProofLimit} from './proof-selection-limit.js';
// Use the complete, unchanged section data-proof-limit aria-label="Proof selection limit" markup from index.html.
const root = document.querySelector("[data-proof-limit][aria-label=\"Proof selection limit\"]");
if (root) {
  const control = mountProofLimit(root);
  root.addEventListener('koma-proof-limit', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-proof-limit aria-label="Proof selection limit">`. Selected native controls from its actual markup:

- `<form data-limit-form novalidate>`
- `<input name="proof" value="cover" type="checkbox" checked>`
- `<input name="proof" value="title" type="checkbox">`
- `<input name="proof" value="lettering" type="checkbox">`
- `<input name="proof" value="color" type="checkbox">`
- `<input name="proof" value="binding" type="checkbox">`
- `<input name="proof" value="trim" type="checkbox">`
- `<output data-count>`

Named form controls in the existing markup include `proof`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Select three of the six named proofs, then attempt fourth; it must be rejected without clearing prior choices. Uncheck a selected item, choose the fourth successfully, and review real ordered FormData.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{canSelect}=await import('./proof-selection-limit.js');assert(canSelect(2));assert(!canSelect(3));assert(!canSelect(-1));assert(!canSelect(1.5));
```

## Accessibility, troubleshooting and safety

If review disabled, inspect checked count: zero is not a valid review collection. Check status after rejected choice and preserve native checkbox focus.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This is a local quota selection, not actual print approval, storage or external workflow.

## Verification

```sh
cd proof-selection-limit
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
