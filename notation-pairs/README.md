# Notation Pairs

**Independent Koma Press UI control 87/180** · Actual existing source, not a static component set.

[notation-pairs.js](notation-pairs.js) · [notation-pairs.css](notation-pairs.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Edit terms and their definitions as coupled records. Each row has separate native editable fields. The normalized duplicate check ignores case, leading/trailing whitespace, and compatible Unicode presentation differences, but it does not alter the submitted text. Terms are required and limited to 32 Unicode code points; definitions are required and limited to 140. Invalid fields receive inline errors and block native form submission.

Use the demo’s `<koma-notation-pairs>` markup and import the module and `/style.css`. The required row template supplies native inputs, a remove button, and optional inline error markers. A seed template supplies initial records. Each row serializes in order as `pairs[index][term]` and `pairs[index][definition]`; deletion and undo never swap terms with definitions. `pairs` returns a snapshot of current values. Add moves focus to the new term, remove moves focus to an adjacent term, and Undo restores the last deleted row in its original position if capacity allows. At least one row remains. Reset restores the original records. The demo validates the form locally but does not submit, send, or persist anything.

The planned npm name is `@brajesh31-dev/koma-notation-pairs`. The original `margin-drawers.webp` artwork is included. Run the normal browser and offline-package verification before release.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-notation-pairs` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./notation-pairs.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./notation-pairs.js"></script>
```

The authored host is `koma-notation-pairs`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-notation-pairs")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaNotationPairs` | Exported native custom-element class. |
| `pairs` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-pairs-initial]` | `<template>` | Authored structural, visual or status marker. |
| `[data-sample-term]` | `<span>` | Authored structural, visual or status marker. |
| `[data-pairs-row]` | `<template>` | Authored structural, visual or status marker. |
| `[data-pair-index]` | `<span>` | Authored structural, visual or status marker. |
| `[data-pair-term]` | `<input>` | type="text", required |
| `[data-pair-definition]` | `<textarea>` | required |
| `[data-pair-delete]` | `<button>` | type="button" |
| `[data-pairs-list]` | `<ol>` | aria-label="Editable term and definition pairs" |
| `[data-pair-add]` | `<button>` | type="button", disabled |
| `[data-pair-undo]` | `<button>` | type="button", disabled |
| `[data-pairs-status]` | `<p>` | role="status" |
| `koma-notation-pairs` | `<koma-notation-pairs>` | Authored structural, visual or status marker. |
| `[data-pair-term-error]` | `<p>` | Authored structural, visual or status marker. |
| `[data-pair-definition-error]` | `<p>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat each row as an atomic term/definition record with its own ID/order. The uniqueness check uses normalized/case-insensitive terms for comparison without rewriting the original text submitted. This distinction matters when two visually equivalent Unicode presentations differ in underlying code points. Terms and definitions have their own required/length constraints. Removing a row must not pair another row's definition with its term; the indexed form keys are regenerated to match the current order.

Test blank fields, case/compatible Unicode duplicates, over-limit values, adding and removing a row, undo at original index and reset. Keep required template inputs, remove buttons, labels and error regions. At least one row remains; adding requires capacity. The fresh pairs getter exposes current fields but valid normal submission depends on browser validation. Consumer code remains responsible for safely handling terms/definitions as data; this source does not persist them or upload an application glossary.

## Original artwork and visual state

Original source-demo artwork: [margin-drawers.webp](margin-drawers.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.deepEqual(await entries(),expected)
assert.equal(await term(3).evaluate(el=>el.validationMessage),'This term already appears.')
```

Mode flags found in verifier source: `--browser`, `--functional-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
