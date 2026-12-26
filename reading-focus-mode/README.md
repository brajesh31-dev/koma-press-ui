# Reading Focus Mode

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/reading-focus-mode/) · [Local demo](index.html) · [Runtime](reading-focus-mode.js) · [Styles](reading-focus-mode.css) · [Verification](verify.cjs)

Switch between a normal annotated proof view and a text-focused reading layout. The same article remains in place, and the current paragraph and text selection are preserved.

## Developer contract

Native pressed mode toggle, original text remains accessible, exact reading position preserved. Layout changes directly without scroll animation.

`chooseReadingAnchor(paragraphs,top)` identifies the visible paragraph from measured bounds. `mountReadingFocus(root)` toggles actual layout, hides margin notes, restores paragraph offset and article selection, exposes state/destroy and `koma-reading-focus` events. No animation or text replacement.

### Actual public exports

- `function chooseReadingAnchor(paragraphs,top)`
- `mountReadingFocus(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-reading-focus` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,focused,paragraph:previous?.node.dataset.paragraph??null}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-reading-focus-mode`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/reading-focus-mode/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountReadingFocus} from './reading-focus-mode.js';
// Use the complete, unchanged section data-control aria-label="Reading Focus Mode" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Reading Focus Mode\"]");
if (root) {
  const control = mountReadingFocus(root);
  root.addEventListener('koma-reading-focus', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Reading Focus Mode">`. Selected native controls from its actual markup:

- `<button data-toggle type="button" aria-pressed="false">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Select actual article text and scroll to paragraph; toggle focus mode hides margin notes but restores same paragraph offset and selection. Toggle back and verify same nodes remain.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{chooseReadingAnchor}=await import('./reading-focus-mode.js');assert.deepEqual(chooseReadingAnchor([{top:-50,bottom:0},{top:0,bottom:50}],1),{top:0,bottom:50});assert.equal(chooseReadingAnchor([],0),null);
```

## Accessibility, troubleshooting and safety

Exact pixel positions can shift because layout width changes; check chosen anchor and relative offset, not absolute page scroll. No scroll animation.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Reading layout is local; no article mutation, analytics, or remote changes.

## Verification

```sh
cd reading-focus-mode
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
