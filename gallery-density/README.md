# Gallery Density

**Independent Koma Press UI control 70/180** · Actual existing source, not a static component set.

[gallery-density.js](gallery-density.js) · [gallery-density.css](gallery-density.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Native spacing controls for a proof card list. Comfortable gives more space around and between cards; Compact genuinely reduces card padding, gaps and thumbnail height. Both modes preserve a one-column reading order and the same type size. Reset returns to the browser's default radio choice and leaves other form controls free to reset normally. The choice lives only on the current page.

To reuse the control, put a form with `data-density-controls` inside a `data-gallery-density` wrapper. Give it an `aria-controls` pointing to the card list's unique ID, and provide a native radio group named `density` with `comfortable` and `compact` values. The list's `data-density` attribute follows the value. The browser preserves native keyboard/touch selection and exact FormData.

## Verification

The original `last-train.webp` (768 × 512) depicts an empty elevated platform at night. The source-only verifier checks real layout, keyboard/touch inputs, reset and reduced motion at 930, 390 and 320 px, but is not a release gate:

```sh
node verify.cjs --source-only
```

Run `npm test` for source and offline package verification and `node verify.cjs --browser` for full browser verification. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` for local test runners. Planned package `@brajesh31-dev/koma-gallery-density`; not staged or published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-gallery-density` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./gallery-density.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./gallery-density.js"></script>
```

The source operates on the authored marker `[data-gallery-density]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

This authored module has no named exports. Reuse the actual matching HTML and native control behavior; no exported mount function or framework-style API is implied.

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-gallery-density]` | `<main>` | Authored structural, visual or status marker. |
| `[data-density-controls]` | `<form>` | id="settings", aria-controls="proof-cards" |
| `[data-density]` | `<ul>` | id="proof-cards", aria-label="Last Train artwork proofs" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="density"` | radio |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat density as an application spacing preference independent of content order. The authored form's aria-controls resolves the actual controlled list by a unique document ID. The chosen native radio value updates that list's data-density, and written CSS adjusts card padding/gap/thumbnail height while type size and reading order stay the same. No separate custom event or invented responsive layout API is exposed.

When adapting the scaffold, place the controlled list inside the same wrapper and preserve the exact compatible comfortable/compact values. Verify that native form reset still resets unrelated fields while the density update follows the browser's reset state on the next animation frame. Test actual measured spacing rather than relying on the appearance of the pressed radio. If controls change but cards do not, check the target ID and wrapper containment; invalid mappings are deliberately not wired. The mode is local page state only.

## Original artwork and visual state

Original source-demo artwork: [last-train.webp](last-train.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
assert.equal(await page.getByRole('button',{name:'Reset spacing'}).evaluate(e=>getComputedStyle(e).transitionDuration),'0s')
```

Mode flags found in verifier source: `--browser`, `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
