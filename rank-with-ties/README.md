# Rank with Ties

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/rank-with-ties/) · [Local demo](index.html) · [Runtime](rank-with-ties.js) · [Styles](rank-with-ties.css) · [Verification](verify.cjs)

Edit four actual scores, switch between competition and dense ranking, and choose high or low score first. Ties retain original entry order and share a rank.

## Developer contract

Labeled score fields and method controls, real table, explicit tied rank and live summary. Rank rows fade after recalculation, disabled under reduced motion.

`rankScores(values, method, order)` computes competition or dense ranking with stable input ordering within ties. `mountRankWithTies(root)` exposes copied state/destroy and `koma-rank-with-ties` events.

### Actual public exports

- `const PROOFS=Object.freeze(['Cover','Chapter','Insert','Credits'])`
- `function rankScores(values,method='competition',order='desc')`
- `mountRankWithTies(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-rank-with-ties` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,ranks:data.map(r=>({proof:r.proof,rank:r.rank,score:r.score,tied:r.tied}))}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-rank-with-ties`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/rank-with-ties/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountRankWithTies} from './rank-with-ties.js';
// Use the complete, unchanged section data-control aria-label="Rank with Ties" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Rank with Ties\"]");
if (root) {
  const control = mountRankWithTies(root);
  root.addEventListener('koma-rank-with-ties', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Rank with Ties">`. Selected native controls from its actual markup:

- `<input id="score-0" data-score type="number" min="-1000" max="1000" step="1" value="90" required>`
- `<input id="score-1" data-score type="number" min="-1000" max="1000" step="1" value="90" required>`
- `<input id="score-2" data-score type="number" min="-1000" max="1000" step="1" value="80" required>`
- `<input id="score-3" data-score type="number" min="-1000" max="1000" step="1" value="60" required>`
- `<select id="method" data-method>`
- `<select id="direction" data-direction>`
- `<button type="button" data-reset>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Scores [90,90,80,60] competition ranks1,1,3,4; dense1,1,2,3. Ascending keeps original tie order for equal high scores after lower items.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{rankScores}=await import('./rank-with-ties.js');assert.deepEqual(rankScores([90,90,80,60]).map(r=>r.rank),[1,1,3,4]);assert.deepEqual(rankScores([90,90,80,60],'dense').map(r=>r.rank),[1,1,2,3]);assert.deepEqual(rankScores([1,1,1,1],'competition','asc').map(r=>r.rank),[1,1,1,1]);assert.deepEqual(rankScores([90,90,80,60],'dense','asc').map(r=>r.proof),['Credits','Insert','Cover','Chapter']);assert.equal(rankScores([0,1.5,2,3]),null);
```

## Accessibility, troubleshooting and safety

Invalid fractional score rejects; change sort/rank method separately and check exact rows. Do not claim tie order changed solely from animation.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local ranked data only; not authenticated assessment or individual performance.

## Verification

```sh
cd rank-with-ties
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
