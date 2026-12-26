# Keyboard Focus Order Inspector

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/keyboard-focus-order-inspector/) · [Local demo](index.html) · [Runtime](keyboard-focus-order-inspector.js) · [Styles](keyboard-focus-order-inspector.css) · [Verification](verify.cjs)

Start a bounded keyboard test and press Tab through real sample fields. See observed focus progression and detect a deliberately skipped middle control without recording typed text.

## Developer contract

Explicit start/end, native controls, no focus trap; reports actual steps and missing controls as text. Recorded focus list updates in place; no nonessential motion.

`auditSequence(observed,expected)` reports actual missing steps and exact order. `mountFocusInspector(root)` records only focus transitions caused by local Tab in the test area, exposes copied state/destroy and `koma-focus-inspector` events. It does not capture typed content, global shortcuts, or trap focus. Optional checkbox deliberately skips the middle control for demonstration.

### Actual public exports

- `const EXPECTED=Object.freeze(['title','review','note'])`
- `const LABELS=Object.freeze…)`
- `function auditSequence(observed,expected=EXPECTED)`
- `mountFocusInspector(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-focus-inspector` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,active,complete,observed:[...observed],missing:complete?audit.missing:[]}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-keyboard-focus-order-inspector`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/keyboard-focus-order-inspector/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountFocusInspector} from './keyboard-focus-order-inspector.js';
// Use the complete, unchanged section data-control aria-label="Keyboard Focus Order Inspector" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Keyboard Focus Order Inspector\"]");
if (root) {
  const control = mountFocusInspector(root);
  root.addEventListener('koma-focus-inspector', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Keyboard Focus Order Inspector">`. Selected native controls from its actual markup:

- `<input data-skip type="checkbox">`
- `<button data-start type="button">`
- `<input id="test-title" data-focus-id="title" placeholder="Type anything">`
- `<input type="checkbox" data-focus-id="review">`
- `<input id="test-note" data-focus-id="note" placeholder="Optional note">`
- `<button data-end type="button">`
- `<ol data-observed>`
- `<button data-clear type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Start scoped test; Tab through title,review,note reports ordered true. With deliberate skip, title,note shows missing review and ordered false. Reverse traversal tests actual order.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{auditSequence}=await import('./keyboard-focus-order-inspector.js');assert.deepEqual(auditSequence(['title','review','note']),{missing:[],ordered:true});assert.deepEqual(auditSequence(['title','note']),{missing:['review'],ordered:false});assert.deepEqual(auditSequence(['review','title','note']),{missing:[],ordered:false});
```

## Accessibility, troubleshooting and safety

The test only observes scoped Tab focus steps; mouse/touch or typed values should not create invented recorded input. Exit remains available, no trap.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

No keylogging or typed text capture. Do not present demo as full accessibility certification.

## Verification

```sh
cd keyboard-focus-order-inspector
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
