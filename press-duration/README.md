# Press Duration

**Independent Koma Press UI control 75/180** · Actual existing source, not a static component set.

[press-duration.js](press-duration.js) · [press-duration.css](press-duration.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A reusable form control for entering a duration explicitly, not estimating print time from a job. Hours and minutes remain editable native number inputs; the control exposes one canonical integer count of minutes. It does not convert an invalid value into a different valid duration.

Serve `index.html` over HTTP. Import the module and stylesheet for reuse, and wrap native number inputs `[data-duration-hours]` and `[data-duration-minutes]` in `<koma-press-duration min="15" max="720">`. Give the canonical hidden input a name and `data-duration-value`. Do not name the separate number inputs if only canonical minutes belong in the payload. The optional `[data-duration-output]` displays the result or error. Native number constraints enforce whole nonnegative hours and minutes from 0 to 59; the component checks the configured inclusive total range. An invalid duration blocks native form submission and omits the hidden value, so a stale valid duration is never serialized.

`value` returns the selected total or `null`. `setMinutes(total)` rejects invalid values and changes valid values silently. User edits and native form reset emit `koma-duration` with `{minutes,previous}` only when the canonical value changes. Reset restores the two number fields’ original values. The demo makes no reservations, requests, or persistent writes.

The planned npm package name is `@brajesh31-dev/koma-press-duration`. The original fictional `shift-clock.webp` depicts a worker recording run duration on the press floor (1248 × 832). The normal verifier checks artwork and offline package installation. The browser harness accepts `--functional-only` to check behavior while skipping those gates.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-duration` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-duration.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-duration.js"></script>
```

The authored host is `koma-press-duration`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-duration")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaPressDuration` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-duration`: bubbling, composed. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-press-duration");
control.addEventListener("koma-duration", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-duration-hours]` | `<input>` | type="number", id="duration-hours", min="0", max="12", step="1", required |
| `[data-duration-minutes]` | `<input>` | type="number", id="duration-minutes", min="0", max="59", step="1", required |
| `[data-duration-value]` | `<input>` | type="hidden", name="pressMinutes", disabled |
| `[data-duration-output]` | `<p>` | role="status" |
| `koma-press-duration` | `<koma-press-duration>` | min="15", max="720" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="duration-hours"` | number, min=0, max=12, step=1, required |
| `id="duration-minutes"` | number, min=0, max=59, step=1, required |
| `name="pressMinutes"` | hidden, disabled |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this when the business input is an explicit quantity of minutes, not a computed estimate. The visible hour and minute fields are native editing surfaces; the optional named canonical hidden field is the only intended submitted duration. Whole nonnegative hours and minute component 0–59 must satisfy configured inclusive minimum/maximum total. Invalid edits retain honest invalid state, block ordinary submission and omit the hidden canonical field rather than serializing a stale prior value.

Use value or setMinutes with the exact supported contract; a programmatic valid update is silent. Test totals at min/max, minute 60, fractional and negative values, and reset. If a consuming form serializes multiple unintended fields, remove names from the hours/minutes editing inputs and retain the canonical name. Validate the returned minutes at the application boundary. This local control neither calculates printing workload nor reserves an actual time slot.

## Original artwork and visual state

Original source-demo artwork: [shift-clock.webp](shift-clock.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug)
assert.equal(manifest.license, 'MIT')
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF')
assert.equal(await current(),105)
assert.deepEqual(await entries(),[['pressMinutes','105']])
```

Mode flags found in verifier source: `--browser`, `--functional-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
