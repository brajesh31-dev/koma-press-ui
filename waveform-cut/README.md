# Waveform Cut

**Independent Koma Press UI control 108/180** · Actual existing source, not a static component set.

[waveform-cut.js](waveform-cut.js) · [waveform-cut.css](waveform-cut.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Select first inclusive and last exclusive sample indices of a four-second locally synthesized 16 kHz mono PCM16 recording. Native range inputs step by 1000 samples; exported WAV contains exactly the selected indices. Invalid bounds disable preview and download. Canvas draws the real original waveform extrema. Preview uses actual media decoding; object URLs are revoked on edits/disposal. `originalWaveform()`, `cutSamples(source,first,last)` and `pcmToWav(samples,rate)` support exact local transformations. `mountWaveformCut(root)` exposes state/destroy and emits `koma-waveform-cut`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-waveform-cut` (not staged or published). Verify using `node verify.cjs` with Playwright/Chromium and local `npm pack ./waveform-cut`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-waveform-cut` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./waveform-cut.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./waveform-cut.js"></script>
```

The source operates on the authored marker `[data-waveform-cut]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `originalWaveform()` | Exported function. See operation notes and the implementation for return values and effects. |
| `cutSamples(source,first,last)` | Exported function. See operation notes and the implementation for return values and effects. |
| `pcmToWav(samples,rate=SAMPLE_RATE)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountWaveformCut(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `SAMPLE_RATE` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-waveform-cut`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountWaveformCut` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-waveform-cut]` | `<section>` | aria-label="Waveform cut" |
| `[data-wave]` | `<canvas>` | role="img", aria-label="Actual waveform of generated recording" |
| `[data-band]` | `<span>` | Authored structural, visual or status marker. |
| `[data-first]` | `<output>` | Authored structural, visual or status marker. |
| `[data-start]` | `<input>` | type="range", id="cut-start", min="0", max="64000", step="1000" |
| `[data-last]` | `<output>` | Authored structural, visual or status marker. |
| `[data-end]` | `<input>` | type="range", id="cut-end", min="0", max="64000", step="1000" |
| `[data-count]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-duration]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-bytes]` | `<dd>` | Authored structural, visual or status marker. |
| `[data-preview]` | `<button>` | type="button" |
| `[data-save]` | `<a>` | Authored structural, visual or status marker. |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="cut-start"` | range, min=0, max=64000, step=1000 |
| `id="cut-end"` | range, min=0, max=64000, step=1000 |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Treat this as a sample-region editor for existing local media. Start is inclusive and end exclusive: the selected sample count is end minus start. Its editable input increments and valid-boundary checks are independent of the painted waveform decoration. Invalid order must disable the actions that require a validated region rather than producing an apparently valid selection.

Read the selected range and reported duration as the source of truth; a host should not infer sample indices from CSS positioning. The existing pure helpers separate region extraction from container encoding. Their names are listed to help developers navigate source, not to reproduce any media. No audio output, generation or playback is included in this documentation.

Inspect zero-width, reversed and out-of-range boundaries, keyboard numeric entry, and how the UI reports disabled actions. Any actual media or output verification requires a separate authorized maintainer check; this guide is limited to source inspection.

## Original artwork and visual state

Original source-demo artwork: [waveform-cut.webp](waveform-cut.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
