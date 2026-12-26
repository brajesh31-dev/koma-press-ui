# Dependent Numeric Bounds

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/dependent-numeric-bounds/) · [Local demo](index.html) · [Runtime](dependent-numeric-bounds.js) · [Styles](dependent-numeric-bounds.css) · [Verification](verify.cjs)

Choose printing stock. Its permitted minimum, maximum and increment change instantly. Submit only a quantity that meets that stock’s actual rules.

## Developer contract

Stock and count labels, explicit bounds, aria-invalid and status; invalid count excluded from submission. The gauge moves when the valid quantity changes; reduced motion removes the transition.

API: `RULES` defines frozen stock limits; `validQuantity(stock, value)` checks the rule. `mountDependentBounds(root)` exposes `state()` and `destroy()` and dispatches `koma-dependent-bounds`. Invalid form state excludes both named hidden fields.

### Actual public exports

- `const RULES=Object.freeze…)`
- `function validQuantity(stock,value)`
- `mountDependentBounds(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-dependent-bounds` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,value:v}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-dependent-numeric-bounds`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/dependent-numeric-bounds/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDependentBounds} from './dependent-numeric-bounds.js';
// Use the complete, unchanged section data-control aria-label="Dependent Numeric Bounds" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Dependent Numeric Bounds\"]");
if (root) {
  const control = mountDependentBounds(root);
  root.addEventListener('koma-dependent-bounds', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Dependent Numeric Bounds">`. Selected native controls from its actual markup:

- `<form data-form novalidate>`
- `<select id="stock" data-stock>`
- `<input id="quantity" data-quantity type="number" required value="100" min="100" max="1000" step="50" aria-describedby="bounds">`
- `<output data-count>`
- `<input type="hidden" name="stock" data-named-stock>`
- `<input type="hidden" name="quantity" data-named-quantity>`
- `<button type="submit" data-apply>`
- `<button type="button" data-reset>`

Named form controls in the existing markup include `stock`, `quantity`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Choose newsprint and enter150 (valid); 125 is invalid. A card quantity120 is invalid under its separate rule. Switching stock updates actual min/max/step and revalidates current quantity.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const {validQuantity}=await import('./dependent-numeric-bounds.js');assert(validQuantity('newsprint',150));assert(!validQuantity('newsprint',125));assert(!validQuantity('card',120));assert(!validQuantity('__proto__',10));assert(!validQuantity('card',NaN));
```

## Accessibility, troubleshooting and safety

If named hidden fields absent, read the current stock-specific constraints, not the previous gauge. Do not programmatically change only the decorative position.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Stock rules are a fictional sample; host must verify actual press/material limits independently.

## Verification

```sh
cd dependent-numeric-bounds
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
