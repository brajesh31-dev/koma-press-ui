# Text Find/Replace

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/text-find-replace/) · [Local demo](index.html) · [Runtime](text-find-replace.js) · [Styles](text-find-replace.css) · [Verification](verify.cjs)

Search an editable proof for literal matches. Choose case sensitivity or whole words, step through matches, replace one or all, and undo the last replacement.

## Developer contract

Native labels and controls, match count, actual text selection, undo and live status. Selection highlights actual match; no decorative motion.

`findMatches(text,query,options)` returns literal nonoverlapping UTF-16 ranges, with optional Unicode-aware whole-word boundaries and case matching. `replaceMatches(text,matches,replacement)` inserts literal replacement text, rejects invalid ranges and enforces the proof limit. `mountFindReplace(root)` exposes match state/destroy and `koma-find-replace` events without draft contents. One-level replacement undo resets on manual edit.

### Actual public exports

- `function findMatches(text,query,`
- `function replaceMatches(text,matches,replacement)`
- `mountFindReplace(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-find-replace` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,matches:matches.length,selected:matches.length?index:null}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-text-find-replace`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/text-find-replace/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountFindReplace} from './text-find-replace.js';
// Use the complete, unchanged section data-control aria-label="Text Find/Replace" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Text Find/Replace\"]");
if (root) {
  const control = mountFindReplace(root);
  root.addEventListener('koma-find-replace', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Text Find/Replace">`. Selected native controls from its actual markup:

- `<textarea id="draft" data-draft rows="5" maxlength="8000">`
- `<input id="find" data-find value="ink" maxlength="120">`
- `<input id="replacement" data-replacement value="sumi" maxlength="120">`
- `<input type="checkbox" data-case>`
- `<input type="checkbox" data-word>`
- `<button type="button" data-prev>`
- `<button type="button" data-next>`
- `<button type="button" data-one>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Search literal punctuation and whole-word variants, use case toggle, Next then Replace one/all. Replacing dollar-looking text must preserve literal replacement, not expand regex tokens.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{findMatches,replaceMatches}=await import('./text-find-replace.js');assert.deepEqual(findMatches('a.b axb','a.b'),[{start:0,end:3}]);assert.deepEqual(findMatches('é e élan','é',{wholeWord:true}),[{start:0,end:1}]);assert.deepEqual(findMatches('Ink ink inking','ink',{wholeWord:true,matchCase:true}),[{start:4,end:7}]);assert.equal(replaceMatches('a a',[{start:0,end:1},{start:2,end:3}],'$&'),'$& $&');assert.equal(replaceMatches('x',[{start:0,end:2}],'a'),null);
```

## Accessibility, troubleshooting and safety

If unmatched or replacement out of proof bounds, no mutation should occur. Undo one actual replacement; manual edit resets the undo snapshot. Selection ranges are UTF-16, distinct from grapheme counts.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Process fictional drafts locally; no remote write, source text in events, or HTML execution.

## Verification

```sh
cd text-find-replace
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
