# CSV Import Preview

[Standalone live gallery](https://brajesh31-dev.github.io/koma-press-ui/csv-import-preview/) · [Local demo](index.html) · [Runtime](csv-import-preview.js) · [Styles](csv-import-preview.css) · [Verification](verify.cjs)

Paste CSV or choose a local file, parse quoted and multiline cells, and preview real columns and records. Invalid quoting or unequal column counts are rejected.

## Developer contract

Labeled paste and file controls, explicit parse errors and accessible preview table. Valid result rows fade in briefly; reduced motion disables animation.

`parseCSV(source)` handles UTF-8 BOM, LF/CRLF, escaped quotes, embedded line breaks and exact column counts, returning header/rows or an error. `mountCSVImport(root)` exposes copied state/destroy and `koma-csv-import` events. Files are read locally with a 64 KiB cap; their raw line endings are parsed before textarea normalization. Cell contents render as literal text.

### Actual public exports

- `function parseCSV(source)`
- `mountCSVImport(root)` mounts the actual element structure, exposing `state()` and `destroy()` as documented in the source. This is a DOM-mount API, not an invented native custom-element tag.

The source dispatches `koma-csv-import` from the mounted root as a bubbling custom event. The actual detail expression is:

```js
{action,rows:data.rows.length,columns:data.header.length}
```

Expressions such as `state()` or `current` are internal values, not extra public methods. Values/events describe local component behavior; use the exported helpers for independent calculations and read the mounted state for the actual view. Do not mutate returned data as a substitute for the documented interaction.

## Install and integrate

Serve the complete checked-out folder at a local HTTP origin; `index.html` loads its original JS, CSS and source-specific artwork. Follow the repository's actual package metadata and preserve dependencies between files. The planned package coordinate is `@brajesh31-dev/koma-csv-import-preview`; do not assume public npm or registry publication from the development manifest. A code-only registry archive may omit gallery images and artwork-dependent demo files according to the separately verified delivery scope. The full original gallery remains available at the source link.

```sh
# From this repository's root, use the source demo.
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/csv-import-preview/index.html
```

Use the exact existing `index.html` section, not an empty custom tag. If moving into an independent page, copy its complete labelled structure, preserve the data attributes and include its local CSS. Avoid using the generic data-control selector for unrelated sibling controls. Prefer one independent component per demo.

```html
<script type="module">
import {mountCSVImport} from './csv-import-preview.js';
// Use the complete, unchanged section data-control aria-label="CSV Import Preview" markup from index.html.
const root = document.querySelector("[data-control][aria-label=\"CSV Import Preview\"]");
if (root) {
  const control = mountCSVImport(root);
  root.addEventListener('koma-csv-import', event => {
    const detail = event.detail;
    // Route the documented local action/summary to your host.
    // Do not assume a remote commit.
  });
  const snapshot = control.state();
  // Call control.destroy() before removing your mounted root.
}
</script>
```

The existing root is `<section data-control aria-label="CSV Import Preview">`. Selected native controls from its actual markup:

- `<textarea id="source" data-source rows="5" spellcheck="false">`
- `<input id="file" data-file type="file" accept=".csv,text/csv">`
- `<button type="button" data-reset>`

Do not infer native form submission merely from a visual control. Read the documented local state/event and explicitly integrate the application's validation/persistence.

## Worked example and edge behavior

Parse BOM CSV with quoted comma, CRLF multiline field and double-escaped quote: a,b and line1\r\nline2 remain exact values. Unequal columns, duplicate headers or unclosed quotes fail.

The source verification file includes this reproducible model-only setup and assertions (execute from the component folder in an ES module; the full harness also exercises the browser):

```js
import assert from 'node:assert/strict';
const{parseCSV}=await import('./csv-import-preview.js');assert.deepEqual(parseCSV('\uFEFFid,note\r\nA,"a,b"\r\nB,"line1\r\nline2"\r\nC,"a""b"\r\n'),{header:['id','note'],rows:[['A','a,b'],['B','line1\r\nline2'],['C','a"b']]});assert(parseCSV('a,b\n1').error);assert(parseCSV('a,b\n"x,2').error);assert(parseCSV('a,a\n1,2').error);assert(parseCSV('a,b\n"x"oops,2').error);assert.deepEqual(parseCSV('a,b\n1,'),{header:['a','b'],rows:[['1','']]});
```

## Accessibility, troubleshooting and safety

Keep raw file line endings until parser completes; textarea can normalize. Enforce local 64 KiB cap and show actual parse error rather than dropping bad rows.

Keep the actual labels, native controls, visible focus and meaningful state feedback from the demo. Test a keyboard-only path, touch where appropriate, independent local instances and narrow viewport layout. Preserve existing reduced-motion behavior; do not invent a fake transition or semantic state to satisfy an example.

Local file reading only; do not use private files in demo or assume CSV is safe for spreadsheet execution.

## Verification

```sh
cd csv-import-preview
node verify.cjs
```

The existing verification harness uses a real Playwright/Chromium test runtime (the repository can supply `PLAYWRIGHT_MODULE`). It inspects actual local state, DOM interactions and source-specific conditions; the linked file is the authority for what it checks. A new documentation draft is not itself proof that hosted or browser checks passed. Record the exact source revision, browser, viewport and observed result, and distinguish model assertions, hosted test gates, archive validation and public registry delivery. 

Original software and existing artwork provenance are described in [LICENSE](LICENSE) and [NOTICE](NOTICE.md). No external artwork, protected music or new audio playback is introduced by this guide.
