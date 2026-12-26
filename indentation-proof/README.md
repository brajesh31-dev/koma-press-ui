# Indentation Proof

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/indentation-proof/) · [Local demo](index.html) · [Runtime](indentation-proof.js) · [Styles](indentation-proof.css) · [Verification](verify.cjs)

Edit a paragraph and change its actual CSS first-line indent, from a hanging indent to a positive inset. Inspect the computed indent and measured first glyph offset.

## Developer contract

Labeled text editor and native slider, actual computed and measured offsets. Indentation updates directly without animation.

`indentValue(n)` validates the four-pixel step. `mountIndentation(root)` sets actual CSS text-indent and measures the first non-whitespace glyph against the paragraph bounds using Range, exposing copied measurements/destroy and `koma-indentation` events.

### Actual public exports

- `function indentValue(n)`
- `mountIndentation(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-indentation` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...current}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-indentation-proof`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/indentation-proof/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountIndentation} from './indentation-proof.js';
// Use the complete, unchanged section data-control aria-label="Indentation Proof" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Indentation Proof\"]");
if (root) {
  const control = mountIndentation(root);
  root.addEventListener('koma-indentation', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Indentation Proof">`. Selected native controls from its actual markup:

- `<textarea id="sample" rows="3" data-text maxlength="300">`
- `<input id="indent" data-range type="range" min="-16" max="64" step="4" value="16">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Set indent−16 hanging, +64 positive; non-four-pixel5 invalid. Inspect computed CSS indent and actual first non-whitespace glyph offset.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{indentValue}=await import('./indentation-proof.js');assert.equal(indentValue(-16),-16);assert.equal(indentValue(64),64);assert.equal(indentValue(5),null);assert.equal(indentValue(68),null);
```

## Accessibility, troubleshooting and safety

Measurement requires nonempty renderable text; leading whitespace should not become an artificial first glyph. Compare paragraph bounds and measured Range, not guessed indent.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local CSS layout proof; no real printed document measurement.

## Verification

```sh
cd indentation-proof
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
