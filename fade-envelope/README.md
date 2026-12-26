# Fade Envelope

**Independent Koma Press UI control 109/180** · Actual existing source, not a static component set.

[fade-envelope.js](fade-envelope.js) · [fade-envelope.css](fade-envelope.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Apply genuine linear fade-in/out sample gain to an original four-second mono PCM16 signal, 0–2 seconds at each end. RMS bars are computed from original and transformed samples. Audition either recording using native audio and download the processed WAV with unchanged duration/sample count. No autoplay or network audio. `generateSignal()`, `applyFade(source,inSamples,outSamples)`, `encodeWav(samples)` provide actual transformations; `mountFadeEnvelope(root)` exposes state/destroy and emits `koma-fade-envelope`. Replaced object URLs are revoked.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-fade-envelope` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./fade-envelope`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-fade-envelope` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./fade-envelope.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./fade-envelope.js"></script>
```

The source operates on the authored marker `[data-fade-envelope]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `generateSignal()` | Exported function. See operation notes and the implementation for return values and effects. |
| `applyFade(source,inSamples,outSamples)` | Exported function. See operation notes and the implementation for return values and effects. |
| `encodeWav(samples)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountFadeEnvelope(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `SAMPLE_RATE` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-fade-envelope`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountFadeEnvelope` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-fade-envelope]` | `<section>` | aria-label="Fade envelope" |
| `[data-graph]` | `<canvas>` | role="img", aria-label="Actual original and processed RMS amplitudes" |
| `[data-in-value]` | `<output>` | Authored structural, visual or status marker. |
| `[data-in]` | `<input>` | type="range", id="fade-in", min="0", max="2", step=".25" |
| `[data-out-value]` | `<output>` | Authored structural, visual or status marker. |
| `[data-out]` | `<input>` | type="range", id="fade-out", min="0", max="2", step=".25" |
| `[data-listen]` | `<button>` | type="button" |
| `[data-download]` | `<a>` | Authored structural, visual or status marker. |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="fade-in"` | range, min=0, max=2, step=.25 |
| `id="fade-out"` | range, min=0, max=2, step=.25 |
| `name="signal"` | radio |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The envelope editor operates on existing amplitude data without changing its total length. The input durations are independently bounded between zero and two seconds, and invalid duration combinations must not be treated as accepted. The scene reports measured before/after RMS rather than a purely decorative strength indicator.

A consumer should distinguish original and transformed state; do not assume selecting an envelope has started playback or created a new asset. A host may keep the validated durations as metadata separately from any media object. This documentation describes source contracts only; it supplies no waveforms, media or audio execution instructions.

Review empty and invalid numeric values, boundary durations, keyboard controls and state announcements, with motion disabled where needed. The existing implementation manages replacement object URLs; source review is not a runtime or memory-lifetime proof. No audio generation, playback or transformed export was performed.

## Original artwork and visual state

Original source-demo artwork: [fade-envelope.webp](fade-envelope.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
