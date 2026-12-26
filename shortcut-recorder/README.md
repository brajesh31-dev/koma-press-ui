# Shortcut Recorder

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/shortcut-recorder/) · [Local demo](index.html) · [Runtime](shortcut-recorder.js) · [Styles](shortcut-recorder.css) · [Verification](verify.cjs)

Record a real modifier-plus-letter chord locally. Reject conflicting or common reserved shortcuts, apply a valid chord, then trigger a test action only in the focused test area.

## Developer contract

Native controls, focusable capture and test regions, Escape/Tab cancel without trapping or global binding. Recorder state updates immediately; no decorative motion.

`normalizeChord(event)` canonicalizes a modifier-plus-letter key; `chordConflict` checks documented local demo bindings and common browser shortcuts. `mountShortcutRecorder(root)` listens only within capture/test areas, validates before apply, triggers a real local action counter, and never registers system-wide shortcuts. Exposes copied state/destroy and `koma-shortcut-recorder` events.

### Actual public exports

- `const KNOWN=Object.freeze(['Control+Z','Meta+Z','Control+Shift+Z','Shift+Meta+Z','Control+Y'])`
- `function normalizeChord(event)`
- `function chordConflict(chord)`
- `mountShortcutRecorder(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-shortcut-recorder` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,recording,candidate,conflict,applied,count}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-shortcut-recorder`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/shortcut-recorder/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountShortcutRecorder} from './shortcut-recorder.js';
// Use the complete, unchanged section data-control aria-label="Shortcut Recorder" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Shortcut Recorder\"]");
if (root) {
  const control = mountShortcutRecorder(root);
  root.addEventListener('koma-shortcut-recorder', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Shortcut Recorder">`. Selected native controls from its actual markup:

- `<button data-start type="button">`
- `<button data-cancel type="button" disabled>`
- `<button data-apply type="button" disabled>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Control+Z canonicalizes and conflicts, Control+R conflicts, Control+Shift+Q is accepted by local demo, Shift-only A invalid. Apply then trigger only while test area focused.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{normalizeChord,chordConflict}=await import('./shortcut-recorder.js');assert.equal(normalizeChord({key:'z',ctrlKey:true}),'Control+Z');assert.equal(normalizeChord({key:'q',ctrlKey:true,shiftKey:true}),'Control+Shift+Q');assert.equal(normalizeChord({key:'A',shiftKey:true}),null);assert(chordConflict('Control+Z'));assert(chordConflict('Control+R'));assert.equal(chordConflict('Control+Shift+Q'),null);
```

## Accessibility, troubleshooting and safety

Escape/Tab cancel capture; do not trap keyboard or steal browser/system shortcuts outside scoped regions. Test counter increments only for applied valid chord.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local demonstration only, no global/system key registration or keylogging. Avoid testing browser-reserved shortcuts outside dedicated region.

## Verification

```sh
cd shortcut-recorder
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
