# FormData Review

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/formdata-review/) · [Local demo](index.html) · [Runtime](formdata-review.js) · [Styles](formdata-review.css) · [Verification](verify.cjs)

Edit a local demo form (title, bounded quantity, repeated checkbox options, priority radio, note). Review reads actual ordered native FormData, retaining repeated names and excluding unchecked, disabled and unnamed fields. Values appear as literal text using DOM textContent. Invalid native fields prevent review; changing a form invalidates any previously reviewed output. Download JSON preserves the exact ordered name/value pairs. `orderedEntries(formData)` serializes string entries and file metadata if supplied; `mountFormdataReview(root)` exposes state/destroy and emits `koma-formdata-review`. No submission, uploads or storage.

## Developer contract

The runtime's exported helpers and local mount API are listed below.

### Actual public exports

- `function orderedEntries(formData)`
- `mountFormdataReview(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-formdata-review` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,entries:state()}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-formdata-review`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/formdata-review/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountFormdataReview} from './formdata-review.js';
// Use the complete, unchanged section data-formdata-review aria-label="FormData review" markup from index.html.
const root = document.querySelector("[data-formdata-review][aria-label=\"FormData review\"]");
if (root) {
  const control = mountFormdataReview(root);
  root.addEventListener('koma-formdata-review', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-formdata-review aria-label="FormData review">`. Selected native controls from its actual markup:

- `<form data-review-form novalidate>`
- `<input id="job-title" name="title" maxlength="60" value="Chapter proof" required>`
- `<input id="job-count" name="quantity" type="number" min="1" max="10" step="1" value="2" required>`
- `<input type="checkbox" name="option" value="cover" checked>`
- `<input type="checkbox" name="option" value="binding" checked>`
- `<input type="checkbox" name="option" value="color">`
- `<input type="radio" name="priority" value="normal" checked required>`
- `<input type="radio" name="priority" value="rush" required>`

Named form controls in the existing markup include `title`, `quantity`, `option`, `priority`, `note`, `disabled-field`. Use native FormData with the documented validity/selection state; repeated names require getAll/entries, and disabled fields can be omitted. Demo actions stay local.

## Worked example and edge behavior

Two checked option fields cover/binding produce repeated ordered option entries, not a collapsed object. Uncheck binding after review; prior result and download clear.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{orderedEntries}=await import('./formdata-review.js');const f=new FormData();f.append('option','one');f.append('option','two');assert.deepEqual(orderedEntries(f),[{name:'option',value:'one'},{name:'option',value:'two'}]);
```

## Accessibility, troubleshooting and safety

Keep `FormData.entries()` order; Object.fromEntries loses duplicate keys. Native invalid fields prevent review. File values are metadata only; no file content upload.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Use fictional form items and no personal information. Download local JSON precisely preserves names and values; host validates before submission.

## Verification

```sh
cd formdata-review
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
