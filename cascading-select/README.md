# Cascading Select

**Independent Koma Press UI control 71/180** · Actual existing source, not a static component set.

[cascading-select.js](cascading-select.js) · [cascading-select.css](cascading-select.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Pick an imprint to enable its series selector. Changing the imprint clears any previous series and fills the native child selector with only that imprint's options. The draft ticket says what is available or selected without consulting a backend.

- A named, required parent select and named, required child select preserve normal keyboard and mobile picker behavior. The disabled child is omitted from `FormData`; an enabled but unchosen child contributes an empty value and fails form validation.
- Reuse the markup with a `template[data-series-options]`. Each option has a `data-imprint` matching its parent option value. IDs for the selects and their labels must be unique on the page.
- Reset restores the authored default imprint and clears the child selection. When no series belongs to an imprint, the child stays disabled and the status explains why.
- The final series prints a status stamp; reduced motion removes the brief slide. Neither control contacts a live catalogue.

Serve the folder over HTTP and open `index.html`. Use `node verify.cjs --source-only` for functional diagnostics only. The included `imprint-bookshop.webp` (1024 × 1536) depicts a fictional bookseller. Run `node verify.cjs --pack` for full visual and offline package verification. Registry publication is not implied.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-cascading-select` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./cascading-select.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./cascading-select.js"></script>
```

The authored host is `koma-cascading-select`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-cascading-select")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaCascadingSelect` | Exported native custom-element class. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-imprint]` | `<select>` | name="imprint", id="catalogue-imprint", required |
| `[data-series]` | `<select>` | name="series", id="catalogue-series", required, disabled |
| `[data-series-options]` | `<template>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |
| `koma-cascading-select` | `<koma-cascading-select>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="imprint" id="catalogue-imprint"` | select, required |
| `name="series" id="catalogue-series"` | select, required, disabled |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use stable parent IDs and a template containing child options whose data-imprint matches that parent option value. The native child is disabled when no valid parent/options are available; disabled controls are omitted from FormData, while an enabled unchosen required child contributes an empty value and blocks validation. Changing parent intentionally clears a previously selected series, even if labels look similar. Do not keep a stale child value from a different imprint.

Check one parent with several options, another parent with none, an empty initial choice and reset to the authored default. Keep both select labels/IDs independent across instances. Use native FormData and form validity before accepting the local draft; the visual ticket is only a registration of current state. If series options are missing, inspect the actual template and IDs rather than adding an unverified remote lookup. This source has no live catalogue or reservation capability.

## Original artwork and visual state

Original source-demo artwork: [imprint-bookshop.webp](imprint-bookshop.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await values(),{imprint:''})
assert.equal(await parent.inputValue(),'paper-lantern')
assert.deepEqual(await childOptions(),['','the-roof-garden','paper-birds-at-dawn'])
assert.equal(await status.textContent(),'2 series available.')
assert.deepEqual(await values(),{imprint:'paper-lantern',series:''})
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
