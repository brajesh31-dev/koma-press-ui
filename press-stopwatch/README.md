# Press Stopwatch

**Independent Koma Press UI control 99/180** · Actual existing source, not a static component set.

[press-stopwatch.js](press-stopwatch.js) · [press-stopwatch.css](press-stopwatch.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Run a real elapsed-time stopwatch using performance.now(). Start/pause/resume preserves active elapsed time, independent of render frame pacing. Record up to 20 laps with segment and total time; reset clears state. Live timer is not announced on every frame. Reduced motion freezes the decorative clock hand without affecting timing.

`createStopwatch(now)` exposes state/start/pause/lap/reset and optional injectable clock for deterministic unit tests. `formatElapsed(ms)` returns minute:second.centisecond text. `mountPressStopwatch(root)` exposes state/destroy and emits `koma-press-stopwatch` on explicit actions.

Serve `index.html` with the separate stylesheet, module and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-stopwatch` (not staged or published). Local verification: `npm pack ./press-stopwatch`; `node verify.cjs` with Playwright/Chromium.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-stopwatch` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-stopwatch.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-stopwatch.js"></script>
```

The source operates on the authored marker `[data-press-stopwatch]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `formatElapsed(ms)` | Exported function. See operation notes and the implementation for return values and effects. |
| `createStopwatch(now=()=>performance.now())` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPressStopwatch(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-press-stopwatch`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-press-stopwatch]");
control.addEventListener("koma-press-stopwatch", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountPressStopwatch` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-press-stopwatch]` | `<section>` | aria-label="Press stopwatch" |
| `[data-time]` | `<output>` | role="timer", aria-live="off" |
| `[data-state]` | `<p>` | Authored structural, visual or status marker. |
| `[data-toggle]` | `<button>` | type="button" |
| `[data-lap]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |
| `[data-laps]` | `<tbody>` | Authored structural, visual or status marker. |
| `[data-empty]` | `<p>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The elapsed value derives from accumulated active monotonic time plus the current running interval. Rendering frequency does not determine timing accuracy. A pause freezes elapsed state and resume continues it; lap records contain cumulative total and the segment since the preceding recorded lap. Up to 20 laps are stored. The injectable clock supports deterministic checks of elapsed/lap arithmetic without simulating UI animation frames.

Test start at a fake clock origin, a lap after a known offset, pause, advance the fake time while paused, resume and another lap. Compare segments and totals exactly, and verify reset clears all records. Live UI readout is not announced every frame; decorative hands respect reduced motion. If a displayed centisecond is rounded/truncated, use the actual elapsed-time state for application logic. No real time logging service or external task action is implied; lifecycle disposal stops local scheduling.

## Original artwork and visual state

Original source-demo artwork: [press-stopwatch.webp](press-stopwatch.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(c.lap(),{number:1,segment:1234,total:1234})
assert.equal(c.state().elapsed,1234)
assert.deepEqual(c.lap(),{number:2,segment:500,total:1734})
assert.equal(formatElapsed(61230),'01:01.23')
assert.equal(c.state().elapsed,0)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
