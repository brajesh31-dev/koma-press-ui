# Letter Spacing Proof

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/letter-spacing-proof/) · [Local demo](index.html) · [Runtime](letter-spacing-proof.js) · [Styles](letter-spacing-proof.css) · [Verification](verify.cjs)

Edit a single-line proof and adjust the actual CSS letter spacing. Compare its measured rendered width against the same text at zero spacing.

## Developer contract

Labeled editable text and native slider, real pixel measurements in readable text. Text spacing changes directly, avoiding nonessential motion.

`trackingValue(n)` validates the bounded half-pixel spacing. `mountLetterSpacing(root)` measures actual CSS text width and zero-spacing reference with getBoundingClientRect and ResizeObserver; copied measurements and `koma-letter-spacing` events contain spacing, width, baseline and delta.

### Actual public exports

- `function trackingValue(n)`
- `mountLetterSpacing(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-letter-spacing` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-letter-spacing-proof`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/letter-spacing-proof/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountLetterSpacing} from './letter-spacing-proof.js';
// Use the complete, unchanged section data-control aria-label="Letter Spacing Proof" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Letter Spacing Proof\"]");
if (root) {
  const control = mountLetterSpacing(root);
  root.addEventListener('koma-letter-spacing', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Letter Spacing Proof">`. Selected native controls from its actual markup:

- `<input id="sample" data-text maxlength="120" value="KOMA PRESS — INK PROOF">`
- `<input id="tracking" type="range" min="-2" max="8" step=".5" value="0" data-range>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Set tracking−2 or2.5 accepted; 2.25 and9 rejected by half-pixel lattice. Compare real measured width with zero-spacing reference at same text/font.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{trackingValue}=await import('./letter-spacing-proof.js');assert.equal(trackingValue(-2),-2);assert.equal(trackingValue(2.5),2.5);assert.equal(trackingValue(2.25),null);assert.equal(trackingValue(9),null);
```

## Accessibility, troubleshooting and safety

Width depends on actual loaded generic fonts and browser zoom, not a universal constant. Wait for resize measurement after layout changes; don't infer from character count.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local typographic proof, not a print measurement or external font request.

## Verification

```sh
cd letter-spacing-proof
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
