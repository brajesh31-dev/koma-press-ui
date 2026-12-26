# Delimiter Sniffer

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/delimiter-sniffer/) · [Local demo](index.html) · [Runtime](delimiter-sniffer.js) · [Styles](delimiter-sniffer.css) · [Verification](verify.cjs)

Paste a sample and compare comma, semicolon, tab and pipe candidates. The detector counts columns outside quoted fields and recommends only a single consistent candidate, otherwise reports ambiguity.

## Developer contract

Labeled multiline input; real candidate results, row counts and ambiguity in text; keyboard-accessible inspection. Candidate rows fade briefly on new evidence; reduced motion disables animation.

`countColumns(text, symbol)` returns quote-aware record widths for a supported candidate; `sniffDelimiter(text)` recommends only one consistent detector, marks multiple matches as ambiguous, and never guesses when evidence is inadequate. `mountDelimiterSniffer(root)` exposes copied state/destroy and `koma-delimiter-sniffer` events. This is evidence-based detection, not a duplicate import preview.

### Actual public exports

- `const CANDIDATES=Object.freeze([Object.freeze…)`
- `function countColumns(text,symbol)`
- `function sniffDelimiter(text)`
- `mountDelimiterSniffer(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-delimiter-sniffer` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,recommendation:data.recommendation,ambiguous:data.ambiguous,selected:selection}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-delimiter-sniffer`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/delimiter-sniffer/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountDelimiterSniffer} from './delimiter-sniffer.js';
// Use the complete, unchanged section data-control aria-label="Delimiter Sniffer" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"Delimiter Sniffer\"]");
if (root) {
  const control = mountDelimiterSniffer(root);
  root.addEventListener('koma-delimiter-sniffer', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="Delimiter Sniffer">`. Selected native controls from its actual markup:

- `<textarea id="sample" rows="5" data-sample spellcheck="false">`
- `<button data-reset type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Try two consistent comma rows and quoted commas; quoted separators must not increase width. If multiple candidates match consistent widths, report ambiguity rather than guess.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{countColumns,sniffDelimiter}=await import('./delimiter-sniffer.js');assert.deepEqual(countColumns('a;b\r\n1;"two;inside"\r\n2;"line\nline"',';'),{counts:[2,2,2],consistent:true});assert(countColumns('a;b\n1;"unclosed',';').error);assert.equal(sniffDelimiter('a,b\n1,2').recommendation,'comma');assert.equal(sniffDelimiter('a,b;c\n1,2;3').ambiguous,true);assert.equal(sniffDelimiter('a,b').recommendation,null);assert.equal(sniffDelimiter('a\tb\n1\t2').recommendation,'tab');
```

## Accessibility, troubleshooting and safety

Insufficient or malformed quoted evidence can prevent a recommendation. Inspect actual candidate record widths and manually choose when ambiguous.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

This detects sample delimiters; not a full CSV parser or guarantee for unseen records.

## Verification

```sh
cd delimiter-sniffer
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
