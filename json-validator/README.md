# JSON Validator

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/json-validator/) · [Local demo](index.html) · [Runtime](json-validator.js) · [Styles](json-validator.css) · [Verification](verify.cjs)

Paste arbitrary JSON and validate it with the native parser. See the exact syntax error or a real recursive structure summary for valid objects, arrays and scalar values.

## Developer contract

Labeled multiline input, invalid state and literal parser errors; numeric structure counts available as text. Valid structure cards reveal briefly on edit; reduced motion disables animation.

`validateJSON(text)` uses JSON.parse, returning the native diagnostic or a count summary. Parsed values are traversed iteratively; depth starts at one. Numeric overflow is identified separately from valid syntax. `mountJSONValidator(root)` exposes copied state/destroy and `koma-json-validator` events; no data is evaluated as code.

### Actual public exports

- `function validateJSON(text)`
- `mountJSONValidator(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-json-validator` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,summary:{...data.summary}}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-json-validator`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/json-validator/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountJSONValidator} from './json-validator.js';
// Use the complete, unchanged section data-control aria-label="JSON Validator" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"JSON Validator\"]");
if (root) {
  const control = mountJSONValidator(root);
  root.addEventListener('koma-json-validator', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="JSON Validator">`. Selected native controls from its actual markup:

- `<textarea id="json-source" rows="7" data-source spellcheck="false">`
- `<button data-reset type="button">`
- `<button data-clear type="button">`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Compare nested object/array, scalar null and invalid JSON. Native parser diagnoses syntax; measure depth starting1, not inferred from formatted text. Numeric overflow is separate.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{validateJSON}=await import('./json-validator.js');assert.deepEqual(validateJSON('{"a":[1,null,true],"b":"x"}').summary,{root:'object',nodes:6,depth:3,keys:2,objects:1,arrays:1,strings:1,numbers:1,booleans:1,nulls:1,nonFiniteNumbers:0});assert.equal(validateJSON('null').summary.root,'null');assert.equal(validateJSON('1e400').summary.nonFiniteNumbers,1);assert(validateJSON('{"a":}').error);assert(validateJSON('x'.repeat(65537)).error);
```

## Accessibility, troubleshooting and safety

Do not eval JSON or display user input as HTML. Correct syntax error and check structure counts, not parsed content from prior valid input.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Syntax validity does not establish schema, trusted data or executable code safety.

## Verification

```sh
cd json-validator
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
