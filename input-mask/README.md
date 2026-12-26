# Input Mask

**Independent Koma Press UI control 63/180** · Actual existing source, not a static component set.

[input-mask.js](input-mask.js) · [input-mask.css](input-mask.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Enter a fictional 10-digit print reference in the pattern 000-000-0000. Pasted separators are removed and leading zeros are preserved. Editing and selection work in the native field. The named hidden field exposes only the digit string in FormData. Native validation blocks incomplete and overlong entries. Reset clears the reference.

Serve this folder with a local static server and open `index.html`. Run `node verify.cjs` with Playwright and Chromium installed. Set `CHROMIUM_DIR` to use a particular Chromium executable.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-input-mask` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./input-mask.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./input-mask.js"></script>
```

The source operates on the authored marker `[data-mask]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `formatReference(value)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountInputMask(form)` | Exported function. See operation notes and the implementation for return values and effects. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountInputMask` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-mask]` | `<form>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="reference"` | tel, required |
| `name="reference"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Choose the mask when the application needs an exact ten-character digit reference rather than a numeric value. Keep it a string throughout integration: converting to Number would destroy leading zeroes. The formatted visible field groups digits for readability, while the native named hidden field carries the canonical digits only. The form validation and status distinguish a partial draft from an accepted ten-digit reference.

Test middle-of-string edits, selection replacement and a paste containing separators. Verify that incomplete and overlong references cannot produce a misleading accepted result, and that reset clears both the visible input and canonical payload. The formatReference helper describes formatting, not a backend validity or uniqueness check. If a consumer reads the formatted visible field instead of the named hidden field, hyphens can leak into the expected reference schema. Use the actual named field and check validity before processing.

## Original artwork and visual state

Original source-demo artwork: [register-mechanism.webp](register-mechanism.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), mobile)
assert.equal(await field.getAttribute("aria-invalid"), "true")
assert.equal(await status.innerText(), "")
assert.equal(await value(), "0010020034")
assert.equal(await field.inputValue(), "001-009-0034")
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
