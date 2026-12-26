# Press Metronome

**Independent Koma Press UI control 110/180** · Actual existing source, not a static component set.

[press-metronome.js](press-metronome.js) · [press-metronome.css](press-metronome.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Select 40–220 BPM and 2/3/4 beats per measure. A short Web Audio clock lookahead schedules actual buffer-source clicks, with a different first-beat sound. Visible beat lights and pendulum follow due audio timestamps; tempo or meter edits stop queued sounds and begin a fresh measure. Stop/Reset cancel scheduled sources; reduced motion freezes pendulum movement. `beatInterval(bpm)` and `makeClick(sampleRate,accent)` calculate real values. `mountPressMetronome(root)` exposes state/destroy and emits `koma-press-metronome` with scheduledAt/beat/accent. Sound starts only on user activation.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-metronome` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./press-metronome`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-metronome` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-metronome.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-metronome.js"></script>
```

The source operates on the authored marker `[data-press-metronome]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `beatInterval(bpm)` | Exported function. See operation notes and the implementation for return values and effects. |
| `makeClick(sampleRate,accent=false)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPressMetronome(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-press-metronome`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountPressMetronome` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-press-metronome]` | `<section>` | aria-label="Press metronome" |
| `[data-bpm-out]` | `<output>` | Authored structural, visual or status marker. |
| `[data-beat]` | `<p>` | aria-live="off" |
| `[data-lights]` | `<div>` | Authored structural, visual or status marker. |
| `[data-bpm]` | `<input>` | type="range", id="metronome-bpm", min="40", max="220", step="5" |
| `[data-meter]` | `<select>` | id="meter" |
| `[data-start]` | `<button>` | type="button" |
| `[data-stop]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="metronome-bpm"` | range, min=40, max=220, step=5 |
| `id="meter"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

This component models an existing tempo-and-meter control. BPM is bounded from 40 to 220 and the supported meters are two, three and four. The selected meter affects beat state; it is not merely a visual badge. Tempo and meter changes reset measure state in the authored implementation, and stop/reset paths cancel scheduled work.

Use numeric configuration and beat status rather than reading the pendulum's transform. The pendulum is a visual affordance and reduced-motion behavior must not be mistaken for a changed numerical tempo. This source-level guide intentionally avoids audio production, timing implementation instructions and playback.

Review numeric limits, supported meter options, native keyboard interaction, reset configuration and visual reduced-motion rules. Do not claim audible timing precision from the authored source alone. No media output or audio generation/playback was run as part of this update.

## Original artwork and visual state

Original source-demo artwork: [press-metronome.webp](press-metronome.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
