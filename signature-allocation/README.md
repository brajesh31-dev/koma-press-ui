# Signature Allocation

**Independent Koma Press UI control 100/180** · Actual existing source, not a static component set.

[signature-allocation.js](signature-allocation.js) · [signature-allocation.css](signature-allocation.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Move whole paper signatures from one of three piles to another without altering the total of 120. Native selectors and amount control reject same-pile, zero, decimal, negative and over-stock transfers. Undo restores the exact previous allocation; Reset restores 50/40/30. A real FormData payload reflects current allocation and never sends data.

`transferAllocation(current,from,to,amount)` returns an independent valid object or null. `mountSignatureAllocation(root)` exposes state/destroy and emits `koma-signature-allocation` on valid transfer, undo and reset. Visual stock bars track counts and support reduced motion.

Serve `index.html` with the separate stylesheet, module and original WebP. Planned install: `npm i @brajesh31-dev/koma-signature-allocation` (not staged or published). Local verification: `npm pack ./signature-allocation`; `node verify.cjs` with Playwright/Chromium.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-signature-allocation` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./signature-allocation.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./signature-allocation.js"></script>
```

The source operates on the authored marker `[data-signature-allocation]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `transferAllocation(current,from,to,amount)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountSignatureAllocation(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `initialAllocation` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-signature-allocation`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-signature-allocation]");
control.addEventListener("koma-signature-allocation", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountSignatureAllocation` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-signature-allocation]` | `<section>` | aria-label="Signature allocation" |
| `[data-allocation-form]` | `<form>` | Authored structural, visual or status marker. |
| `[data-segment]` | `<span>` | Authored structural, visual or status marker. |
| `[data-count]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-total]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-from]` | `<select>` | id="alloc-from" |
| `[data-to]` | `<select>` | id="alloc-to" |
| `[data-amount]` | `<input>` | type="number", id="alloc-amount", min="1", max="50", step="1", required |
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |
| `[data-bar]` | `<div>` | Authored structural, visual or status marker. |
| `[data-transfer]` | `<button>` | type="submit" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="alloc-from"` | select |
| `id="alloc-to"` | select |
| `id="alloc-amount"` | number, min=1, max=50, step=1, required |
| `name="press"` | hidden |
| `name="bind"` | hidden |
| `name="archive"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat the source's three piles as an integer conservation model: transfer from one pile subtracts the amount and adds the same amount to another, keeping the initial total exactly 120. The pure transfer helper accepts only known distinct pile names, safe nonnegative integer existing counts and a positive available whole transfer; invalid requests return null without mutation. The returned allocation is independent of prior state. The actual FormData hidden/current values must match stock bars rather than trusting the illustration.

Test a valid transfer, same pile, zero, fractional amount, overstock, undo and reset. Verify the summed counts before/after remain equal and all piles are nonnegative. The demo starts press/bind/archive at 50/40/30; custom application inventory still needs authoritative bounds and permission checks. The emitted allocation event reports actual state. No inventory service is attached, and the visible allocation cannot itself authorize movement of real stock.

## Original artwork and visual state

Original source-demo artwork: [signature-allocation.webp](signature-allocation.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(transferAllocation(initialAllocation,'press','bind',7),{press:43,bind:47,archive:30})
assert.equal(transferAllocation(initialAllocation,from,to,n),null)
assert.deepEqual(await values(),{press:'43',bind:'47',archive:'30'})
assert.equal(await page.locator('[data-total]').textContent(),'120')
assert.deepEqual(await values(),{press:'43',bind:'30',archive:'47'})
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
