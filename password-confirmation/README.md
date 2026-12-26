# Password Confirmation

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/password-confirmation/) · [Local demo](index.html) · [Runtime](password-confirmation.js) · [Styles](password-confirmation.css) · [Verification](verify.cjs)

Demonstration only: do not enter real passwords. Two native masked inputs compare exact strings, with first entry length 8–64 UTF-16 code units. The result exposes only booleans for length/match/valid; the named FormData contains only confirmationValid. No actual password values in events, state, storage, logs or network; form submit prevented, Clear resets both and pagehide clears values. `validateConfirmation(first,second)` returns three booleans; `mountPasswordConfirmation(root)` exposes state/destroy and emits `koma-password-confirmation` with boolean-only detail. This is not an authentication or password-strength system.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function validateConfirmation(first,second)`
- `mountPasswordConfirmation(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-password-confirmation` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-password-confirmation`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/password-confirmation/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountPasswordConfirmation} from './password-confirmation.js';
// Use the complete, unchanged section data-password-confirmation aria-label="Password confirmation" markup from index.html.
const root = document.querySelector("[data-password-confirmation][aria-label=\"Password confirmation\"]");
if (root) {
  const control = mountPasswordConfirmation(root);
  root.addEventListener('koma-password-confirmation', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-password-confirmation aria-label="Password confirmation">`. Selected native controls from its actual markup:

- `<form data-confirm-form novalidate>`
- `<input id="demo-password" data-password type="password" autocomplete="new-password" minlength="8" maxlength="64" required>`
- `<input id="demo-confirm" data-confirm type="password" autocomplete="new-password" maxlength="64" required>`
- `<button type="submit" data-check>`
- `<button type="button" data-clear>`
- `<input type="hidden" name="confirmationValid" data-hidden value="false">`

Named form controls in the existing markup include `confirmationValid`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Use only fake strings such as demo-only and Demo-only. Case difference fails matching; equal one-character strings match but fail length. Only length/match/valid booleans appear in state and event.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validateConfirmation}=await import('./password-confirmation.js');assert.deepEqual(validateConfirmation('demo-only','demo-only'),{length:true,match:true,valid:true});assert.deepEqual(validateConfirmation('demo-only','Demo-only'),{length:true,match:false,valid:false});assert.deepEqual(validateConfirmation('a','a'),{length:false,match:true,valid:false});
```

## Accessibility, troubleshooting and safety

Do not log the native field values or make a genuine account. Clear and pagehide reset fields; if confirmationValid false inspect boolean flags without exposing any secret.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This is a UI validation demonstration, not authentication, password strength or credential storage. No actual secrets should be entered.

## Verification

```sh
cd password-confirmation
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
