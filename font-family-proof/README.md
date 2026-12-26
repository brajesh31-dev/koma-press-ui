# Font Family Proof

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/font-family-proof/) · [Local demo](index.html) · [Runtime](font-family-proof.js) · [Styles](font-family-proof.css) · [Verification](verify.cjs)

Edit a single-line specimen, choose a browser-native generic font family and font size, and measure its real rendered width and height. No external font downloads are used.

## Developer contract

Labeled text, select and range; measured width, height and computed family available in text. Typeface and size update directly without animation.

`validSpecimen(family,size)` constrains generic native families and font size. `mountFontFamily(root)` measures actual browser-rendered width/height and reports computed CSS family/size using ResizeObserver. Exposes copied metrics/destroy and `koma-font-family` events; no external font requests.

### Actual public exports

- `const FAMILIES=Object.freeze(['serif','sans-serif','monospace','system-ui'])`
- `function validSpecimen(family,size)`
- `mountFontFamily(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-font-family` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-font-family-proof`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/font-family-proof/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountFontFamily} from './font-family-proof.js';
// Use the complete, unchanged section data-control aria-label="Font Family Proof" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Font Family Proof\"]");
if (root) {
  const control = mountFontFamily(root);
  root.addEventListener('koma-font-family', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Font Family Proof">`. Selected native controls from its actual markup:

- `<input id="sample" data-text maxlength="120" value="Koma Press 0123 — Ink">`
- `<select id="family" data-family>`
- `<input id="size" data-size type="range" min="14" max="34" step="2" value="24">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

serif24 and system-ui34 accepted; unknown family and monospace15 invalid. Compare width/height from actual rendered specimen with computed family/size.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validSpecimen}=await import('./font-family-proof.js');assert(validSpecimen('serif',24));assert(validSpecimen('system-ui',34));assert(!validSpecimen('untrusted',24));assert(!validSpecimen('monospace',15));
```

## Accessibility, troubleshooting and safety

Generic family maps to host fonts, so metrics differ per platform. Wait for ResizeObserver/DOM measurement; don't claim specific font file or downloaded font.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local generic font proof; no remote font requests or licensed font redistribution.

## Verification

```sh
cd font-family-proof
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
