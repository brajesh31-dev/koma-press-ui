# Hyphenation Proof

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/hyphenation-proof/) · [Local demo](index.html) · [Runtime](hyphenation-proof.js) · [Styles](hyphenation-proof.css) · [Verification](verify.cjs)

Change the native CSS hyphenation mode, proof language and column width. Inspect actual computed mode, rendered column width, wrapped line count and overflow; automatic breaks depend on browser dictionaries.

## Developer contract

Native text input, labeled language/mode and width controls, real CSS support and measured layout feedback. Text reflows directly, without animation.

`validOptions(mode,lang,width)` validates native mode, language and requested width. `mountHyphenation(root)` applies actual CSS hyphens, lang and column width, reports computed mode, measured width, line count, horizontal overflow and CSS support, and emits `koma-hyphenation`. It does not claim dictionary availability from CSS support; manual soft-hyphen wrapping is verified against none.

### Actual public exports

- `function validOptions(mode,lang,width)`
- `mountHyphenation(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-hyphenation` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-hyphenation-proof`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/hyphenation-proof/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountHyphenation} from './hyphenation-proof.js';
// Use the complete, unchanged section data-control aria-label="Hyphenation Proof" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Hyphenation Proof\"]");
if (root) {
  const control = mountHyphenation(root);
  root.addEventListener('koma-hyphenation', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Hyphenation Proof">`. Selected native controls from its actual markup:

- `<textarea id="sample" data-text maxlength="400" rows="3">`
- `<select id="mode" data-mode>`
- `<select id="lang" data-lang>`
- `<input id="width" type="range" data-width min="110" max="280" step="10" value="170">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Manual English at width170 valid; language xx invalid, width175 not accepted. Compare manual soft hyphen and none; actual dictionary-dependent auto breaks may vary.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validOptions}=await import('./hyphenation-proof.js');assert(validOptions('manual','en',170));assert(!validOptions('auto','xx',170));assert(!validOptions('none','en',175));
```

## Accessibility, troubleshooting and safety

CSS.supports(hyphens:auto) is not proof dictionary available. Inspect actual computed mode, measured width, line count and horizontal overflow per browser.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local text reflow, no remote language processing or external font.

## Verification

```sh
cd hyphenation-proof
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
