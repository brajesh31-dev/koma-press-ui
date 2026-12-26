# Date Range Picker

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/date-range-picker/) · [Local demo](index.html) · [Runtime](date-range-picker.js) · [Styles](date-range-picker.css) · [Verification](verify.cjs)

Choose a local example arrival/departure range between 1 January and 31 December 2027, 1–30 nights. Departure min/max update from real arrival; quick 1/3/7-night presets only enabled when within the date window. Invalid dates clear the named FormData; valid range includes actual arrival, departure and nights. Gregorian UTC calendar arithmetic avoids DST shifts. No availability claim or real booking. `parseDate(value)`, `addDays(value,n)`, `allowedRange(start,end)` provide actual validation/counts; `mountDateRange(root)` exposes state/destroy and emits `koma-date-range`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `const WINDOW_START='2027-01-01',WINDOW_END='2027-12-31',MAX_NIGHTS=30`
- `function parseDate(value)`
- `function addDays(value,n)`
- `function allowedRange(start,end)`
- `mountDateRange(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-date-range` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,range:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-date-range-picker`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/date-range-picker/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDateRange} from './date-range-picker.js';
// Use the complete, unchanged section data-date-range aria-label="Date range picker" markup from index.html.
const root = document.querySelector("[data-date-range][aria-label=\"Date range picker\"]");
if (root) {
  const control = mountDateRange(root);
  root.addEventListener('koma-date-range', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-date-range aria-label="Date range picker">`. Selected native controls from its actual markup:

- `<form data-range-form novalidate>`
- `<input id="range-start" type="date" data-start min="2027-01-01" max="2027-12-30" value="2027-02-01" required>`
- `<input id="range-end" type="date" data-end min="2027-02-02" max="2027-03-03" value="2027-02-04" required>`
- `<output data-nights>`
- `<button type="button" data-preset="1">`
- `<button type="button" data-preset="3">`
- `<button type="button" data-preset="7">`
- `<button type="button" data-reset>`

Named form controls in the existing markup include `arrival`, `departure`, `nights`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Choose arrival 2027-12-30; maximum departure Dec 31 leaves exactly one night. 3- and 7-night presets are intentionally disabled. Reset restores Feb 1–4, three nights.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{allowedRange,addDays}=await import('./date-range-picker.js');assert.equal(addDays('2027-03-12',4),'2027-03-16');assert.deepEqual(allowedRange('2027-03-12','2027-03-16'),{arrival:'2027-03-12',departure:'2027-03-16',nights:4});assert.equal(allowedRange('2027-12-31','2028-01-01'),null);assert.equal(allowedRange('2027-01-01','2027-02-01'),null);assert.equal(allowedRange('2027-01-01','2027-01-01'),null);
```

## Accessibility, troubleshooting and safety

An invalid range omits arrival/departure/nights fields entirely. Fix arrival then choose a valid 1–30-night end rather than trusting stale hidden values.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

The fixed 2027 window is a fictional demonstration; no availability lookup, booking or payment.

## Verification

```sh
cd date-range-picker
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
