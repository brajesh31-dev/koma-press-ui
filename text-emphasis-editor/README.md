# Text Emphasis Editor

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/text-emphasis-editor/) · [Local demo](index.html) · [Runtime](text-emphasis-editor.js) · [Styles](text-emphasis-editor.css) · [Verification](verify.cjs)

Select actual text in a draft and apply bold, italic or highlight to that selection. Overlapping marks combine in a safe text preview; remove marks from the selected range.

## Developer contract

Labeled native textarea and named emphasis actions; exact selection range and mark status in text. Preview updates immediately; no decorative motion.

`normalizeRange(text,start,end)` expands selections to grapheme boundaries (code point fallback). `applyMark(mask,text,start,end,action)` safely combines style bits or clears the chosen range, preserving exact text. `mountTextEmphasis(root)` builds text nodes/spans instead of HTML, clears marks on source edits and emits `koma-text-emphasis` counts without source text.

### Actual public exports

- `const MARKS=Object.freeze…)`
- `function normalizeRange(text,start,end)`
- `function applyMark(mask,text,start,end,action)`
- `mountTextEmphasis(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-text-emphasis` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,marked:mask.filter(Boolean).length}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-text-emphasis-editor`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/text-emphasis-editor/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountTextEmphasis} from './text-emphasis-editor.js';
// Use the complete, unchanged section data-control aria-label="Text Emphasis Editor" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Text Emphasis Editor\"]");
if (root) {
  const control = mountTextEmphasis(root);
  root.addEventListener('koma-text-emphasis', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Text Emphasis Editor">`. Selected native controls from its actual markup:

- `<textarea id="text" data-text rows="4" maxlength="500">`
- `<button data-action="bold" type="button">`
- `<button data-action="italic" type="button">`
- `<button data-action="highlight" type="button">`
- `<button data-action="clear" type="button">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Select part of a👩‍🎨b using UTF-16 indexes2..3 expands to emoji boundaries1..6. Apply bold to ab and highlight bc: masks [1,5,4]; clear b preserves a and c.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{normalizeRange,applyMark}=await import('./text-emphasis-editor.js');assert.deepEqual(normalizeRange('a👩‍🎨b',2,3),{start:1,end:6});assert.deepEqual(applyMark([0,0,0],'abc',0,2,'bold'),[1,1,0]);assert.deepEqual(applyMark([1,1,0],'abc',1,3,'highlight'),[1,5,4]);assert.deepEqual(applyMark([1,5,4],'abc',1,2,'clear'),[1,0,4]);assert.equal(applyMark([],null,0,2,'bold'),null);
```

## Accessibility, troubleshooting and safety

Do not use character indexes as grapheme positions; source edit clears marks. Actual literal preview is built with text nodes, not interpreting HTML.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local sample emphasis editing; no code execution, remote storage, or source text sent in events.

## Verification

```sh
cd text-emphasis-editor
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
