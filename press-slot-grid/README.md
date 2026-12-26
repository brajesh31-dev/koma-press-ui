# Press Slot Grid

**Independent Koma Press UI control 80/180** · Actual existing source, not a static component set.

[press-slot-grid.js](press-slot-grid.js) · [press-slot-grid.css](press-slot-grid.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A real availability matrix. Open positions carry a positive available count; full, closed and unknown are separate non-selectable states. Missing data is never displayed as available or as zero capacity. Selection sends a single local form value, not a reservation.

Import the module and CSS. Use `<koma-press-slot-grid name="slot"></koma-press-slot-grid>` inside a form. Set `.schedule` to `{days: ['2027-01-19'], times: ['09:00'], slots: [{date:'2027-01-19', time:'09:00', status:'open', capacity:2}]}`. Dates and times are validated and sorted; supply 1–7 days and 1–12 times. `.value` is empty or a canonical local `YYYY-MM-DDTHH:MM` open slot. Selecting a different open slot emits one bubbling `koma-slot-change`; programmatic assignment, changed availability and form reset do not emit events. If selected availability disappears, the selection clears instead of silently moving. Native buttons work with keyboard and touch; arrow keys move through other open slots in a row/column. The table can scroll on narrow screens.

## Original artwork

`press-schedule.webp` (1080 × 720) depicts layered steel print beds and paper jobs. The availability matrix is rendered from actual local data, never embedded in art. Normal verification checks the original WebP and functional grid.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-slot-grid` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-slot-grid.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-slot-grid.js"></script>
```

The authored host is `koma-press-slot-grid`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-slot-grid")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaPressSlotGrid` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |
| `value`, `schedule` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-slot-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-press-slot-grid");
control.addEventListener("koma-slot-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-press-slot-grid` | `<koma-press-slot-grid>` | name="slot" |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Supply known days, times and explicit availability statuses from the caller. Missing slot data is unknown, not automatically free or full. A positive-capacity open slot alone may be selected; full, closed and unknown states remain distinct. The date/time string is a local slot key, not a UTC instant nor a guaranteed appointment. If the supplied schedule changes such that the previously selected open slot disappears, the selected value clears instead of silently choosing a nearby time.

Validate uniqueness and bounds for the schedule before replacing state. Test open versus full/closed/unknown cells, selection of an actual existing key, keyboard movement among open slots, replacement of selected availability, and form reset. Preserve distinct accessible labels, positive availability count, table semantics and scrollable narrow stage. A consuming application must check current authoritative availability and perform any reservation separately. A displayed open count is caller-supplied data and does not establish external stock or booking status.

## Original artwork and visual state

Original source-demo artwork: [press-schedule.webp](press-schedule.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await c.evaluate(e=>e.value),s)
assert.equal(await page.locator('form').evaluate(e=>new FormData(e).get('slot')),s)
assert.equal(await c.locator('button[aria-pressed=true]').count(),s?1:0)
assert.equal(await c.locator('td[data-status=unknown]').count(),3)
assert.equal(await c.locator('td[data-status=full] button').count(),0)
```

Mode flags found in verifier source: `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
