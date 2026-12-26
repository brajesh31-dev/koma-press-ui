# Native Popover Action

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/native-popover-action/) · [Local demo](index.html) · [Runtime](native-popover-action.js) · [Styles](native-popover-action.css) · [Verification](verify.cjs)

Open a native popover and choose a real editorial status. The proof mark changes immediately; Escape and outside clicks dismiss the tray without changing the mark.

## Developer contract

Native popover and invoker, keyboard-accessible status choices, Escape/outside dismissal and live mark. Popover tray reveals with a short fade, disabled under reduced motion.

`isMark(value)` validates supported status identifiers. `mountStampPopover(root)` uses native auto popover with light dismissal and viewport-clamped placement, exposing state/destroy and `koma-stamp-popover` events. A feature-detected disclosure fallback supports actual selection and Escape when popover API is absent; both are tested.

### Actual public exports

- `const MARKS=Object.freeze…)`
- `function isMark(value)`
- `mountStampPopover(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-stamp-popover` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,value}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-native-popover-action`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/native-popover-action/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountStampPopover} from './native-popover-action.js';
// Use the complete, unchanged section data-control aria-label="Native Popover Action" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Native Popover Action\"]");
if (root) {
  const control = mountStampPopover(root);
  root.addEventListener('koma-stamp-popover', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Native Popover Action">`. Selected native controls from its actual markup:

- `<button data-trigger type="button" popovertarget="proof-popover" aria-expanded="false" aria-controls="proof-popover">`
- `<button data-choice="approved" type="button">`
- `<button data-choice="review" type="button">`
- `<button data-choice="hold" type="button">`
- `<button data-close type="button">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Choose supported hold mark, actual status changes. Open then Escape or outside click must dismiss without changing state; unknown mark rejected.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{isMark}=await import('./native-popover-action.js');assert(isMark('hold'));assert(!isMark('__proto__'));assert(!isMark('unknown'));
```

## Accessibility, troubleshooting and safety

On browsers without popover API, feature-detected disclosure fallback is expected. Check aria/focus and native selection before styling around it.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local status choice only; no permission, real press state or external service update.

## Verification

```sh
cd native-popover-action
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
