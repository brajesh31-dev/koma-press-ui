# Reading Session Log

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/reading-session-log/) · [Local demo](index.html) · [Runtime](reading-session-log.js) · [Styles](reading-session-log.css) · [Verification](verify.cjs)

Start a named session and stop to record actual elapsed time from performance.now(). Up to 20 completed entries stored locally if browser storage is available; no account/network. Unfinished sessions are discarded on navigation. Each completed entry has actual UTC start timestamp and measured milliseconds; total is computed from existing history. Remove individual entries or explicitly Clear log. `cleanTitle(value)`, `validEntries(value)`, `createSessionClock(now)` validate and measure true elapsed sessions. `mountReadingLog(root)` exposes state/destroy and emits `koma-reading-log`. Storage errors remain in memory and are reported.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `const STORAGE_KEY='koma-reading-session-log-v1'`
- `function cleanTitle(value)`
- `function validEntries(value)`
- `function createSessionClock(now=()=>performance.now())`
- `mountReadingLog(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-reading-log` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,...state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-reading-session-log`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/reading-session-log/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountReadingLog} from './reading-session-log.js';
// Use the complete, unchanged section data-reading-log aria-label="Reading session log" markup from index.html.
const root = document.querySelector("[data-reading-log][aria-label=\"Reading session log\"]");
if (root) {
  const control = mountReadingLog(root);
  root.addEventListener('koma-reading-log', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-reading-log aria-label="Reading session log">`. Selected native controls from its actual markup:

- `<form data-log-form novalidate>`
- `<input id="reading-title" data-title maxlength="60" value="Chapter proof" required>`
- `<output data-time role="timer" aria-live="off">`
- `<output data-total>`
- `<button type="submit" data-start>`
- `<button data-stop type="button" disabled>`
- `<button data-clear type="button" disabled>`
- `<ol data-entries aria-label="Saved reading sessions">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Use a fictional title, start a session, then stop. A controlled clock t=1500 produces exactly 1500 ms; completed entries retain actual UTC start timestamps. Remove one and check totals change only by that record.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{createSessionClock,cleanTitle,validEntries}=await import('./reading-session-log.js');let t=0;const c=createSessionClock(()=>t);assert(!c.start(' '));assert(c.start('Read proof'));t=1500;assert.equal(c.elapsed(),1500);assert.deepEqual(c.stop(),{title:'Read proof',ms:1500});assert(!c.running());assert.equal(cleanTitle('  x  '),'x');assert.deepEqual(validEntries([{id:'bad',ms:-1,title:'x',started:'bad'}]),[]);
```

## Accessibility, troubleshooting and safety

Storage errors leave entries in memory and report status; after reload only persistently stored completed records return. In-progress readings are discarded on navigation; do not expect a background stopwatch.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Browser-local sample titles can be stored; use harmless data and no real logs or account claims. For integration explicitly decide retention and authorize any separate persistence.

## Verification

```sh
cd reading-session-log
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
