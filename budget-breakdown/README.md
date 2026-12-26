# Budget Breakdown

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/budget-breakdown/) · [Local demo](index.html) · [Runtime](budget-breakdown.js) · [Styles](budget-breakdown.css) · [Verification](verify.cjs)

Edit a nonnegative budget and up to eight named expense rows, each 0–1,000,000 currency units with up to two decimal places. All calculations use integer cents, exact spent/remaining and over-budget status from current rows. Add/remove rows, reset sample and view actual FormData. No financial advice, account data or persistence. `parseAmount(value)` parses cents; `budgetTotals(budget,items)` computes exact sum and remaining or null if invalid. `mountBudgetBreakdown(root)` exposes state/destroy and emits `koma-budget-breakdown`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function parseAmount(value)`
- `function budgetTotals(budget,items)`
- `mountBudgetBreakdown(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-budget-breakdown` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,budget:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-budget-breakdown`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/budget-breakdown/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountBudgetBreakdown} from './budget-breakdown.js';
// Use the complete, unchanged section data-budget-breakdown aria-label="Budget breakdown" markup from index.html.
const root = document.querySelector("[data-budget-breakdown][aria-label=\"Budget breakdown\"]");
if (root) {
  const control = mountBudgetBreakdown(root);
  root.addEventListener('koma-budget-breakdown', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-budget-breakdown aria-label="Budget breakdown">`. Selected native controls from its actual markup:

- `<form data-budget-form novalidate>`
- `<input id="budget-total" data-budget type="number" min="0" max="1000000" step=".01" value="100">`
- `<button data-add type="button">`
- `<input type="hidden" name="budgetCents" data-hidden-budget>`
- `<input type="hidden" name="spentCents" data-hidden-spent>`
- `<input type="hidden" name="remainingCents" data-hidden-remain>`
- `<button data-reset type="button">`

Named form controls in the existing markup include `budgetCents`, `spentCents`, `remainingCents`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

A budget10000 cents with entries totaling10010 means remaining−10, deliberately visible overbudget state; initial demo spent6500 leaves3500.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{parseAmount,budgetTotals}=await import('./budget-breakdown.js');assert.equal(parseAmount('0.01'),1);assert.equal(parseAmount('.2'),20);assert.equal(parseAmount('1.001'),null);assert.deepEqual(budgetTotals(100,[{name:'a',cents:101}]),{budget:100,spent:101,remaining:-1});assert.equal(budgetTotals(100,[{name:' ',cents:1}]),null);
```

## Accessibility, troubleshooting and safety

Preserve integer cents. Blank expense name invalid and clears named output, not omitted from a false total. Add/remove only actual bounded rows.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This demonstration does not access bank data or make financial recommendations, persist spending or send it externally.

## Verification

```sh
cd budget-breakdown
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
