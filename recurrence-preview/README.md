# Recurrence Preview

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/recurrence-preview/) · [Local demo](index.html) · [Runtime](recurrence-preview.js) · [Styles](recurrence-preview.css) · [Verification](verify.cjs)

Generate 1–12 weekly/monthly occurrence dates from the provided Gregorian start date, every 1–12 weeks/months. The start date is the first occurrence. Monthly recurrence preserves the original day-of-month anchor and clamps each shorter month independently (Jan 31 → Feb 28/29 → Mar 31). UTC calendar arithmetic avoids DST shifts; no events are created. Invalid fields disable named occurrence FormData/export. CSV contains occurrence index and actual ISO date. `parseDate(value)` validates dates in 1900–2100; `recurrenceDates(start,frequency,interval,count)` returns exact ISO strings or null. `mountRecurrencePreview(root)` exposes state/destroy and emits `koma-recurrence-preview`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function parseDate(value)`
- `function recurrenceDates(start,frequency,interval,count)`
- `mountRecurrencePreview(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-recurrence-preview` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,recurrence:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-recurrence-preview`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/recurrence-preview/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountRecurrencePreview} from './recurrence-preview.js';
// Use the complete, unchanged section data-recurrence-preview aria-label="Recurrence preview" markup from index.html.
const root = document.querySelector("[data-recurrence-preview][aria-label=\"Recurrence preview\"]");
if (root) {
  const control = mountRecurrencePreview(root);
  root.addEventListener('koma-recurrence-preview', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-recurrence-preview aria-label="Recurrence preview">`. Selected native controls from its actual markup:

- `<form data-recurrence-form novalidate>`
- `<input id="recur-start" data-start type="date" min="1900-01-01" max="2100-12-31" value="2026-01-31" required>`
- `<select id="recur-frequency" data-frequency>`
- `<input id="recur-interval" data-interval type="number" min="1" max="12" step="1" value="1" required>`
- `<input id="recur-count" data-count type="number" min="1" max="12" step="1" value="4" required>`
- `<ol data-dates aria-label="Calculated occurrence dates">`
- `<input type="hidden" name="occurrences" data-hidden>`
- `<button type="button" data-reset>`

Named form controls in the existing markup include `occurrences`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

January 31 is the original anchor, not February's clamped day. Start 2024-01-31, monthly interval 1, count 4: Jan 31, Feb 29, Mar 31, Apr 30. Change to weekly across DST; the interval remains seven calendar days.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{parseDate,recurrenceDates}=await import('./recurrence-preview.js');assert.equal(parseDate('2026-02-29'),null);assert(parseDate('2024-02-29'));assert.deepEqual(recurrenceDates('2024-01-31','monthly',1,4),['2024-01-31','2024-02-29','2024-03-31','2024-04-30']);assert.deepEqual(recurrenceDates('2026-12-25','weekly',1,3),['2026-12-25','2027-01-01','2027-01-08']);assert.equal(recurrenceDates('2026-01-01','monthly',0,4),null);
```

## Accessibility, troubleshooting and safety

Invalid interval/count clears the list, disables the named occurrences field and revokes the CSV URL; if export disabled, correct invalid bounds rather than manufacturing an empty file. Reopen the local demo for the actual month anchor.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Do not integrate this as an event creator or a long-running scheduler; it calculates sample dates only.

## Verification

```sh
cd recurrence-preview
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
