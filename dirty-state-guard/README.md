# Dirty State Guard

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/dirty-state-guard/) · [Local demo](index.html) · [Runtime](dirty-state-guard.js) · [Styles](dirty-state-guard.css) · [Verification](verify.cjs)

Edit title/note in a local sample editor. Compare actual fields with the saved in-memory snapshot. Clean drafts leave directly; changed drafts open a native focus-managed dialog with save/discard/keep options. Discard restores saved values; Save updates snapshot. While editor is dirty, beforeunload listener requests a native browser warning; it is removed when clean. No persistent storage or server submission. `shouldGuard(current,saved)` compares actual field strings. `mountDirtyStateGuard(root)` exposes state/destroy and emits `koma-dirty-state`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function shouldGuard(current,saved)`
- `mountDirtyStateGuard(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-dirty-state` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-dirty-state-guard`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/dirty-state-guard/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDirtyStateGuard} from './dirty-state-guard.js';
// Use the complete, unchanged section data-dirty-guard aria-label="Dirty state guard" markup from index.html.
const root = document.querySelector("[data-dirty-guard][aria-label=\"Dirty state guard\"]");
if (root) {
  const control = mountDirtyStateGuard(root);
  root.addEventListener('koma-dirty-state', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-dirty-guard aria-label="Dirty state guard">`. Selected native controls from its actual markup:

- `<form data-draft-form novalidate>`
- `<input id="guard-title" data-title maxlength="60" value="Cover proof">`
- `<textarea id="guard-note" data-note maxlength="240">`
- `<button data-save type="submit" disabled>`
- `<button data-leave type="button">`
- `<button data-back type="button">`
- `<dialog data-dialog aria-labelledby="guard-dialog-title">`
- `<button data-save-leave type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Changing note marks dirty; Leave opens dialog. Keep retains draft; discard restores saved values; Save and leave updates in-memory snapshot. Editing back to saved state removes guard.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{shouldGuard}=await import('./dirty-state-guard.js');assert(!shouldGuard({title:'a',note:'b'},{title:'a',note:'b'}));assert(shouldGuard({title:'a',note:'c'},{title:'a',note:'b'}));
```

## Accessibility, troubleshooting and safety

Native beforeunload behavior is browser-dependent and may require prior interaction. If warning absent, inspect real dirty state and test local dialog instead of inventing protection.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

In-memory snapshot, no durable save or remote document protection. Never rely on unload warning as the only persistence strategy.

## Verification

```sh
cd dirty-state-guard
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
