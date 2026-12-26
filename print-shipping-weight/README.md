# Print Shipping Weight

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/print-shipping-weight/) · [Local demo](index.html) · [Runtime](print-shipping-weight.js) · [Styles](print-shipping-weight.css) · [Verification](verify.cjs)

Calculate area from mm width/height, multiply by GSM to obtain grams per sheet, multiply whole sheet count, add entered packing grams. Shows estimated paper and total grams, and kilograms. No physical measurement, carrier rate, or real shipping quote implied. Inputs bounded to 1–2000 mm, 1–1000 GSM, 1–100000 whole sheets, packing 0–1000000 g. Invalid clears named result. `estimateWeight(width,height,gsm,quantity,packing)` computes real area/mass or null. `mountPrintShippingWeight(root)` exposes state/destroy and emits `koma-print-weight`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function estimateWeight(width,height,gsm,quantity,packing)`
- `mountPrintShippingWeight(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-print-weight` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,estimate:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-print-shipping-weight`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/print-shipping-weight/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountPrintShippingWeight} from './print-shipping-weight.js';
// Use the complete, unchanged section data-shipping-weight aria-label="Print shipping weight" markup from index.html.
const root = document.querySelector("[data-shipping-weight][aria-label=\"Print shipping weight\"]");
if (root) {
  const control = mountPrintShippingWeight(root);
  root.addEventListener('koma-print-weight', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-shipping-weight aria-label="Print shipping weight">`. Selected native controls from its actual markup:

- `<form data-weight-form novalidate>`
- `<input id="paper-width" data-width type="number" min="1" max="2000" step="any" value="210">`
- `<input id="paper-height" data-height type="number" min="1" max="2000" step="any" value="297">`
- `<input id="paper-gsm" data-gsm type="number" min="1" max="1000" step="any" value="80">`
- `<input id="paper-quantity" data-quantity type="number" min="1" max="100000" step="1" value="100">`
- `<input id="paper-tare" data-tare type="number" min="0" max="1000000" step="any" value="100">`
- `<input type="hidden" name="estimatedGrams" data-hidden>`
- `<button data-reset type="button">`

Named form controls in the existing markup include `estimatedGrams`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

210×297 mm at80 GSM and100 sheets gives 498.96 g paper, +100 g packing =598.96 g total. Fractional sheet quantity1.5 invalid.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{estimateWeight}=await import('./print-shipping-weight.js');const a=estimateWeight(210,297,80,100,100);assert(Math.abs(a.paperGrams-498.96)<1e-9);assert(Math.abs(a.totalGrams-598.96)<1e-9);assert.equal(estimateWeight(1000,1000,200,10,100).totalGrams,2100);assert.equal(estimateWeight(210,297,80,1.5,0),null);assert.equal(estimateWeight(0,297,80,100,0),null);
```

## Accessibility, troubleshooting and safety

If estimate missing, inspect positive dimensions/GSM/integer sheets and packing bounds. Use original numeric result rather than displayed rounding.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Estimated paper mass only; physical coatings, humidity, actual packaging and carrier quotes are outside the model.

## Verification

```sh
cd print-shipping-weight
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
