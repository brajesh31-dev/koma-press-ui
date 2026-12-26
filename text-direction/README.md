# Text Direction

**Independent Koma Press UI control 69/180** · Actual existing source, not a static component set.

[text-direction.js](text-direction.js) · [text-direction.css](text-direction.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A native radio selector for authoring a bilingual preview. Left to right and Right to left set the paragraph’s actual HTML `dir`; Auto uses the browser’s first-strong-character resolution independently for each paragraph. Start alignment and the leading red registration rule follow the resolved direction. The selected value is available through native FormData. Reset returns to the authored default.

Serve `index.html` over HTTP. Import the module and `/style.css` to use it elsewhere; start from the demo’s `<koma-text-direction>` markup with `[data-direction-form]`, a native `direction` radio group, and marked `[data-direction-sample]` elements. The visible status marker is optional. Use the `direction` getter or `setDirection('ltr'|'rtl'|'auto')` for a silent programmatic change. User changes and reset emit `koma-direction`, with `{direction,previous}`, only when the direction changes. Nothing is sent or persisted.

The planned npm name is `@brajesh31-dev/koma-text-direction` and is not published. Run `npm test` for complete source and offline package validation; use `PLAYWRIGHT_MODULE` or `--browser` with an installed browser for rendering and controls. The `--functional-only` option deliberately skips artwork and package gates and is not sufficient for a release.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-text-direction` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./text-direction.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./text-direction.js"></script>
```

The authored host is `koma-text-direction`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-text-direction")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaTextDirection` | Exported native custom-element class. |
| `direction` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-direction`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-text-direction");
control.addEventListener("koma-direction", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-direction-form]` | `<form>` | Authored structural, visual or status marker. |
| `[data-direction-sample]` | `<p>` | Authored structural, visual or status marker. |
| `[data-direction-status]` | `<p>` | role="status" |
| `koma-text-direction` | `<koma-text-direction>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="direction"` | radio |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the selector to set text writing direction without changing the content's language or rewriting strings. For Auto, the browser resolves each marked paragraph independently according to its first strong character, so mixed-language paragraphs can have different leading edges. The component applies actual dir attributes, not just a reversed visual layout; the leading registration rule follows resolved direction.

Maintain a named radio group, one of the supported canonical modes and each marked sample element. Use setDirection for a silent script update and the koma-direction detail for changed user/reset states. Check left, right and auto in the supplied mixed samples and read the exact native value; resetting should restore the authored default. If the rule appears on a surprising side in auto mode, inspect the first strong character and actual resolved direction. This mechanism does not translate, localize dates or set application-wide language.

## Original artwork and visual state

Original source-demo artwork: [ribbon-letter.webp](ribbon-letter.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.equal(await page.getByRole('button',{name:'Reset direction'}).evaluate(el=>getComputedStyle(el).transitionDuration),'0s')
assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
```

Mode flags found in verifier source: `--browser`, `--functional-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
