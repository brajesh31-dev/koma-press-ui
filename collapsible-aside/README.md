# Collapsible Aside

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/collapsible-aside/) · [Local demo](index.html) · [Runtime](collapsible-aside.js) · [Styles](collapsible-aside.css) · [Verification](verify.cjs)

Collapse a real reference column to give the main proof more room, then reopen it. Reference actions update the visible working proof and keyboard Escape closes the aside.

## Developer contract

Native disclosure button with expanded state, aside content hidden from focus, Escape and focus recovery. Aside content enters briefly when reopened; reduced motion disables animation.

`mountCollapsibleAside(root)` exposes actual open/selected state, `setOpen`, destroy and `koma-collapsible-aside` events. The desktop proof column expands when aside closes; mobile remains stacked. Native disclosure and Escape restore focus when appropriate.

### Actual public exports

- `const REFERENCES=Object.freeze…)`
- `mountCollapsibleAside(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-collapsible-aside` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,open,selected}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-collapsible-aside`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/collapsible-aside/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountCollapsibleAside} from './collapsible-aside.js';
// Use the complete, unchanged section data-control aria-label="Collapsible Aside" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Collapsible Aside\"]");
if (root) {
  const control = mountCollapsibleAside(root);
  root.addEventListener('koma-collapsible-aside', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Collapsible Aside">`. Selected native controls from its actual markup:

- `<button data-toggle type="button" aria-controls="ref-aside" aria-expanded="true">`
- `<button type="button" data-ref="stock">`
- `<button type="button" data-ref="ink">`
- `<button type="button" data-ref="trim">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Collapse reference column on desktop while actual main proof grows; reopen and choose ink reference, actual proof guidance changes. On mobile layout stays stacked.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{REFERENCES}=await import('./collapsible-aside.js');assert.equal(Object.keys(REFERENCES).length,3);assert.match(REFERENCES.ink,/Align the color plates/);
```

## Accessibility, troubleshooting and safety

If hidden aside controls remain tabbable, check actual hidden state/DOM instead of just CSS opacity. Escape closes and focus returns when appropriate.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Original local reference panel; no external documentation service or actual proof operation.

## Verification

```sh
cd collapsible-aside
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
