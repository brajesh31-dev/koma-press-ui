# Schedule Overlap

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/schedule-overlap/) · [Local demo](index.html) · [Runtime](schedule-overlap.js) · [Styles](schedule-overlap.css) · [Verification](verify.cjs)

Enter two same-day start/end times. Both ends must be strictly after starts (no overnight ranges). Compute true minute overlap, exact intersection start/end and no-conflict when adjacent or separated. Display actual bar positions across a 24-hour axis and named local FormData. No real calendar or bookings changed. `timeMinutes(value)` parses validated HH:mm; `intersectSessions(aStart,aEnd,bStart,bEnd)` returns both ranges and overlap or null for invalid. `mountScheduleOverlap(root)` exposes state/destroy and emits `koma-schedule-overlap`.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function timeMinutes(value)`
- `function intersectSessions(aStart,aEnd,bStart,bEnd)`
- `mountScheduleOverlap(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-schedule-overlap` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,intersection:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-schedule-overlap`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/schedule-overlap/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountScheduleOverlap} from './schedule-overlap.js';
// Use the complete, unchanged section data-schedule-overlap aria-label="Schedule overlap" markup from index.html.
const root = document.querySelector("[data-schedule-overlap][aria-label=\"Schedule overlap\"]");
if (root) {
  const control = mountScheduleOverlap(root);
  root.addEventListener('koma-schedule-overlap', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-schedule-overlap aria-label="Schedule overlap">`. Selected native controls from its actual markup:

- `<form data-overlap-form novalidate>`
- `<input id="a-start" data-a-start type="time" value="09:00" required>`
- `<input id="a-end" data-a-end type="time" value="11:30" required>`
- `<input id="b-start" data-b-start type="time" value="10:30" required>`
- `<input id="b-end" data-b-end type="time" value="12:00" required>`
- `<output data-minutes>`
- `<input type="hidden" name="overlapMinutes" data-hidden>`
- `<button data-reset type="button">`

Named form controls in the existing markup include `overlapMinutes`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

09:00–11:30 and 10:30–12:00 intersect for 60 minutes; adjacent 11:30 produces zero, not a conflict. End at 08:00 for start 09:00 is invalid.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{timeMinutes,intersectSessions}=await import('./schedule-overlap.js');assert.equal(timeMinutes('10:30'),630);assert.equal(timeMinutes('24:00'),null);assert.equal(intersectSessions('09:00','11:30','10:30','12:00').minutes,60);assert.equal(intersectSessions('09:00','11:30','11:30','12:00').minutes,0);assert.equal(intersectSessions('09:00','11:00','08:00','07:00'),null);
```

## Accessibility, troubleshooting and safety

Check four native time fields; no overnight interpretation. Invalid end marks aria-invalid and removes overlapMinutes. Timeline lengths are actual portions of 1440 minutes.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Treat times as same-day fictional wall-clock minutes; no live calendar or actual bookings.

## Verification

```sh
cd schedule-overlap
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
