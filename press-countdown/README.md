# Press Countdown

**Independent Koma Press UI control 103/180** · Actual existing source, not a static component set.

[press-countdown.js](press-countdown.js) · [press-countdown.css](press-countdown.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose 1–3600 whole seconds and run a real deadline based on performance.now(). Remaining time is computed from the deadline, not decremented by animation frames. Pause freezes remaining time; Resume continues it, and terminal completion occurs exactly at zero (one end event). Reset restores the configured duration and unlocks the field. Reduced motion disables decorative hourglass movement. `durationSeconds(value)` validates duration; `createCountdown(now)` exposes state/configure/start/pause/reset. `mountPressCountdown(root)` exposes state/destroy and emits `koma-press-countdown`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-countdown` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and `npm pack ./press-countdown`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-countdown` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-countdown.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-countdown.js"></script>
```

The source operates on the authored marker `[data-press-countdown]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `durationSeconds(value)` | Exported function. See operation notes and the implementation for return values and effects. |
| `createCountdown(now=()=>performance.now())` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPressCountdown(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-press-countdown`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-press-countdown]");
control.addEventListener("koma-press-countdown", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountPressCountdown` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-press-countdown]` | `<section>` | aria-label="Press countdown" |
| `[data-seconds]` | `<input>` | type="number", id="count-seconds", min="1", max="3600", step="1", required |
| `[data-remaining]` | `<output>` | role="timer", aria-live="off" |
| `[data-state]` | `<p>` | Authored structural, visual or status marker. |
| `[data-progress]` | `<progress>` | aria-label="Remaining time", max="30" |
| `[data-toggle]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="count-seconds"` | number, min=1, max=3600, step=1, required |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The core countdown calculates remaining milliseconds from a monotonic deadline rather than decrementing one second per frame. A missed frame does not extend the interval. Pause freezes the remaining duration, resume starts a new deadline from that remaining value, and terminal completion occurs once at zero. Reset restores configured duration and unlocks the edit field. The pure validation helper accepts whole seconds 1–3600; invalid configuration is rejected rather than silently selecting another duration.

Use an injected fake clock to inspect start/stop/pause/expiry arithmetic and check that elapsed frame cadence is not authoritative. Verify the mounted API's state, actual progress geometry and one end event; reduced motion affects only the decoration. A browser's background scheduling may delay when rendered completion is observed. Do not use this timer as a safety-critical deadline or a server scheduling guarantee. The local control does not create an external appointment or notification.

## Original artwork and visual state

Original source-demo artwork: [press-countdown.webp](press-countdown.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(durationSeconds(0),null)
assert.equal(durationSeconds(1.5),null)
assert.equal(durationSeconds(3601),null)
assert.equal(c.state().remaining,1400)
assert.deepEqual(c.state(),{mode:'complete',duration:2000,remaining:0})
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
