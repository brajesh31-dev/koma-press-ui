# Aspect Ratio Calculator

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/aspect-ratio-calculator/) · [Local demo](index.html) · [Runtime](aspect-ratio-calculator.js) · [Styles](aspect-ratio-calculator.css) · [Verification](verify.cjs)

Set integer target ratio (1–1000 each) and lock either width or height. Calculates the other dimension using nearest-pixel rounding; both 1–100,000 px. GCD-reduced target and actual post-rounded ratios are shown separately. This is a mathematical dimension calculator, not a bitmap resize. Invalid calculations clear named width/height FormData. `gcd(a,b)` and `aspectDimensions(rw,rh,lock,pixels)` validate and compute exact integer dimensions. `mountAspectCalculator(root)` exposes state/destroy and emits `koma-aspect-ratio`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function gcd(a,b)`
- `function aspectDimensions(rw,rh,lock,pixels)`
- `mountAspectCalculator(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-aspect-ratio` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,dimensions:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-aspect-ratio-calculator`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/aspect-ratio-calculator/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountAspectCalculator} from './aspect-ratio-calculator.js';
// Use the complete, unchanged section data-aspect-calculator aria-label="Aspect ratio calculator" markup from index.html.
const root = document.querySelector("[data-aspect-calculator][aria-label=\"Aspect ratio calculator\"]");
if (root) {
  const control = mountAspectCalculator(root);
  root.addEventListener('koma-aspect-ratio', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-aspect-calculator aria-label="Aspect ratio calculator">`. Selected native controls from its actual markup:

- `<form data-ratio-form novalidate>`
- `<input id="ratio-w" data-rw type="number" min="1" max="1000" step="1" value="16">`
- `<input id="ratio-h" data-rh type="number" min="1" max="1000" step="1" value="9">`
- `<select id="ratio-lock" data-lock>`
- `<input id="ratio-pixels" data-pixels type="number" min="1" max="100000" step="1" value="1920">`
- `<output data-dimensions>`
- `<input type="hidden" name="width" data-hidden-w>`
- `<input type="hidden" name="height" data-hidden-h>`

Named form controls in the existing markup include `width`, `height`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Lock width1920 at16:9 gives 1920×1080; at3:2 width5 rounds height3, so actual reduced ratio5:3 differs from target ratio3:2.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{gcd,aspectDimensions}=await import('./aspect-ratio-calculator.js');assert.equal(gcd(1920,1080),120);assert.deepEqual(aspectDimensions(16,9,'width',1920),{width:1920,height:1080,ratioWidth:16,ratioHeight:9,actualWidth:16,actualHeight:9});assert.equal(aspectDimensions(1,1000,'height',1),null);assert.equal(aspectDimensions(0,1,'width',100),null);assert.deepEqual(aspectDimensions(3,2,'width',5),{width:5,height:3,ratioWidth:3,ratioHeight:2,actualWidth:5,actualHeight:3});
```

## Accessibility, troubleshooting and safety

If computed other dimension rounds outside1–100000, correct lock/ratio before reading named fields. A nonpositive ratio clears result. Keep actual pixel result distinct from target ratio.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Does not resample any image or affect an actual file.

## Verification

```sh
cd aspect-ratio-calculator
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
