# Dismissible Banner

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/dismissible-banner/) · [Local demo](index.html) · [Runtime](dismissible-banner.js) · [Styles](dismissible-banner.css) · [Verification](verify.cjs)

Dismiss a real informational banner. Its dismissal persists in this browser when storage is available; restore it explicitly whenever needed.

## Developer contract

Labeled notice, distinct dismiss/restore controls, focus management and status for storage availability. Restored banner unfolds with a brief reveal; reduced motion disables animation.

`readDismissal`/`writeDismissal` handle the named local storage key safely and report availability. `mountDismissibleBanner(root)` exposes copied state/destroy and `koma-banner-dismissal` events; blocked storage falls back to memory, restore removes the preference and focus follows the visible action.

### Actual public exports

- `const STORAGE_KEY='koma-press-dismissible-notice-v1'`
- `function readDismissal(storage,key=STORAGE_KEY)`
- `function writeDismissal(storage,dismissed,key=STORAGE_KEY)`
- `mountDismissibleBanner(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-banner-dismissal` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,dismissed,persistent}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-dismissible-banner`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/dismissible-banner/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDismissibleBanner} from './dismissible-banner.js';
// Use the complete, unchanged section data-control aria-label="Dismissible Banner" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Dismissible Banner\"]");
if (root) {
  const control = mountDismissibleBanner(root);
  root.addEventListener('koma-banner-dismissal', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Dismissible Banner">`. Selected native controls from its actual markup:

- `<button data-dismiss type="button" aria-label="Dismiss print notice">`
- `<button data-restore type="button" hidden>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Dismiss then reload with storage available, banner remains dismissed. Restore removes named preference. If storage blocked, same-page state works but reload cannot preserve it.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{readDismissal,writeDismissal}=await import('./dismissible-banner.js');const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};assert.deepEqual(readDismissal(storage),{dismissed:false,persistent:true});assert(writeDismissal(storage,true));assert.equal(readDismissal(storage).dismissed,true);assert(writeDismissal(storage,false));assert.equal(readDismissal(storage).dismissed,false);assert.equal(writeDismissal(null,true),false);
```

## Accessibility, troubleshooting and safety

persistent flag indicates storage access, not guaranteed cross-device sync. On restore focus moves to visible control, no hidden tabbable action.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local preference only; no user tracking, remote record or real notice acknowledgement.

## Verification

```sh
cd dismissible-banner
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
