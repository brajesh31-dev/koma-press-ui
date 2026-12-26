# Percentage Calculator

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/percentage-calculator/) · [Local demo](index.html) · [Runtime](percentage-calculator.js) · [Styles](percentage-calculator.css) · [Verification](verify.cjs)

Calculate percent of a number, part as percentage of whole, or relative change (new−old)/|old|. Signed values allowed within ±1 billion and finite results only. Whole/old denominator cannot be zero. Actual result is reflected in local named FormData; visual bar is clamped 0–100% magnitude and negative values distinguished. Display rounds to six decimals (or scientific notation for very large/tiny values). `calculatePercentage(mode,a,b)` returns exact JS numeric result, percent and unit or null; `mountPercentageCalculator(root)` exposes state/destroy and emits `koma-percentage-calculator`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `const MODES=Object.freeze…)`
- `function calculatePercentage(mode,a,b)`
- `mountPercentageCalculator(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-percentage-calculator` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,calculation:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-percentage-calculator`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/percentage-calculator/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountPercentageCalculator} from './percentage-calculator.js';
// Use the complete, unchanged section data-percentage-calculator aria-label="Percentage calculator" markup from index.html.
const root = document.querySelector("[data-percentage-calculator][aria-label=\"Percentage calculator\"]");
if (root) {
  const control = mountPercentageCalculator(root);
  root.addEventListener('koma-percentage-calculator', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-percentage-calculator aria-label="Percentage calculator">`. Selected native controls from its actual markup:

- `<form data-percent-form novalidate>`
- `<select id="percent-mode" data-mode>`
- `<input data-a type="number" step="any" min="-1000000000" max="1000000000" value="25" required>`
- `<input data-b type="number" step="any" min="-1000000000" max="1000000000" value="80" required>`
- `<output data-result>`
- `<input type="hidden" name="result" data-hidden>`
- `<button type="button" data-reset>`

Named form controls in the existing markup include `result`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Of mode 25% of 80 =20; ratio 1 of4=25%; signed change −100 to−80 is +20% using absolute old denominator. Zero denominator invalid rather than infinity.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{calculatePercentage}=await import('./percentage-calculator.js');assert.deepEqual(calculatePercentage('of',25,80),{result:20,percent:25,unit:''});assert.equal(calculatePercentage('ratio',1,4).result,25);assert.equal(calculatePercentage('change',-100,-80).result,20);assert.equal(calculatePercentage('ratio',1,0),null);assert.equal(calculatePercentage('change',0,10),null);assert.equal(calculatePercentage('of',1e10,2),null);
```

## Accessibility, troubleshooting and safety

If bar saturated, read exact numeric result, not graphic width. Invalid/out-of-bound fields remove result FormData. Input display rounding can differ from exact JS value.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Pure arithmetic only, not financial recommendations or trusted transaction data.

## Verification

```sh
cd percentage-calculator
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
