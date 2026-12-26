# Heatmap

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/heatmap/) · [Local demo](index.html) · [Runtime](heatmap.js) · [Styles](heatmap.css) · [Verification](verify.cjs)

Inspect a real numeric proof matrix. Move between cells with arrow keys or touch, change the selected value, and see the corresponding density band and summary.

## Developer contract

Real table, row and column labels, exact numeric values, fixed-scale legend and roving keyboard focus. Cell density changes on editing; reduced motion removes transitions.

`densityBand(value)` returns one of four fixed numeric bands or null; `nextCell(index,key)` computes bounded grid navigation. `mountHeatmap(root)` exposes copied state/destroy and `koma-heatmap` events. Invalid edits do not overwrite prior matrix values; all four cell text colors exceed 4.5:1 contrast.

### Actual public exports

- `const INITIAL=Object.freeze([12,34,56,78,95,20,45,68,84,100,0,28,49,70,90,8,22,52,76,88])`
- `function densityBand(value)`
- `function nextCell(index,key)`
- `mountHeatmap(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-heatmap` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,cell:cellName(selected),value:values[selected],valid}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-heatmap`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/heatmap/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountHeatmap} from './heatmap.js';
// Use the complete, unchanged section data-control aria-label="Heatmap" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Heatmap\"]");
if (root) {
  const control = mountHeatmap(root);
  root.addEventListener('koma-heatmap', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Heatmap">`. Selected native controls from its actual markup:

- `<input id="density" data-edit type="number" min="0" max="100" step="1" required>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Cell values0–24 band0, 25–49 band1,50–74 band2,75–100 band3. ArrowRight at right edge stays, Home/End jump row endpoints.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{densityBand,nextCell}=await import('./heatmap.js');assert.deepEqual([0,24,25,49,50,74,75,100].map(densityBand),[0,0,1,1,2,2,3,3]);assert.equal(densityBand(-1),null);assert.equal(densityBand(1.5),null);assert.equal(nextCell(4,'ArrowRight'),4);assert.equal(nextCell(0,'ArrowUp'),0);assert.equal(nextCell(8,'Home'),5);assert.equal(nextCell(8,'End'),9);assert.equal(nextCell(4,'ArrowDown'),9);
```

## Accessibility, troubleshooting and safety

Invalid numeric edit retains previous matrix rather than writing bad value. Keyboard focus follows actual cells; read label and exact density, not color only.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local proof matrix, not physical heat or calibrated measurement.

## Verification

```sh
cd heatmap
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
