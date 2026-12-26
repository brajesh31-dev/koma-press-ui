# Edition Week

**Independent Koma Press UI control 79/180** · Actual existing source, not a static component set.

[edition-week.js](edition-week.js) · [edition-week.css](edition-week.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Select an ISO week-year and week number to inspect all seven actual civil dates. Week 1 is the week containing January 4; the first day is Monday. Some years have 53 weeks. Dates are computed in UTC to avoid daylight-saving changes and day shifts across time zones.

## Integration

Import `edition-week.js`, load `edition-week.css`, and place `<koma-edition-week name="editionWeek" value="2020-W53"></koma-edition-week>` in a form. The supported ISO week-years are 1900–2199. FormData contains one canonical `YYYY-Www` string under the given name. Invalid or incomplete drafts maintain the prior valid value, show an explanation, and block regular submission. Reset restores the starting selection.

Programmatically read or set `.value` and read the Monday-to-Sunday `.dates` list of ISO dates. Setting an invalid week throws without changing state. The exported pure helpers `isoWeeksInYear(year)` and `isoWeekRange(year, number)` support independent calendar use. User changes emit `koma-edition-week-change` with `value`, `dates` and `source`; form reset and programmatic writes don't emit it.

Native number fields and stepping buttons support keyboard and touch. The period is identified by text, not color. Reduced-motion settings suppress the date-slip impression.

## Original artwork and verification

`weekly-imposition.webp` depicts an original fictional print-shop imposition table with folded slips crossing a vermilion boundary. It is included at 1600 × 640. Normal verification tests the actual ISO week dates and artwork; `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate. Planned npm name `@brajesh31-dev/koma-edition-week` is not staged or published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-edition-week` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./edition-week.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./edition-week.js"></script>
```

The authored host is `koma-edition-week`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-edition-week")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `isoWeeksInYear(year)` | Exported function. See operation notes and the implementation for return values and effects. |
| `isoWeekRange(year,number)` | Exported function. See operation notes and the implementation for return values and effects. |
| `firstYear` | Exported constant from the existing module. |
| `lastYear` | Exported constant from the existing module. |
| `KomaEditionWeek` | Exported native custom-element class. |
| `value`, `dates` | Getter(s) exposed by the class source. |
| `value` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-edition-week-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-edition-week");
control.addEventListener("koma-edition-week-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-edition-week` | `<koma-edition-week>` | name="editionWeek" |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the ISO week-year and week pair as the authoritative identifier; near January and December, an ISO week-year can differ from the civil year of dates it contains. The helper isoWeeksInYear determines whether week 53 exists, and isoWeekRange produces seven Monday–Sunday dates via UTC arithmetic. Invalid numeric drafts preserve the prior valid public state while native validity blocks normal submission. Do not invent week 53 for a year that has only 52.

A consumer can represent editions by the canonical week string and retrieve the fresh dates getter for the 7-day range; changes from the user carry value, dates and source. Scripted invalid setter values throw, so guard/handle errors in the caller rather than expecting silent coercion. Test a 53-week year, adjacent year boundaries, unsupported year and reset. The printed date slips are derived from actual calculated dates, not their position in the artwork.

## Original artwork and visual state

Original source-demo artwork: [weekly-imposition.webp](weekly-imposition.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await dates(),boundary)
assert.deepEqual(await data(),['2020-W53'])
assert.equal(await number.getAttribute('max'),'53')
assert.equal(await year.inputValue(),'2021')
assert.equal(await number.inputValue(),'1')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
