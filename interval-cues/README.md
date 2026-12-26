# Interval Cues

**Independent Koma Press UI control 104/180** · Actual existing source, not a static component set.

[interval-cues.js](interval-cues.js) · [interval-cues.css](interval-cues.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Configure 1–3600 whole seconds of work/rest and 1–12 rounds. Each work phase except the final is followed by rest; final work ends the sequence. The deadline clock catches up over missed frames and preserves remaining time during pause. Skip moves to the next phase boundary, preserving paused/running state. Reset restores first work phase. `validIntervals(work,rest,rounds)` checks bounds; `createIntervals(now)` exposes state/configure/start/pause/skip/reset. `mountIntervalCues(root)` exposes state/destroy and emits `koma-interval-cues` for real phase/end and controls. No automatic audio or external calls.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-interval-cues` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and `npm pack ./interval-cues`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-interval-cues` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./interval-cues.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./interval-cues.js"></script>
```

The source operates on the authored marker `[data-interval-cues]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validIntervals(work,rest,rounds)` | Exported function. See operation notes and the implementation for return values and effects. |
| `createIntervals(now=()=>performance.now())` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountIntervalCues(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-interval-cues`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-interval-cues]");
control.addEventListener("koma-interval-cues", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountIntervalCues` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-interval-cues]` | `<section>` | aria-label="Interval cues" |
| `[data-work]` | `<input>` | type="number", id="work-sec", min="1", max="3600", step="1" |
| `[data-rest]` | `<input>` | type="number", id="rest-sec", min="1", max="3600", step="1" |
| `[data-rounds]` | `<input>` | type="number", id="cue-rounds", min="1", max="12", step="1" |
| `[data-remaining]` | `<output>` | role="timer", aria-live="off" |
| `[data-phase]` | `<p>` | Authored structural, visual or status marker. |
| `[data-progress]` | `<progress>` | aria-label="Remaining phase time", max="25" |
| `[data-toggle]` | `<button>` | type="button" |
| `[data-skip]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |
| `[data-station]` | `<div>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="work-sec"` | number, min=1, max=3600, step=1 |
| `id="rest-sec"` | number, min=1, max=3600, step=1 |
| `id="cue-rounds"` | number, min=1, max=12, step=1 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

A configured sequence comprises whole work/rest seconds and round count. Every work phase except the last is followed by rest; completing the final work ends the sequence. The current phase, round and remaining state come from the deadline model, including catch-up over delayed observations. Skip is a genuine move to the next phase boundary and preserves the running/paused state rather than restarting the full schedule. Reset returns to initial work phase.

Test an injected clock crossing multiple missed deadlines, pause/resume, skip during paused and running states, the final work boundary without trailing rest and validation limits. Inspect actual phase/remaining state rather than animation frame count; the visual progress is derived from the same clock. The component uses no automatic audio or external requests. It is a local interval model, not an account scheduler or proof that a real printing job completed.

## Original artwork and visual state

Original source-demo artwork: [interval-cues.webp](interval-cues.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(c.state().phase,'rest')
assert.equal(c.state().remaining,900)
assert.equal(c.state().round,2)
assert.equal(c.state().mode,'paused')
assert.equal(c.state().mode,'complete')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
