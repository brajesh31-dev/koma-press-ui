# Language Selector

**Independent Koma Press UI control 66/180** · Actual existing source, not a static component set.

[language-selector.js](language-selector.js) · [language-selector.css](language-selector.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Serve the package directory over HTTP and open `index.html`. Choose English, Japanese, or Arabic to translate the harbor dispatch, including the departure label, displayed time, and illustration description. The dispatch sets its own `lang` and `dir` attributes, with right-to-left layout for Arabic. The surrounding language controls remain in English.

`new FormData(form).get('language')` returns `en`, `ja`, or `ar`. Reset restores English and its left-to-right layout. Translations are bundled locally. The module auto-mounts forms marked `[data-language-selector]` and exports `mountLanguageSelector(form)` for manual mounting.

Run `npm test` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` to a local Playwright module path and `CHROMIUM_PATH` to a local Chromium executable if needed. The verifier uses local package files and makes no network requests.

The included original `lantern-ferry.webp` illustration depicts a fictional stone harbor under a vermilion moon (1536 × 1024). Run `node verify.cjs --pack` for the full artwork, translation, direction, FormData and offline package checks at 930, 390 and 320 px.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-language-selector` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./language-selector.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./language-selector.js"></script>
```

The source operates on the authored marker `[data-language-selector]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `mountLanguageSelector(form)` | Exported function. See operation notes and the implementation for return values and effects. |
| `translations` | Exported constant from the existing module. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountLanguageSelector` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-language-selector]` | `<form>` | Authored structural, visual or status marker. |
| `[data-message]` | `<p>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="language" id="edition-language"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The chosen locale is the exact native named en, ja or ar value. Use it as a local edition-language preference; the bundled translations apply only to the authored harbor dispatch, not the whole application or operating system. The excerpt gets its own lang and dir attributes so Arabic adopts the actual right-to-left layout while surrounding controls remain English. Do not apply a global document direction change unless your own application explicitly requires it.

Inspect the original/translated departure label, time and illustration description, and verify the scoped language/direction after each selection and after reset to English. If a consumer swaps the translation catalog, maintain corresponding language keys and accessible alt content; the current source is intentionally limited to the bundled set, not a machine translation service. Native radio selection and FormData are authoritative; the illustrative harbor remains original context.

## Original artwork and visual state

Original source-demo artwork: [lantern-ferry.webp](lantern-ferry.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await edition.getAttribute('lang'),code)
assert.equal(await edition.getAttribute('dir'),direction)
assert.equal(await edition.evaluate(e=>getComputedStyle(e).direction),direction)
assert.equal(await page.getByRole('heading',{name:title}).textContent(),title)
assert.equal(await edition.locator('[data-message=station]').textContent(),station)
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
