# Sparkline

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/sparkline/) · [Local demo](index.html) · [Runtime](sparkline.js) · [Styles](sparkline.css) · [Verification](verify.cjs)

Enter actual ordered numeric samples to draw a miniature line chart. Inspect any sample with keyboard or touch and see the exact minimum, maximum and net change.

## Developer contract

Labeled input and native sample slider, text summary and complete accessible sample list. Selected sample moves on the actual plot; reduced motion removes the point transition.

`parseSeries(text)` validates a comma-separated ordered decimal series; `sparklineData(values)` computes extrema, net change and scaled SVG coordinates (flat series at center). `mountSparkline(root)` provides copied state, destroy and `koma-sparkline` selection events.

### Actual public exports

- `function parseSeries(value)`
- `function sparklineData(values)`
- `mountSparkline(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-sparkline` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,index:i,value:series[i]}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-sparkline`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/sparkline/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountSparkline} from './sparkline.js';
// Use the complete, unchanged section data-control aria-label="Sparkline" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Sparkline\"]");
if (root) {
  const control = mountSparkline(root);
  root.addEventListener('koma-sparkline', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Sparkline">`. Selected native controls from its actual markup:

- `<textarea id="series" data-series rows="2" spellcheck="false">`
- `<input id="sample" data-sample type="range" min="1" max="8" value="1">`
- `<output data-selected>`
- `<ol data-values>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Input -2.5,0,+3.2 and inspect actual samples; net change5.7. Flat sequence [3,3] draws a center-aligned line and real sample points. Empty comma token or NaN invalid.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const {parseSeries,sparklineData}=await import('./sparkline.js');assert.deepEqual(parseSeries('-2.5, 0, +3.2'),[-2.5,0,3.2]);assert.equal(parseSeries('1,,2'),null);assert.equal(parseSeries('1,1000001'),null);assert.equal(parseSeries('NaN,5'),null);assert.deepEqual(sparklineData([3,3]).points,[{x:12,y:53.5},{x:288,y:53.5}]);assert.equal(sparklineData([4,1,7]).change,3);
```

## Accessibility, troubleshooting and safety

If graph blank, validate comma-separated finite bounded numeric sequence. Select sample via actual native slider; do not derive sampled value from pixel coordinates.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This is local chart data, not real telemetry, forecasts or sensor analysis.

## Verification

```sh
cd sparkline
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
