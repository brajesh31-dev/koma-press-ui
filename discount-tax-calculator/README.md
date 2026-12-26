# Discount and Tax

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/discount-tax-calculator/) · [Local demo](index.html) · [Runtime](discount-tax-calculator.js) · [Styles](discount-tax-calculator.css) · [Verification](verify.cjs)

Enter unit price in currency units with up to two decimal places, whole quantity, discount and tax rates (0–100%, two decimal places). Parse to integer cents and basis points; use half-up cent rounding per adjustment, discount applied before tax. Outputs subtotal, discount, net, tax and total. No actual checkout, currency, tax or financial advice; rates are user inputs. `parseHundredths(value,max)`, `calculateInvoice(priceCents,quantity,discountBps,taxBps)` and `centsText(value)` use real integer-cent calculations. Invalid fields clear named totalCents FormData. `mountDiscountTax(root)` exposes state/destroy and emits `koma-discount-tax`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function parseHundredths(value,max)`
- `function calculateInvoice(priceCents,quantity,discountBps,taxBps)`
- `function centsText(value)`
- `mountDiscountTax(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-discount-tax` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,invoice:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-discount-tax-calculator`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/discount-tax-calculator/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDiscountTax} from './discount-tax-calculator.js';
// Use the complete, unchanged section data-discount-tax aria-label="Discount and tax calculator" markup from index.html.
const root = document.querySelector("[data-discount-tax][aria-label=\"Discount and tax calculator\"]");
if (root) {
  const control = mountDiscountTax(root);
  root.addEventListener('koma-discount-tax', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-discount-tax aria-label="Discount and tax calculator">`. Selected native controls from its actual markup:

- `<form data-tax-form novalidate>`
- `<input id="tax-price" data-price type="number" min="0" max="1000000" step=".01" value="12.50" inputmode="decimal">`
- `<input id="tax-quantity" data-quantity type="number" min="1" max="10000" step="1" value="3">`
- `<input id="tax-discount" data-discount type="number" min="0" max="100" step=".01" value="10">`
- `<input id="tax-rate" data-tax type="number" min="0" max="100" step=".01" value="8">`
- `<input type="hidden" name="totalCents" data-hidden>`
- `<button type="button" data-reset>`

Named form controls in the existing markup include `totalCents`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Price1250 cents ×3 =3750; 10% discount375, net3375; 8% tax270, total3645 cents. Tiny 5-cent example maintains half-up per-adjustment rounding.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{parseHundredths,calculateInvoice}=await import('./discount-tax-calculator.js');assert.equal(parseHundredths('.5',10000),50);assert.equal(parseHundredths('2.345',10000),null);assert.deepEqual(calculateInvoice(1250,3,1000,800),{subtotal:3750,discount:375,net:3375,tax:270,total:3645});assert.deepEqual(calculateInvoice(5,1,1000,1250),{subtotal:5,discount:1,net:4,tax:1,total:5});assert.equal(calculateInvoice(100000000,10000,0,10000).total,2000000000000);assert.equal(calculateInvoice(1,1.5,0,0),null);
```

## Accessibility, troubleshooting and safety

Validate currency input to two decimals and rate percentages to0–100; three decimals rejected rather than silently rounding. A 100% discount yields valid zero.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Rates provided by caller; not tax, financial or checkout advice and no currency inference.

## Verification

```sh
cd discount-tax-calculator
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
