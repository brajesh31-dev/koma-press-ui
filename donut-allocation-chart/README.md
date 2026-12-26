# Donut Allocation Chart

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/donut-allocation-chart/) · [Local demo](index.html) · [Runtime](donut-allocation-chart.js) · [Styles](donut-allocation-chart.css) · [Verification](verify.cjs)

Edit four actual allocation quantities and select a category to inspect its precise percentage. The ring and accessible table are generated from the same values.

## Developer contract

Native labeled number fields and category buttons; exact counts, percentages and zero-total status in text. Ring sections and selected emphasis transition on change; reduced motion removes transitions.

`allocation(values)` validates four quantities and calculates numeric total, each share and accumulated arc start. `mountDonut(root)` exposes copied state/destroy and `koma-donut-allocation` selection events. Display shares round to two decimal places; arcs use unrounded shares.

### Actual public exports

- `const CATEGORIES=Object.freeze(['Black','Vermilion','Ochre','Reserve'])`
- `function allocation(values)`
- `mountDonut(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-donut-allocation` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,category:CATEGORIES[selected],total:data.total,value:s.value,percent:s.percent}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-donut-allocation-chart`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/donut-allocation-chart/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDonut} from './donut-allocation-chart.js';
// Use the complete, unchanged section data-control aria-label="Donut Allocation Chart" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Donut Allocation Chart\"]");
if (root) {
  const control = mountDonut(root);
  root.addEventListener('koma-donut-allocation', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Donut Allocation Chart">`. Selected native controls from its actual markup:

- `<input id="allocation-0" data-value type="number" min="0" max="1000" step="1" value="40" required>`
- `<input id="allocation-1" data-value type="number" min="0" max="1000" step="1" value="25" required>`
- `<input id="allocation-2" data-value type="number" min="0" max="1000" step="1" value="20" required>`
- `<input id="allocation-3" data-value type="number" min="0" max="1000" step="1" value="15" required>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Values [1,1,2,0] total4 yields25,25,50,0 percent with starts0,25,50,100. Zero total stays an explicit empty allocation.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{allocation}=await import('./donut-allocation-chart.js');assert.deepEqual(allocation([1,1,2,0]),{total:4,slices:[{value:1,percent:25,start:0},{value:1,percent:25,start:25},{value:2,percent:50,start:50},{value:0,percent:0,start:100}]});assert.equal(allocation([0,0,0,0]).total,0);assert.equal(allocation([0,1.5,2,3]),null);
```

## Accessibility, troubleshooting and safety

Visible rounded percentages may not add exactly100, but arcs use unrounded proportions. Fractional count invalid; select category button to inspect exact value.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

No portfolio, actual budget/financial advice or allocations beyond local data.

## Verification

```sh
cd donut-allocation-chart
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
