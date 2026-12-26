# Code Wrap Preview

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/code-wrap-preview/) · [Local demo](index.html) · [Runtime](code-wrap-preview.js) · [Styles](code-wrap-preview.css) · [Verification](verify.cjs)

Paste or type code-like text and toggle preformatted wrapping. Change the actual column width and measure real horizontal overflow; the text is never executed.

## Developer contract

Labeled native text, wrap checkbox and width slider, measured horizontal overflow and preserved literal text. Text reflows directly without nonessential motion.

`validWidth` checks the requested bounded width. `mountCodeWrap(root)` applies actual pre/pre-wrap CSS, displays literal text and measures true client/scroll widths and height, exposing copied metrics/destroy and `koma-code-wrap` events. No text is executed.

### Actual public exports

- `function validWidth(value)`
- `mountCodeWrap(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-code-wrap` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-code-wrap-preview`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/code-wrap-preview/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountCodeWrap} from './code-wrap-preview.js';
// Use the complete, unchanged section data-control aria-label="Code Wrap Preview" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Code Wrap Preview\"]");
if (root) {
  const control = mountCodeWrap(root);
  root.addEventListener('koma-code-wrap', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Code Wrap Preview">`. Selected native controls from its actual markup:

- `<textarea id="sample" data-text rows="4" maxlength="1000">`
- `<input data-wrap type="checkbox">`
- `<input id="width" data-width type="range" min="110" max="320" step="10" value="200">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Requested width110 and320 valid; 115 and330 invalid. Toggle wrapping off/on and compare computed white-space, true scrollWidth/clientWidth and height for same long text.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validWidth}=await import('./code-wrap-preview.js');assert(validWidth(110));assert(validWidth(320));assert(!validWidth(115));assert(!validWidth(330));
```

## Accessibility, troubleshooting and safety

Actual overflow depends on font and viewport. Resize then wait for real measure; preserve preformatted text. Never interpret pasted text as executable code.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local code-like text only, never eval or execute; no external tools invoked by the component.

## Verification

```sh
cd code-wrap-preview
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
