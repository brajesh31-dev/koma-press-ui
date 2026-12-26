# Ink Stereo Balance

**Independent Koma Press UI control 105/180** · Actual existing source, not a static component set.

[ink-stereo-balance.js](ink-stereo-balance.js) · [ink-stereo-balance.css](ink-stereo-balance.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Start a quiet Web Audio sine tone and vary true equal-power gain to the left and right channels. Endpoints isolate one channel and center applies equal gains. Explicit Start/Stop, no autoplay, no microphone or network. `panGains(pan)` computes the equal-power pair. `makeStereoTone(context,pan)` wires independent gains into a stereo merger and provides setPan/stop. `mountStereoBalance(root)` exposes state/destroy and emits `koma-stereo-balance`. Gain bars show actual configured values.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-ink-stereo-balance` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./ink-stereo-balance`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-ink-stereo-balance` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./ink-stereo-balance.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./ink-stereo-balance.js"></script>
```

The source operates on the authored marker `[data-stereo-balance]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `panGains(pan)` | Exported function. See operation notes and the implementation for return values and effects. |
| `makeStereoTone(context,pan=0)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountStereoBalance(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-stereo-balance`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountStereoBalance` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-stereo-balance]` | `<section>` | aria-label="Ink stereo balance" |
| `[data-left-bar]` | `<span>` | Authored structural, visual or status marker. |
| `[data-left]` | `<output>` | Authored structural, visual or status marker. |
| `[data-right-bar]` | `<span>` | Authored structural, visual or status marker. |
| `[data-right]` | `<output>` | Authored structural, visual or status marker. |
| `[data-pan-value]` | `<output>` | Authored structural, visual or status marker. |
| `[data-pan]` | `<input>` | type="range", id="pan", min="-1", max="1", step=".05" |
| `[data-play]` | `<button>` | type="button" |
| `[data-center]` | `<button>` | type="button" |
| `[data-stop]` | `<button>` | type="button", disabled |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="pan"` | range, min=-1, max=1, step=.05 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

This existing media-control source represents pan as a bounded numeric setting from -1 to 1. The exported gain-mapping helper and actual configured left/right gain displays distinguish the endpoints and center; the visual bars are derived from those values rather than being volume measurements inferred from decoration. The mount API exposes state and lifecycle disposal, and browser activation/availability can affect media state. This guide does not create or start any signal.

For a documentation-only consumer review, inspect the actual pan range, center and stop control contracts and the source-defined event detail. The pure numerical setting can be inspected independently from any media context. Do not infer audible output or device channel calibration from a configured gain value. Reduced motion affects visual registration, not the existing media control state. No audio generation, playback, export, audition or signal verification was performed in this pass; media checks remain deferred to separately authorized work.

## Original artwork and visual state

Original source-demo artwork: [ink-stereo-balance.webp](ink-stereo-balance.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
