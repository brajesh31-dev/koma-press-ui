# Press Playback Rate

**Independent Koma Press UI control 107/180** · Actual existing source, not a static component set.

[press-playback-rate.js](press-playback-rate.js) · [press-playback-rate.css](press-playback-rate.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Change native media playbackRate among six supported ratios (0.5–2×). The local twelve-second original recording changes speed without resetting position. Active listening time measures performance.now while actual audio is playing. Gears follow selected speed and actual playback state; reduced motion disables rotation. `makeRateRecording()` returns PCM16 WAV bytes; `mountPlaybackRate(root)` exposes state/destroy and emits `koma-playback-rate`. No autoplay or uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-playback-rate` (not staged or published). Verify using `node verify.cjs` with Playwright/Chromium and local `npm pack ./press-playback-rate`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-playback-rate` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-playback-rate.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-playback-rate.js"></script>
```

The source operates on the authored marker `[data-playback-rate]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `makeRateRecording()` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountPlaybackRate(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `rates` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-playback-rate`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountPlaybackRate` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-playback-rate]` | `<section>` | aria-label="Press playback rate" |
| `[data-rate]` | `<select>` | id="rate-select", disabled |
| `[data-position]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-elapsed]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-ratio]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-play]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button", disabled |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="rate-select"` | select, disabled |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The gear scene is a discrete rate selector, not a continuous percentage input. The authored allowed rates are 0.5, 0.75, 1, 1.25, 1.5 and 2. The existing state distinguishes listening time from position, and a rate change is intended to preserve the current position while changing the rate.

For an integrating host, store the accepted numeric rate instead of reading the decorative gear rotation or converting a text label to a percentage. Separate transport state from selection state; a selected rate is not an indication that playback is active. This guide is for source-level integration and does not supply or execute audio.

Inspect supported rates, invalid selections, keyboard navigation, reset and reduced-motion visual behavior without initiating playback. Timing and media behavior remain subject to runtime verification by the project maintainer; no audio playback or generation was performed for this documentation.

## Original artwork and visual state

Original source-demo artwork: [press-playback-rate.webp](press-playback-rate.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
