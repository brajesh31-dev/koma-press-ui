# Character Category Inspector

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/character-category-inspector/) · [Local demo](index.html) · [Runtime](character-category-inspector.js) · [Styles](character-category-inspector.css) · [Verification](verify.cjs)

Inspect grapheme clusters by Unicode category. Filter actual letters, numbers, punctuation, symbols and emoji, whitespace or other characters, then inspect a selected cluster’s code points.

## Developer contract

Labeled textarea, category and cluster selects, actual numeric counts and code points in accessible text. Selected cluster proof changes on input; no animation necessary.

`categoryOf(cluster)` assigns deterministic Unicode-based category precedence; `inspectCharacters(text,Segmenter)` uses native grapheme segmentation or code-point fallback, counts categories and returns exact code points. `mountCategoryInspector(root)` exposes copied state/destroy and `koma-character-category` events without source text. Unlike the total grapheme/word counter, this is category-specific inspection and selection.

### Actual public exports

- `const LABELS=Object.freeze…)`
- `function categoryOf(cluster)`
- `function inspectCharacters(text,Segmenter=Intl.Segmenter)`
- `mountCategoryInspector(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-character-category` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,category:c?.category??null,index:c?.index??null}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-character-category-inspector`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/character-category-inspector/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountCategoryInspector} from './character-category-inspector.js';
// Use the complete, unchanged section data-control aria-label="Character Category Inspector" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Character Category Inspector\"]");
if (root) {
  const control = mountCategoryInspector(root);
  root.addEventListener('koma-character-category', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Character Category Inspector">`. Selected native controls from its actual markup:

- `<textarea id="glyphs" data-text rows="3" maxlength="500">`
- `<select id="category" data-category>`
- `<select id="cluster" data-cluster>`
- `<output data-glyph>`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Examples e+combining accent as letter, 1️⃣ and 🇮🇳 as symbol, ! punctuation and space whitespace. Inspect actual selected code points for 👩‍🎨.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{inspectCharacters,categoryOf}=await import('./character-category-inspector.js');assert.equal(categoryOf('1️⃣'),'symbol');assert.equal(categoryOf('🇮🇳'),'symbol');assert.equal(categoryOf('é'),'letter');assert.equal(categoryOf('!'),'punctuation');assert.equal(categoryOf(' '),'whitespace');const s=inspectCharacters('Aé7! 👩‍🎨');assert.deepEqual(s.counts,{letter:2,number:1,punctuation:1,symbol:1,whitespace:1,other:0});assert.deepEqual(s.clusters.at(-1).codepoints,['U+1F469','U+200D','U+1F3A8']);assert.equal(inspectCharacters('é',null).segmentation,'code point');assert.equal(inspectCharacters('é',null).clusters.length,2);
```

## Accessibility, troubleshooting and safety

Browsers without Intl.Segmenter fall back to code points; counts can differ from grapheme-based browser. Read actual segmentation mode and code points, not glyph appearance.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Use fictional text; events report selected category/index without source text.

## Verification

```sh
cd character-category-inspector
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
