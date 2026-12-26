# Paper Measure

**Independent Koma Press UI control 102/180** · Actual existing source, not a static component set.

[paper-measure.js](paper-measure.js) · [paper-measure.css](paper-measure.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Calculate actual linear unit conversion, 1 inch = 25.4 mm, 1 point = 1/72 inch. A nonnegative value up to 1000 mm is accepted. Reverse swaps source/target units using the unrounded conversion result; invalid values clear the named physical-length FormData. The rule strip reflects the actual physical length. `convertLength(value,from,to)` returns physical mm and converted value or null. `mountPaperMeasure(root)` exposes state/destroy and emits `koma-paper-measure`.

Serve `index.html` with the independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-paper-measure` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./paper-measure`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-paper-measure` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./paper-measure.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./paper-measure.js"></script>
```

The source operates on the authored marker `[data-paper-measure]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `convertLength(value,from,to)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPaperMeasure(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `UNIT_MM` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-paper-measure`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-paper-measure]");
control.addEventListener("koma-paper-measure", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountPaperMeasure` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-paper-measure]` | `<section>` | aria-label="Paper measure" |
| `[data-measure-form]` | `<form>` | Authored structural, visual or status marker. |
| `[data-value]` | `<input>` | type="number", id="measure-value", min="0", step="any", required |
| `[data-from]` | `<select>` | id="measure-from" |
| `[data-to]` | `<select>` | id="measure-to" |
| `[data-result]` | `<output>` | Authored structural, visual or status marker. |
| `[data-mm]` | `<p>` | Authored structural, visual or status marker. |
| `[data-strip]` | `<span>` | Authored structural, visual or status marker. |
| `[data-hidden]` | `<input>` | type="hidden", name="millimetres" |
| `[data-reverse]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="measure-value"` | number, min=0, step=any, required |
| `id="measure-from"` | select |
| `id="measure-to"` | select |
| `name="millimetres"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Maintain the underlying physical length in millimetres as the reference value. The helper uses exact conversion factors for mm, cm, inch and typographic point; the display is formatting, not a replacement for the unrounded result. Reverse swaps source and target units using the computed unrounded target value, preserving physical length. Invalid, negative or over-limit values omit the named canonical hidden measurement, rather than leaving stale form data.

Test exact 1 inch to 25.4 mm and repeated reversal, points conversion, zero, value beyond 1000 mm and reset. Inspect FormData and the actual rule-strip width together. The CSS strip illustrates normalized physical length; it is not calibrated to the physical screen size and should not be used as a real ruler. Preserve the native number and unit selectors. A consumer may convert this measurement for its own proof calculation but must verify any real production tolerance independently.

## Original artwork and visual state

Original source-demo artwork: [paper-measure.webp](paper-measure.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(convertLength(1,'in','mm'),{mm:25.4,value:25.4})
assert.equal(convertLength(1001,'mm','cm'),null)
assert.equal(convertLength(-1,'mm','cm'),null)
assert.equal(convertLength(NaN,'mm','cm'),null)
assert.equal(await page.locator('[data-result]').textContent(),'1 in')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
