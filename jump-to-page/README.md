# Jump to Page

**Independent Koma Press UI control 67/180** · Actual existing source, not a static component set.

[jump-to-page.js](jump-to-page.js) · [jump-to-page.css](jump-to-page.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Enter a whole page number in the native input, then press Enter or Open. Invalid entries leave the currently open folio in place. Reset returns to the initial folio and the input's focus. The exact input value remains a native FormData field.

Use the `[data-page-case]` scaffold and add a title and summary in each `template[data-pages]` article. The input's range follows the article count. `koma-page-jump` bubbles once per changed page with `{page,title}`; reset and invalid/no-change actions do not emit it. The opened folio is announced through a status region and transitions only when reduced motion is off. There is no navigation request or persistence.

Verify with `node verify.cjs --pack` in a source checkout with Node Playwright and Chromium. Optionally set `CHROMIUM_DIR`. Local package: `npm pack ./jump-to-page`. The npm name `@brajesh31-dev/koma-jump-to-page` is planned, not yet published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-jump-to-page` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./jump-to-page.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./jump-to-page.js"></script>
```

The source operates on the authored marker `[data-page-case]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

This authored module has no named exports. Reuse the actual matching HTML and native control behavior; no exported mount function or framework-style API is implied.

Named custom events actually dispatched in source:

- `koma-page-jump`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-page-case]");
control.addEventListener("koma-page-jump", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-page-case]` | `<div>` | Authored structural, visual or status marker. |
| `[data-jump]` | `<form>` | Authored structural, visual or status marker. |
| `[data-error]` | `<small>` | id="page-error", role="status" |
| `[data-result]` | `<section>` | aria-label="Open folio" |
| `[data-status]` | `<p>` | role="status" |
| `[data-title]` | `<h2>` | Authored structural, visual or status marker. |
| `[data-summary]` | `<p>` | Authored structural, visual or status marker. |
| `[data-pages]` | `<template>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="page" id="page"` | number, min=1, max=6, step=1, required |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The input is a draft until Enter or Open evaluates it. Choose a six-item example or replace the supplied template articles with your actual local folios; the input minimum is one and maximum follows the template article count. Unique section content comes from each article's h3 and p text, not external routing. The current displayed folio and editable numeric field can differ after an invalid attempt. Do not interpret an invalid draft as successful navigation; the form itself has native validation.

Listen to koma-page-jump only when the actual page changes and use detail.page/title to update a host local reader. A request to the already displayed page does not produce a false change. Reset restores initial folio and focus without an event. Test first/last page and fractions, out-of-range numbers, keyboard Enter and reduced-motion registration. If max is surprising, inspect the authored template children rather than hardcoding the six-page demo count.

## Original artwork and visual state

Original source-demo artwork: [fern-ledger.webp](fern-ledger.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await status.textContent(),`Page ${pageNumber} of 6`)
assert.equal(await page.locator('[data-title]').textContent(),title)
assert.equal(await page.locator('[data-result]').evaluate(el=>el.getAnimations().length),0)
assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('page')),'6')
assert.equal(await field.evaluate(el=>el.validity.valid),false)
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
