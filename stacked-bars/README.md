# Stacked Bars

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/stacked-bars/) · [Local demo](index.html) · [Runtime](stacked-bars.js) · [Styles](stacked-bars.css) · [Verification](verify.cjs)

Change ink-category counts per print run and toggle which categories appear. Compare the exact visible subtotals and original totals against one shared scale.

## Developer contract

Labeled number fields, native checkboxes, numeric totals and direct text segment values; color never conveys category alone. The grouped colored segments resize when values or legend filters change; reduced motion removes transition.

`stackGeometry(groups, visible)` validates a 3×3 count grid and category flags; computes shared visible scale, original totals, visible subtotals and exact normalized segment widths. `mountStackedBars(root)` exposes copied state/destroy and `koma-stacked-bars` events.

### Actual public exports

- `const CATEGORIES=Object.freeze(['Black','Accent','Blank']),GROUPS=Object.freeze(['Cover','Chapter','Insert'])`
- `function stackGeometry(groups,visible)`
- `mountStackedBars(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-stacked-bars` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,scale:data.scale,visibleTotals:data.rows.map(r=>r.visibleTotal)}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-stacked-bars`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/stacked-bars/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountStackedBars} from './stacked-bars.js';
// Use the complete, unchanged section data-control aria-label="Stacked Bars" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Stacked Bars\"]");
if (root) {
  const control = mountStackedBars(root);
  root.addEventListener('koma-stacked-bars', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Stacked Bars">`. Selected native controls from its actual markup:

- `<input type="checkbox" data-legend value="0" checked>`
- `<input type="checkbox" data-legend value="1" checked>`
- `<input type="checkbox" data-legend value="2" checked>`
- `<input id="g-0-0" data-group="0" data-category="0" type="number" min="0" max="1000" step="1" required value="10">`
- `<input id="g-0-1" data-group="0" data-category="1" type="number" min="0" max="1000" step="1" required value="3">`
- `<input id="g-0-2" data-group="0" data-category="2" type="number" min="0" max="1000" step="1" required value="2">`
- `<input id="g-1-0" data-group="1" data-category="0" type="number" min="0" max="1000" step="1" required value="14">`
- `<input id="g-1-1" data-group="1" data-category="1" type="number" min="0" max="1000" step="1" required value="6">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

For grid [[10,3,2],[14,6,10],[5,7,0]], hide Accent; totals15,30,12 remain, visible totals12,24,5 share scale24.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{stackGeometry}=await import('./stacked-bars.js');const data=stackGeometry([[10,3,2],[14,6,10],[5,7,0]],[true,false,true]);assert.equal(data.scale,24);assert.deepEqual(data.rows.map(r=>r.visibleTotal),[12,24,5]);assert.deepEqual(data.rows.map(r=>r.total),[15,30,12]);assert.equal(data.rows[0].segments[0].width,1000/24);assert.equal(stackGeometry([[1,2,3],[4,5,6],[7,8,9]],[false,false,false]).scale,0);assert.equal(stackGeometry([[1,-2,3],[4,5,6],[7,8,9]],[true,true,true]),null);
```

## Accessibility, troubleshooting and safety

If all categories hidden, visible scale0 and totals remain; do not misinterpret hidden as deleted. Negative values invalid. Check legend labels and exact totals.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local counts only; no actual inventory/account changes.

## Verification

```sh
cd stacked-bars
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
