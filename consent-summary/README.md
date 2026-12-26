# Consent Summary

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/consent-summary/) · [Local demo](index.html) · [Runtime](consent-summary.js) · [Styles](consent-summary.css) · [Verification](verify.cjs)

Demonstration consent UI only: does not create accounts, subscribe, submit or transmit consent. Required demo conditions and two optional choices initially unchecked. Review displays exact current boolean choices. Confirm locally becomes available only with required choice selected and an unchanged reviewed snapshot. Changing any choice invalidates review/confirmation. Reset clears all. `consentSnapshot(data)` reads named checkbox FormData; `sameConsent(a,b)` compares only the named choices; `mountConsentSummary(root)` exposes state/destroy and emits `koma-consent-summary`. No storage or network.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function consentSnapshot(data)`
- `function sameConsent(a,b)`
- `mountConsentSummary(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-consent-summary` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-consent-summary`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/consent-summary/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountConsentSummary} from './consent-summary.js';
// Use the complete, unchanged section data-consent-summary aria-label="Consent summary" markup from index.html.
const root = document.querySelector("[data-consent-summary][aria-label=\"Consent summary\"]");
if (root) {
  const control = mountConsentSummary(root);
  root.addEventListener('koma-consent-summary', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-consent-summary aria-label="Consent summary">`. Selected native controls from its actual markup:

- `<form data-consent-form novalidate>`
- `<input data-required name="required" value="yes" type="checkbox">`
- `<input data-updates name="updates" value="yes" type="checkbox">`
- `<input data-feedback name="feedback" value="yes" type="checkbox">`
- `<button data-review-button type="button">`
- `<button data-confirm type="submit" disabled>`
- `<button data-reset type="button">`

Named form controls in the existing markup include `required`, `updates`, `feedback`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Check required and optional updates, review; confirmation becomes available. Change feedback and prior review/confirm invalidates. Reset clears checkboxes.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{consentSnapshot,sameConsent}=await import('./consent-summary.js');const f=new FormData();f.append('required','yes');f.append('updates','yes');assert.deepEqual(consentSnapshot(f),{required:true,updates:true,feedback:false});assert(sameConsent(consentSnapshot(f),{required:true,updates:true,feedback:false}));assert(!sameConsent(consentSnapshot(f),{required:true,updates:false,feedback:false}));
```

## Accessibility, troubleshooting and safety

Confirmed marker is local only, not a stored consent record. When confirm disabled, review unchanged current choices and ensure required option selected.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

No subscription, account, consent transmission or formal authorization. Host must implement separate lawful consent recording.

## Verification

```sh
cd consent-summary
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
