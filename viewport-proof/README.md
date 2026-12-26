# Viewport Proof

**Independent Koma Press UI control 65/180** · Actual existing source, not a static component set.

[viewport-proof.js](viewport-proof.js) · [viewport-proof.css](viewport-proof.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Serve the package directory over HTTP and open `index.html`. Use the 320, 390, or 768 px presets, or set any integer width from 280 to 960 px with the slider. The readout measures the actual border-box width of the preview in CSS pixels. A wide proof scrolls within the stage. The proof switches between one and two columns using a container query, while the browser viewport stays at its current size. Reset restores 390 px.

The module auto-mounts forms marked `[data-viewport-proof]` and exports `mountViewportProof(form)` for manual mounting. The demo has no runtime dependencies.

Run `npm test` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` to a local Playwright module path and `CHROMIUM_PATH` to a local Chromium executable if needed. The verifier uses local package files and makes no network requests.

The included original `crop-table.webp` illustration is an inked elevated railway proof on a crop table (1536 × 1024). Standard verification covers the image and behavior at 930, 390, and 320 px. For a source-only diagnostic, use `SKIP_ART_CHECK=1 npm test`; that is not a release gate. No device is emulated; the proof is a resizable CSS container.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-viewport-proof` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./viewport-proof.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./viewport-proof.js"></script>
```

The source operates on the authored marker `[data-viewport-proof]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `mountViewportProof(form)` | Exported function. See operation notes and the implementation for return values and effects. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountViewportProof` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-viewport-proof]` | `<form>` | Authored structural, visual or status marker. |
| `[data-width]` | `<button>` | type="button" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="width" id="proof-width"` | range, min=280, max=960, step=1 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this for evaluating a local card inside a resizable container, not simulating a physical phone or replacing browser device emulation. The slider and preset represent the actual target proof border-box width in CSS pixels; the browser's own innerWidth remains unchanged. A 768 px proof inside a 320 px viewport may overflow its labelled stage horizontally without making the entire document overflow. The rendered content switches its columns according to the container query, not a pretend device label.

Check all three authored presets, nonpreset width, actual getBoundingClientRect measurement, container-query column transition and native form width. Use reset to return to 390; an externally changed visual CSS width without the source state will not be equivalent to selecting a new proof. Preserve the real preview region, range label and status. A screen's device-pixel ratio, touch capability, operating system and network conditions are outside this component's scope.

## Original artwork and visual state

Original source-demo artwork: [crop-table.webp](crop-table.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await range.inputValue(),String(n))
assert.equal(await frame.evaluate(el=>el.getBoundingClientRect().width),n)
assert.equal(await status.textContent(),n+' px')
assert.equal(await page.locator('form').evaluate(el=>new FormData(el).get('width')),String(n))
assert.equal(await page.evaluate(()=>innerWidth),width)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
