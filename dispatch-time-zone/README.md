# Dispatch Time Zone

**Independent Koma Press UI control 76/180** · Actual existing source, not a static component set.

[dispatch-time-zone.js](dispatch-time-zone.js) · [dispatch-time-zone.css](dispatch-time-zone.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Convert a local date and time from its actual IANA time zone into another one. Day rollover, non-hour offsets and daylight-saving changes are calculated using the browser's bundled IANA data; no network is involved. The panel is not a timetable or booking system.

- Dates from 2000 through 2099 are accepted. Both zones are selected with native controls.
- If clocks jump over a proposed local time, the panel never invents an answer. If clocks repeat it, choose the earlier or later occurrence, labeled with its origin UTC offset.
- The destination date, local clock and UTC offset are explicit; the native time element stores the exact instant as an ISO UTC timestamp.
- `convertLocalTime({date,clock,origin,destination})` returns all valid candidate instants, oldest first. The supported zone set is intentionally limited to the seven zones in the demo.
- `mountDispatchTimeZone(panel)` mounts the HTML shown in the demo; marked `data-time-zone-panel` nodes mount automatically. Use an HTTP origin to serve the separate ES module.

## Original artwork and verification

`midnight-dispatch.webp` (1080 × 450) depicts two fictional station clocks divided by a vermilion note and railway window. It serves as the visual metaphor; actual conversion is rendered by the functional time-zone interface. Run `node verify.cjs --pack` for full browser and offline package verification, not `--source-only`. Planned package `@brajesh31-dev/koma-dispatch-time-zone` is not staged or published.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-dispatch-time-zone` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./dispatch-time-zone.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./dispatch-time-zone.js"></script>
```

The source operates on the authored marker `[data-time-zone-panel]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `convertLocalTime({date,clock,origin,destination})` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountDispatchTimeZone(panel)` | Exported function. See operation notes and the implementation for return values and effects. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountDispatchTimeZone` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-time-zone-panel]` | `<section>` | aria-label="Time zone conversion" |
| `[data-occurrence]` | `<span>` | Authored structural, visual or status marker. |
| `[data-message]` | `<p>` | Authored structural, visual or status marker. |
| `[data-result]` | `<div>` | Authored structural, visual or status marker. |
| `[data-time]` | `<time>` | Authored structural, visual or status marker. |
| `[data-offset]` | `<span>` | Authored structural, visual or status marker. |
| `[data-day]` | `<span>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `name="date"` | date, min=2000-01-01, max=2099-12-31, required |
| `name="clock"` | time, step=60, required |
| `name="origin"` | select |
| `name="destination"` | select |
| `name="occurrence"` | radio |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this as a civil date/time conversion preview, not a scheduling action. The source zone and target zone represent different wall-clock interpretations of the same candidate instant. During a daylight-saving gap the entered wall time may have no valid candidate; during a repeated hour two candidates can be valid, and the explicit earlier/later selection determines which exact instant appears. The destination date may differ from origin because of midnight rollover. Preserve the ISO timestamp and explicit UTC offset when consuming the selected result rather than reconstructing from a display string.

Test ordinary conversions, a non-hour offset, a day rollover and ambiguous/nonexistent local times within the supported zone set and date bounds. Keep the native selectors, ambiguity controls, status and semantic time element. Browser IANA data determines the results; this control does not fetch a live timetable or guarantee every zone is available. If no result is displayed during a gap, do not silently advance the supplied local time.

## Original artwork and visual state

Original source-demo artwork: [midnight-dispatch.webp](midnight-dispatch.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await answers.isVisible(),true)
assert.equal(await answers.locator('time').textContent(),text)
assert.equal(await answers.locator('time').getAttribute('datetime'),iso)
assert.equal(await answers.locator('[data-day]').textContent(),rollover)
assert.equal(await answers.locator('[data-offset]').textContent(),offset)
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
