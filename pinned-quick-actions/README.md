# Pinned Quick Actions

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/pinned-quick-actions/) · [Local demo](index.html) · [Runtime](pinned-quick-actions.js) · [Styles](pinned-quick-actions.css) · [Verification](verify.cjs)

Pin and arrange useful editor actions in a custom shelf. Run pinned tools to uppercase, lowercase, trim or duplicate an actual editable proof; unpin or move an action without changing its function.

## Developer contract

Native pin toggles, move buttons and actual action buttons, focus recovery and live status. Pinned action rows settle after changes, disabled under reduced motion.

`reorderPin(ids,id,direction)` computes a bounded adjacent move, while `runPinnedAction(id,text)` executes actual text transformations under the proof size cap. `mountPinnedActions(root)` exposes copied pin order/destroy and `koma-pinned-actions` events. Unlike generic panel reordering, the shelf controls actual runnable document tools.

### Actual public exports

- `const ACTIONS=Object.freeze…)`
- `function reorderPin(ids,id,direction)`
- `function runPinnedAction(id,text)`
- `mountPinnedActions(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-pinned-actions` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,ids:[...ids]}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-pinned-quick-actions`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/pinned-quick-actions/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountPinnedActions} from './pinned-quick-actions.js';
// Use the complete, unchanged section data-control aria-label="Pinned Quick Actions" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Pinned Quick Actions\"]");
if (root) {
  const control = mountPinnedActions(root);
  root.addEventListener('koma-pinned-actions', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Pinned Quick Actions">`. Selected native controls from its actual markup:

- `<textarea id="proof" data-proof rows="3" maxlength="4000">`
- `<ol data-pinned class="pinned">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Pin trim and upper, reorder upper ahead, run uppercase on Ink→INK; duplicate a→a newline a. Oversize duplicate refuses result.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{reorderPin,runPinnedAction}=await import('./pinned-quick-actions.js');assert.deepEqual(reorderPin(['trim','upper'],'upper',-1),['upper','trim']);assert.deepEqual(reorderPin(['trim'],'trim',-1),['trim']);assert.equal(runPinnedAction('upper','Ink'),'INK');assert.equal(runPinnedAction('trim',' a '),'a');assert.equal(runPinnedAction('duplicate','a'),'a\na');assert.equal(runPinnedAction('duplicate','x'.repeat(2000)),null);
```

## Accessibility, troubleshooting and safety

Reorder changes only shelf position, not action semantics or text. Unpin/Move must not execute action. Check actual editor value and independent action buttons.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Fictional local proof operations; no execution of arbitrary code or actual editor integration outside the host.

## Verification

```sh
cd pinned-quick-actions
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
