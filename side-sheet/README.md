# Side Sheet

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/side-sheet/) · [Local demo](index.html) · [Runtime](side-sheet.js) · [Styles](side-sheet.css) · [Verification](verify.cjs)

Edit actual proof details in a native modal side sheet. Save commits the draft to the visible proof card, while Cancel or Escape leaves the saved record intact.

## Developer contract

Native modal dialog, labeled fields, validation, Escape dismissal and invoker focus restoration. The right-side drawer slides in, disabled under reduced motion.

`validateProof(record)` checks actual details. `mountSideSheet(root)` exposes copied saved data, open/destroy and `koma-side-sheet` events. Native modal dialog keeps background interaction inert; cancel, close and Escape preserve saved values, Save commits the draft, and focus returns to the invoker.

### Actual public exports

- `function validateProof(record)`
- `mountSideSheet(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-side-sheet` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,saved:{...saved}}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-side-sheet`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/side-sheet/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountSideSheet} from './side-sheet.js';
// Use the complete, unchanged section data-control aria-label="Side Sheet" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Side Sheet\"]");
if (root) {
  const control = mountSideSheet(root);
  root.addEventListener('koma-side-sheet', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Side Sheet">`. Selected native controls from its actual markup:

- `<button data-open type="button">`
- `<dialog data-sheet aria-labelledby="sheet-title">`
- `<button data-close type="button" aria-label="Close details">`
- `<form data-form>`
- `<input id="title" data-edit-title required maxlength="60" autofocus>`
- `<select id="priority" data-edit-priority>`
- `<textarea id="note" data-edit-note maxlength="180" rows="4">`
- `<button data-save type="submit">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Open actual proof, edit valid title/priority/note, Cancel: saved card unchanged. Save valid updates card. Invalid blank title prevents commit.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validateProof}=await import('./side-sheet.js');assert(validateProof({title:'A',priority:'Normal',note:''}));assert(!validateProof({title:' ',priority:'Normal',note:''}));assert(!validateProof({title:'A',priority:'Unknown',note:''}));
```

## Accessibility, troubleshooting and safety

Native modal focus and background inertness depend on dialog support; Escape/Cancel should restore invoker and saved values. Do not preserve unsaved fields as committed values.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

In-memory fictional proof, no storage/remote submit or approval.

## Verification

```sh
cd side-sheet
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
