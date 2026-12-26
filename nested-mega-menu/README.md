# Nested Mega Menu

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/nested-mega-menu/) · [Local demo](index.html) · [Runtime](nested-mega-menu.js) · [Styles](nested-mega-menu.css) · [Verification](verify.cjs)

Open a top category, expand a real nested group, and select an actual local destination. The detail panel changes and focus moves to its heading; Escape unwinds the disclosure levels.

## Developer contract

Native disclosure buttons with aria-expanded/controls, nested group focus and destination heading focus. Disclosure panel reveals briefly; reduced motion removes animation.

`findDestination(id)` resolves actual nested catalog records. `mountMegaMenu(root)` manages category/group disclosure, Escape unwinding, outside dismissal and selection with detail-heading focus. State and `koma-mega-menu` events expose category/group/selection; no network navigation.

### Actual public exports

- `const CATALOG=Object.freeze(raw.map(([id,label,groups])=>Object.freeze…)`
- `function findDestination(id)`
- `mountMegaMenu(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-mega-menu` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,category,group,selected}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-nested-mega-menu`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/nested-mega-menu/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountMegaMenu} from './nested-mega-menu.js';
// Use the complete, unchanged section data-control aria-label="Nested Mega Menu" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Nested Mega Menu\"]");
if (root) {
  const control = mountMegaMenu(root);
  root.addEventListener('koma-mega-menu', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Nested Mega Menu">`. Selected native controls from its actual markup:



Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Open print category, expand proofs group, select cover: actual Cover proof detail appears with focus on its heading. Escape unwinds group then category.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{findDestination}=await import('./nested-mega-menu.js');assert.deepEqual(findDestination('cover'),{id:'cover',title:'Cover proof',detail:'Front cover registration.',category:'print',group:'proofs'});assert.equal(findDestination('bad'),null);
```

## Accessibility, troubleshooting and safety

Outside dismissal and Escape should not select a destination. Verify real aria-expanded/controls and nested focus, not a generic menu role that changes keyboard behavior.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local detail navigation, no remote route or external actions.

## Verification

```sh
cd nested-mega-menu
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
