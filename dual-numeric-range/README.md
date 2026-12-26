# Dual Numeric Range

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/dual-numeric-range/) · [Local demo](index.html) · [Runtime](dual-numeric-range.js) · [Styles](dual-numeric-range.css) · [Verification](verify.cjs)

Choose lower/upper integer endpoints in 0–100 with at least five units between. Native sliders clamp one moving endpoint without shifting the other. Numeric fields reject invalid values and clear local FormData while showing the previous valid band. `validRange(low,high)` validates; `moveEndpoint(low,high,which,value)` calculates a bounded endpoint; `mountDualRange(root)` exposes state/destroy and emits `koma-dual-range`. Reduced-motion disables strip transitions.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `const MIN_GAP=5`
- `function validRange(low,high)`
- `function moveEndpoint(low,high,which,value)`
- `mountDualRange(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-dual-range` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,range:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-dual-numeric-range`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/dual-numeric-range/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDualRange} from './dual-numeric-range.js';
// Use the complete, unchanged section data-dual-range aria-label="Dual numeric range" markup from index.html.
const root = document.querySelector("[data-dual-range][aria-label=\"Dual numeric range\"]");
if (root) {
  const control = mountDualRange(root);
  root.addEventListener('koma-dual-range', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-dual-range aria-label="Dual numeric range">`. Selected native controls from its actual markup:

- `<form data-range-form novalidate>`
- `<input id="low-slider" data-low-slider type="range" min="0" max="100" step="1" value="20">`
- `<input id="low-value" data-low type="number" min="0" max="100" step="1" value="20">`
- `<input id="high-slider" data-high-slider type="range" min="0" max="100" step="1" value="80">`
- `<input id="high-value" data-high type="number" min="0" max="100" step="1" value="80">`
- `<output data-range-out>`
- `<input type="hidden" name="minimum" data-hidden-low>`
- `<input type="hidden" name="maximum" data-hidden-high>`

Named form controls in the existing markup include `minimum`, `maximum`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

20–80 endpoints, move low toward100 →75–80; move high toward0 →20–25. Numeric input outside five-unit gap invalid rather than pushing the opposite endpoint.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validRange,moveEndpoint}=await import('./dual-numeric-range.js');assert(validRange(0,5));assert(!validRange(0,4));assert(!validRange(2.5,9));assert.deepEqual(moveEndpoint(20,80,'low',100),{low:75,high:80});assert.deepEqual(moveEndpoint(20,80,'high',0),{low:20,high:25});
```

## Accessibility, troubleshooting and safety

If the numeric range report is invalid but the prior strip remains visible, correct numeric fields to restore named min/max. Native range and numeric inputs synchronize on valid edits.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Do not use local interval as physical measurement or trusted bounds enforcement elsewhere.

## Verification

```sh
cd dual-numeric-range
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
