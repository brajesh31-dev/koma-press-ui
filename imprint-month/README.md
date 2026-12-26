# Imprint Month

**Independent Koma Press UI control 78/180** · Actual existing source, not a static component set.

[imprint-month.js](imprint-month.js) · [imprint-month.css](imprint-month.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A month/year selector for an edition archive. It accepts only a valid period within the inclusive native min and max and submits one canonical `YYYY-MM` string. The native `type=month` field is paired with month buttons for direct touch, keyboard, or pointer navigation. A simple `YYYY-MM` text fallback uses the same validation in browsers without a native month field.

Adapt the scaffold in `index.html`, passing a labelled named month input with optional four-digit year min and max values. In the calendar, Left/Right move one month, Up/Down four, Home/End to the year bounds, and Page Up/Down one year. Movement across December and January shows the adjacent year. Previous/next year buttons browse without changing the submitted period. Reset restores the default and redraws. `value` exposes the valid string or null, and `koma-imprint-change` emits `{value, source}` for valid committed changes. Motion honors reduced-motion settings. The demo is completely local.

The original `edition-spines.webp` artwork (1080 × 1440) depicts a fictional clerk selecting a stitched edition from an archive. See `ART-BRIEF.md` for the direction. Verify source behavior via `node verify.cjs --behavior-only`; full release gate `node verify.cjs --pack` additionally decodes artwork and checks the offline package. Planned package: `@brajesh31-dev/koma-imprint-month`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-imprint-month` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./imprint-month.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./imprint-month.js"></script>
```

The authored host is `koma-imprint-month`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-imprint-month")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaImprintMonth` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-imprint-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-imprint-month");
control.addEventListener("koma-imprint-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-error]` | `<p>` | id="edition-error", role="status" |
| `[data-prev]` | `<button>` | type="button", aria-label="Previous year" |
| `[data-year]` | `<strong>` | Authored structural, visual or status marker. |
| `[data-next]` | `<button>` | type="button", aria-label="Next year" |
| `[data-months]` | `<div>` | role="group", aria-label="Choose an edition month" |
| `[data-status]` | `<p>` | aria-live="polite" |
| `koma-imprint-month` | `<koma-imprint-month>` | Authored structural, visual or status marker. |
| `[data-result]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="edition-month" id="edition-month"` | month, min=2025-03, max=2028-10, required |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use one canonical period string rather than converting a month into an arbitrary timestamp/day. The native type=month or its text fallback is paired with an accessible twelve-month button grid for browsing. Previous/next year navigation changes the displayed year without committing a period. Direct keyboard movement across January/December can browse adjacent years, but selection must still satisfy the inclusive min/max bounds. Read the actual value getter or named native field rather than assuming the displayed year is the submitted value.

Test a period at both constraints, a malformed YYYY-MM draft, calendar cross-year movement and native reset. Confirm that the browser fallback text validation still rejects invalid months. Keep the actual native input's unique label and name. The control represents a monthly edition choice, not an actual archive search, booking or day-level recurrence. If the year preview shifts but the form is unchanged, explicitly select an available valid month.

## Original artwork and visual state

Original source-demo artwork: [edition-spines.webp](edition-spines.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await root.evaluate(el=>el.value),value)
assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('edition-month')),value)
assert.equal(await year.textContent(),shown)
assert.equal(await stamp.textContent(),label+' selected.')
assert.equal(await month('January 2027').evaluate(el=>document.activeElement===el),true)
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
