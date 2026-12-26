# Press Weekdays

**Independent Koma Press UI control 77/180** · Actual existing source, not a static component set.

[press-weekdays.js](press-weekdays.js) · [press-weekdays.css](press-weekdays.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose a bounded date window and a weekly recurrence. The preview shows actual calendar dates matching the weekdays, from the first through last date inclusive. Nothing is sent to a calendar, account, or booking service.

- The native date inputs accept January–March 2027 in this demo, with a maximum inclusive span of 31 days. ISO day boundaries are calculated in UTC so the timeline does not shift with local time zones.
- Native named checkboxes submit each selected weekday value in Monday-to-Sunday order. Values match JavaScript weekday indexes: Sunday is `0`, Monday is `1`, and so on.
- **Set local rule** stores the current draft in memory and emits `koma-press-rule` with `{start, end, weekdays, dates}`. It does not write to browser storage. **Cancel changes** restores the last set rule (or initial defaults). **Reset defaults** restores all authored values and clears the local rule.
- `element.rule` returns the current valid window and matching dates or `null` for an invalid window. `recurringDates(startMs, endMs, weekdays)` returns ISO dates from UTC midnight millisecond boundaries.

The original `weekday-collage.webp` illustration is included (1536 × 1024). Run `node verify.cjs --pack` for layout, artwork, interactive recurrence and offline local install; `--source-only` is a behavior diagnostic. No registry release is implied.

## Original artwork brief
A landscape 1536×1024, print-era manga collage: an oblique workbench with seven overlapping blank press slips held by one vermilion paperclip, an inking roller and drying proofs catching side light, tactile cream paper and forceful black hatchwork. No lettering, logos, dates, or recognizable characters. Keep the roller and overlapping slips near the center for the responsive crop.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-weekdays` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-weekdays.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-weekdays.js"></script>
```

The authored host is `koma-press-weekdays`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-weekdays")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `recurringDates(startMs, endMs, weekdays)` | Exported function. See operation notes and the implementation for return values and effects. |
| `KomaPressWeekdays` | Exported native custom-element class. |
| `rule` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-press-rule`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-press-weekdays");
control.addEventListener("koma-press-rule", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-schedule-state]` | `<p>` | Authored structural, visual or status marker. |
| `[data-occurrences]` | `<ol>` | Authored structural, visual or status marker. |
| `[data-cancel]` | `<button>` | type="button", disabled |
| `koma-press-weekdays` | `<koma-press-weekdays>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="start" id="press-start"` | date, min=2027-01-01, max=2027-03-31, required |
| `name="end" id="press-end"` | date, min=2027-01-01, max=2027-03-31, required |
| `name="weekday"` | checkbox |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Model the window as inclusive UTC-midnight date boundaries and the selected weekday indexes as a set of actual recurrence filters. The displayed matching dates reflect the current draft; Set local rule is the explicit committed operation. The rule getter may return null for an invalid date window, and cancelled edits restore the last in-memory rule, not a calendar backend. Reset defaults clears that local rule. A native form's weekday values are repeated named entries in Monday-to-Sunday visual order; do not assume Sunday is index seven.

Test the first and last included dates, a weekday absent from the window, invalid/reversed bounds and span greater than 31 inclusive days. Verify applying a valid rule generates only matching ISO dates, then change draft and cancel. The date computation avoids local time shifts by using UTC day arithmetic. A consumer may interpret the recurrence against its own scheduling rules, but the component performs no booking or external synchronization.

## Original artwork and visual state

Original source-demo artwork: [weekday-collage.webp](weekday-collage.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await dates(),defaults)
assert.deepEqual((await rule()).weekdays,[1,3])
assert.deepEqual(await dates(),['2027-02-01','2027-02-03','2027-02-07','2027-02-08','2027-02-10','2027-02-14'])
assert.deepEqual(await values(),[['start','2027-02-01'],['end','2027-02-14'],['weekday','1'],['weekday','3'],['weekday','0']])
assert.deepEqual(await host.evaluate(e=>e.events),[applied])
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
