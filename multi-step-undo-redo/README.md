# Multi-step Undo/Redo

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/multi-step-undo-redo/) · [Local demo](index.html) · [Runtime](multi-step-undo-redo.js) · [Styles](multi-step-undo-redo.css) · [Verification](verify.cjs)

Edit a proof and automatically track each input state. Travel backward and forward across actual edits; a new edit after undo discards the old redo branch.

## Developer contract

Native labeled textarea, undo/redo buttons, local keyboard shortcut handling and exact history counts. History state indicator updates with every transition; reduced motion disables transitions.

`createHistory(initial,limit)` tracks automatic edit snapshots in bounded memory, returns copied state and supports repeatable undo/redo, duplicate suppression, reset and redo truncation after branching. `mountMultiStepHistory(root)` exposes current state/destroy and `koma-multi-history` events without text. This differs from explicit saved draft snapshots; browser storage is never used.

### Actual public exports

- `function createHistory(initial='',limit=25)`
- `mountMultiStepHistory(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-multi-history` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,index:s.index,length:s.length}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-multi-step-undo-redo`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/multi-step-undo-redo/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountMultiStepHistory} from './multi-step-undo-redo.js';
// Use the complete, unchanged section data-control aria-label="Multi-step Undo/Redo" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Multi-step Undo/Redo\"]");
if (root) {
  const control = mountMultiStepHistory(root);
  root.addEventListener('koma-multi-history', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Multi-step Undo/Redo">`. Selected native controls from its actual markup:

- `<textarea id="editor" data-editor rows="6" maxlength="4000">`
- `<button data-undo type="button">`
- `<button data-redo type="button">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Record successive states A,B,C, undo to B, then edit D: redo C must disappear. Duplicate state adds no snapshot; bounded history evicts oldest.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{createHistory}=await import('./multi-step-undo-redo.js');const h=createHistory('a',3);assert(h.record('b'));assert(h.record('c'));assert(h.record('d'));assert.equal(h.state().length,3);assert.equal(h.undo().value,'c');assert.equal(h.undo().value,'b');assert.equal(h.redo().value,'c');assert(h.record('e'));assert.equal(h.state().canRedo,false);assert(!h.record('e'));
```

## Accessibility, troubleshooting and safety

If redo disabled after branching, that is intended. Inspect actual index/length and native buttons. Do not attempt to restore an evicted or duplicate state.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Bounded in-memory history; not durable document storage. Events report index/length rather than source text.

## Verification

```sh
cd multi-step-undo-redo
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
