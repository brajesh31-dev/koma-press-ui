# Business Day Counter

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/business-day-counter/) · [Local demo](index.html) · [Runtime](business-day-counter.js) · [Styles](business-day-counter.css) · [Verification](verify.cjs)

Count Monday–Friday weekdays, weekend days and calendar days between ordered dates. Include end date by default; excluding it stops just before it, so an equal start/end with exclusion counts zero. No holiday exclusions are claimed; UTC day arithmetic avoids DST errors. Maximum 3660 counted calendar days, valid years 1900–2100. Invalid date selections clear the named weekday FormData. `parseCalendarDate(value)` and `countBusinessDays(start,end,inclusive)` return real calendar counts or null; `mountBusinessCounter(root)` exposes state/destroy and emits `koma-business-day-counter`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function parseCalendarDate(value)`
- `function countBusinessDays(start,end,inclusive=true)`
- `mountBusinessCounter(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-business-day-counter` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,count:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-business-day-counter`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/business-day-counter/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountBusinessCounter} from './business-day-counter.js';
// Use the complete, unchanged section data-business-counter aria-label="Business day counter" markup from index.html.
const root = document.querySelector("[data-business-counter][aria-label=\"Business day counter\"]");
if (root) {
  const control = mountBusinessCounter(root);
  root.addEventListener('koma-business-day-counter', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-business-counter aria-label="Business day counter">`. Selected native controls from its actual markup:

- `<form data-days-form novalidate>`
- `<input id="day-start" data-start type="date" min="1900-01-01" max="2100-12-31" value="2026-12-21" required>`
- `<input id="day-end" data-end type="date" min="1900-01-01" max="2100-12-31" value="2026-12-27" required>`
- `<input data-inclusive type="checkbox" checked>`
- `<input type="hidden" name="weekdays" data-hidden>`
- `<button data-swap type="button">`
- `<button data-reset type="button">`

Named form controls in the existing markup include `weekdays`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

From 2026-12-21 through 2026-12-27 inclusive gives 5 weekdays, 2 weekends, 7 calendar days; exclusive gives 5,1,6. Saturday and Sunday count only weekends.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{countBusinessDays}=await import('./business-day-counter.js');assert.deepEqual(countBusinessDays('2026-12-21','2026-12-27',true),{weekdays:5,weekends:2,total:7});assert.deepEqual(countBusinessDays('2026-12-21','2026-12-27',false),{weekdays:5,weekends:1,total:6});assert.deepEqual(countBusinessDays('2026-12-26','2026-12-27'),{weekdays:0,weekends:2,total:2});assert.deepEqual(countBusinessDays('2026-12-21','2026-12-21',false),{weekdays:0,weekends:0,total:0});assert.equal(countBusinessDays('2026-12-31','2026-12-21'),null);
```

## Accessibility, troubleshooting and safety

If reversed dates give blank results and absent named weekdays, use the native Swap dates button. The identical start/end with exclusive gives zero, a valid result distinct from invalid.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This counts Monday–Friday rather than regional holidays; no real work calendar or timezone scheduling is created.

## Verification

```sh
cd business-day-counter
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
