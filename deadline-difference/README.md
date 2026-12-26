# Deadline Difference

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/deadline-difference/) · [Local demo](index.html) · [Runtime](deadline-difference.js) · [Styles](deadline-difference.css) · [Verification](verify.cjs)

Compare two actual UTC date-times. See whether the second is earlier, later or equal, with a signed difference in minutes and days, hours and minutes.

## Developer contract

Native labeled date-time fields, explicit timezone, live text summary and keyboard-accessible swap/reset. The signed direction indicator gently moves between early, equal and late; reduced motion removes transition.

API: `parseUTC(value)` rejects noncanonical or invalid date-time values; `deadlineDifference(planned, actual)` returns signed minutes, direction and absolute duration. `mountDeadlineDifference(root)` exposes `state()` and `destroy()` and dispatches `koma-deadline-difference`.

### Actual public exports

- `function parseUTC(value)`
- `function deadlineDifference(planned,actual)`
- `mountDeadlineDifference(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-deadline-difference` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,value:v}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-deadline-difference`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/deadline-difference/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDeadlineDifference} from './deadline-difference.js';
// Use the complete, unchanged section data-control aria-label="Deadline Difference" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Deadline Difference\"]");
if (root) {
  const control = mountDeadlineDifference(root);
  root.addEventListener('koma-deadline-difference', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Deadline Difference">`. Selected native controls from its actual markup:

- `<input id="planned" type="datetime-local" data-planned value="2026-12-22T09:00" required aria-describedby="utc-note">`
- `<input id="actual" type="datetime-local" data-actual value="2026-12-23T11:30" required aria-describedby="utc-note">`
- `<output data-difference>`
- `<button type="button" data-swap>`
- `<button type="button" data-reset>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Compare 2026-12-22T09:00 with 2026-12-23T11:30: +1590 minutes, later, 1 day 2 h 30 min. Swap gives −1590. An invalid February 30 rejects.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{parseUTC,deadlineDifference}=await import('./deadline-difference.js');assert.equal(parseUTC('2026-02-30T09:00'),null);assert.equal(parseUTC('2026-12-22T09:00'),Date.UTC(2026,11,22,9));assert.deepEqual(deadlineDifference('2026-12-22T09:00','2026-12-23T11:30'),{minutes:1590,direction:'later',days:1,hours:2,remainder:30});assert.equal(deadlineDifference('2026-12-23T11:30','2026-12-22T09:00').minutes,-1590);assert.equal(deadlineDifference('','2026-12-22T09:00'),null);
```

## Accessibility, troubleshooting and safety

The datetime-local values are explicitly interpreted as UTC, not local time zone. Blank or noncanonical invalid data clears output; use the timezone note.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

No real appointment, reminder or scheduling is created; convert actual host timezone deliberately.

## Verification

```sh
cd deadline-difference
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
