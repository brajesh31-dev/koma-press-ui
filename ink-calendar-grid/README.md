# Ink Calendar Grid

**Independent Koma Press UI control 61/180** · Actual existing source, not a static component set.

[ink-calendar-grid.js](ink-calendar-grid.js) · [ink-calendar-grid.css](ink-calendar-grid.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A single-date, Monday-start calendar. The demo selects a print date locally and demonstrates monthly navigation, unavailable days, and a reset to the original date.

Serve `index.html`, or run `npm pack ./ink-calendar-grid` and install the resulting tarball. The planned npm name `@brajesh31-dev/koma-ink-calendar-grid` is not published.

Import the module and the exported `/style.css`. Wrap the supplied grid pattern in `<koma-ink-calendar>`; mark its heading and tbody with `data-calendar-month` and `data-calendar-days`. The sample shows the optional previous, next, reset, announcement and hidden form field. Use ISO local-calendar dates in `value`, `min`, `max`, and a whitespace-separated `unavailable` attribute. Calculations use UTC day boundaries for calendar arithmetic, not time-of-day data. Without a valid initial date, the calendar starts near the current UTC date and has no selected value. Read `value` (ISO date, or an empty string), or use `setValue(date)` to change it silently. Invalid or unavailable dates are rejected. The bubbling `koma-calendar` event reports `{value}` only after a committed user change.

Arrow keys move by day or week, Home/End move to the edge of the Monday-start week, and Page Up/Down change month (add Shift to change year). Enter and Space select available days. Unavailable dates can still be inspected with keyboard navigation but cannot be selected. The selected date remains intact during navigation. It serializes through the optional native hidden field. Reset restores the original date; no request, storage, or booking is made by the demo.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-ink-calendar-grid` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./ink-calendar-grid.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./ink-calendar-grid.js"></script>
```

The authored host is `koma-ink-calendar`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-ink-calendar")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaInkCalendar` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-calendar`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-ink-calendar");
control.addEventListener("koma-calendar", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-calendar-prev]` | `<button>` | type="button", aria-label="Previous month", disabled |
| `[data-calendar-month]` | `<h2>` | id="calendar-month", aria-live="polite" |
| `[data-calendar-next]` | `<button>` | type="button", aria-label="Next month", disabled |
| `[data-calendar-days]` | `<tbody>` | Authored structural, visual or status marker. |
| `[data-calendar-status]` | `<p>` | role="status" |
| `[data-calendar-reset]` | `<button>` | type="button", disabled |
| `[data-calendar-value]` | `<input>` | type="hidden", name="pressDate" |
| `koma-ink-calendar` | `<koma-ink-calendar>` | min="2026-12-20", max="2028-03-15" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="pressDate"` | hidden |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

For a local proof-collection date, configure the earliest/latest ISO dates and an explicit unavailable list before choosing a default. Treat the returned string as a civil date, not a UTC instant or appointment time. A consumer can read it from the host value and the named hidden field; programmatic setValue is silent, so update an external summary explicitly. If a month advances without changing the selection, that is intentional: browsing is not commitment.

Check a Monday-start week spanning two months, the keyboard focus target across Page Up/Down, and an unavailable day that is focusable but unselectable. Preserve the heading/aria-labelledby connection and live announcement. If the hidden field stays blank, check the initial date against min, max and unavailable rules rather than directly writing the day button's selected style. No timezone conversion or booking is performed.

## Original artwork and visual state

Original source-demo artwork: [winter-register.webp](winter-register.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await value(),'2026-12-29')
assert.equal(await selected(),'2026-12-29')
assert.equal(await grid.getAttribute('aria-labelledby'),'calendar-month')
assert.equal(await previous.getAttribute('aria-disabled'),'true')
assert.equal(await page.locator('[data-calendar-month]').textContent(),'December 2026')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
