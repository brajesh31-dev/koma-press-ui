# Focusable Reading Order

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/focusable-reading-order/) · [Local demo](index.html) · [Runtime](focusable-reading-order.js) · [Styles](focusable-reading-order.css) · [Verification](verify.cjs)

Reverse the visible layout without moving the underlying controls, compare actual visual and DOM order, then synchronize DOM order to repair the keyboard sequence.

## Developer contract

Named sample controls, actual visual and DOM order readouts, keyboard focus feedback, nontrapping Tab. Actual CSS order and DOM order change directly; no visual-only transition.

`visualSequence(rectangles)` uses actual measured positions to derive the visible order. `mountReadingOrder(root)` compares CSS visual order against DOM focus order, reverses using CSS, repairs by moving the same actual DOM buttons and records observed scoped Tab focus steps without trapping navigation. Exposes state/destroy and `koma-reading-order` events. This is an accessibility repair control, not a generic item reorder or static skipped-field inspector.

### Actual public exports

- `const LABELS=Object.freeze…)`
- `function visualSequence(rectangles)`
- `mountReadingOrder(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-reading-order` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current,observed:[...observed]}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-focusable-reading-order`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/focusable-reading-order/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountReadingOrder} from './focusable-reading-order.js';
// Use the complete, unchanged section data-control aria-label="Focusable Reading Order" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Focusable Reading Order\"]");
if (root) {
  const control = mountReadingOrder(root);
  root.addEventListener('koma-reading-order', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Focusable Reading Order">`. Selected native controls from its actual markup:

- `<button type="button" data-reverse>`
- `<button type="button" data-sync>`
- `<button type="button" data-reset>`
- `<button data-start type="button">`
- `<button data-card="cover" type="button">`
- `<button data-card="chapter" type="button">`
- `<button data-card="credits" type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Measured rectangles a(top10,left50), b(top10,left20), c(top70,left20) derive visual b,a,c. Reverse CSS visual order without DOM movement, then repair by moving same native buttons.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{visualSequence}=await import('./focusable-reading-order.js');assert.deepEqual(visualSequence([{id:'a',top:10,left:50},{id:'b',top:10,left:20},{id:'c',top:70,left:20}]),['b','a','c']);
```

## Accessibility, troubleshooting and safety

Read actual DOM and visual sequences and Tab focus steps; matching position does not automatically imply keyboard order. Do not trap Tab or regenerate controls unnecessarily.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local accessibility experiment, not full-site certification or tracking.

## Verification

```sh
cd focusable-reading-order
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
