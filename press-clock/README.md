# Press Clock

**Independent Koma Press UI control 74/180** · Actual existing source, not a static component set.

[press-clock.js](press-clock.js) · [press-clock.css](press-clock.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

An exact local wall-clock input for scheduling a printing task or pickup. Change hours or minutes on the dial by moving clockwise or anticlockwise. AM/PM, native time entry, the visible hands and the submitted HH:MM value stay synchronized. A cancelled pointer gesture returns to the previous time. It never sends or schedules anything.

## Integration

Import `press-clock.js` and load `press-clock.css`. Use `<koma-press-clock name="pressTime" value="09:30"></koma-press-clock>` inside a form. Native input supplies a single `HH:MM` FormData entry. The clock also provides separately named buttons and the native keyboard time control. Setting `.value` validates canonical 24-hour time. Reset restores the initial time; user commits emit `koma-clock-change` with `{value, source}` only for a changed value.

## Artwork gate

The included original `clockmaker.webp` (1080 × 720) depicts a fictional clockmaker’s printing workshop with a blank clock housing. The actual dial is a functional CSS control, not baked into the art. Run `node verify.cjs` with Playwright and Chromium to verify the actual dial and artwork.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-clock` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-clock.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-clock.js"></script>
```

The authored host is `koma-press-clock`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-clock")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaPressClock` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |
| `value` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-clock-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-press-clock");
control.addEventListener("koma-clock-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-press-clock` | `<koma-press-clock>` | name="pressTime" |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat the canonical HH:MM string as a local clock preference without date, timezone or booking semantics. The dial's hour/minute modes, AM/PM controls and native time input share one actual selected time. A cancelled gesture restores the previous value instead of sending a partially chosen time. Use a named host in a form and read the exact native time field. Setting the value validates 24-hour formatting and throws for invalid data rather than normalizing an impossible clock time.

Exercise midnight/noon transitions, both dial modes, native keyboard editing, pointer cancellation and reset. Ensure the event source distinguishes user operations where provided, and programmatic writes update the surrounding application explicitly. A label such as pickup time is only local form context; dates, timezone conversion and authorization for scheduling belong to your application. If AM/PM seems wrong, inspect the canonical 24-hour value before reading decorative hand position.

## Original artwork and visual state

Original source-demo artwork: [clockmaker.webp](clockmaker.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await clock.evaluate(e=>e.value),s)
assert.equal(await page.locator('form').evaluate(e=>new FormData(e).get('pressTime')),s)
assert.equal(await clock.locator('.clock-exact').textContent(),s+' local time')
assert.deepEqual(await clock.evaluate(e=>e.events),[{value:'23:59',source:'field'},{value:'11:59',source:'period'},{value:'03:59',source:'dial'},{value:'01:59',source:'dial'},{value:'01:15',source:'dial'}])
assert.equal(await page.locator('#review').textContent(),'01:15')
```

Mode flags found in verifier source: `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
