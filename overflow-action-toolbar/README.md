# Overflow Action Toolbar

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/overflow-action-toolbar/) · [Local demo](index.html) · [Runtime](overflow-action-toolbar.js) · [Styles](overflow-action-toolbar.css) · [Verification](verify.cjs)

Resize the toolbar to move actual controls into a More disclosure. Every visible or overflow action edits the same proof preview, and state follows the control wherever it moves.

## Developer contract

Real action buttons maintain pressed state, More disclosure, Escape dismissal and focus restoration on resize. Preview style updates from actions; no nonessential movement.

`visibleCount(width,widths,moreWidth,gap)` calculates a fitting prefix from measured button widths. `mountOverflowToolbar(root)` moves the same real button nodes using ResizeObserver, preserves actual formatting, provides accessible disclosure and Escape/focus recovery, and exposes state/destroy and `koma-overflow-toolbar` events.

### Actual public exports

- `const ACTIONS=Object.freeze(['Bold','Italic','Underline','Center','Reset'])`
- `function visibleCount(width,widths,moreWidth,gap=5)`
- `mountOverflowToolbar(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-overflow-toolbar` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,count,active:{...flags}}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-overflow-action-toolbar`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/overflow-action-toolbar/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountOverflowToolbar} from './overflow-action-toolbar.js';
// Use the complete, unchanged section data-control aria-label="Overflow Action Toolbar" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Overflow Action Toolbar\"]");
if (root) {
  const control = mountOverflowToolbar(root);
  root.addEventListener('koma-overflow-toolbar', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Overflow Action Toolbar">`. Selected native controls from its actual markup:

- `<textarea id="proof" data-text rows="2">`
- `<button data-more type="button" aria-controls="overflow-menu" aria-expanded="false" hidden>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Given width200 and action widths40,50,60, More30, all 3 fit; width125 fits one and More. Resize actual container, action moving into More must retain pressed state.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{visibleCount}=await import('./overflow-action-toolbar.js');assert.equal(visibleCount(200,[40,50,60],30),3);assert.equal(visibleCount(125,[40,50,60],30),1);assert.equal(visibleCount(75,[40,50],30),1);assert.equal(visibleCount(20,[40],30),0);
```

## Accessibility, troubleshooting and safety

More disclosure is shown only when needed; focus should recover if active button moves. Avoid duplicate action nodes or simulated hidden state; wait for ResizeObserver.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local actual formatting controls only, not cross-application actions.

## Verification

```sh
cd overflow-action-toolbar
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
