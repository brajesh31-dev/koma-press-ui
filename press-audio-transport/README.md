# Press Audio Transport

**Independent Koma Press UI control 101/180** · Actual existing source, not a static component set.

[press-audio-transport.js](press-audio-transport.js) · [press-audio-transport.css](press-audio-transport.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

The original six-second mono PCM16 rhythm is generated locally. Native HTML audio decodes and plays after user activation; position, skip, seek, pause and replay manipulate real currentTime. Tape reels follow playback and reduced motion disables rotation. No autoplay, network, microphone or uploads. `createPressWave()` creates a local WAV ArrayBuffer; `mountAudioTransport(root)` exposes state/destroy and emits `koma-audio-transport` for explicit actions and natural end. Blob URL revoked on disposal.

Serve `index.html` with the independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-audio-transport` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./press-audio-transport`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-audio-transport` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-audio-transport.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-audio-transport.js"></script>
```

The source operates on the authored marker `[data-audio-transport]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `createPressWave()` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountAudioTransport(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-audio-transport`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountAudioTransport` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-audio-transport]` | `<section>` | aria-label="Press audio transport" |
| `[data-time]` | `<output>` | role="timer", aria-live="off" |
| `[data-position]` | `<input>` | type="range", id="audio-position", min="0", max="6", step=".05", disabled |
| `[data-play]` | `<button>` | disabled |
| `[data-reset]` | `<button>` | disabled |
| `[data-rewind]` | `<button>` | disabled |
| `[data-forward]` | `<button>` | disabled |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="audio-position"` | range, min=0, max=6, step=.05, disabled |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The existing user-provided source is a local media transport whose state is derived from a native audio element rather than a decorative clock. The displayed position, paused/ended state and tape-reel decoration reflect actual media state. The public mount API exposes state and lifecycle disposal; the original source owns its in-memory object URL and revokes it on disposal. There is no microphone input, upload or network stream in this component.

For documentation-only integration review, inspect the owning native media and controls from the source. Distinguish an explicit control event from natural media end and from decorative reel motion; do not assume clicking a button always starts media because browser activation restrictions can prevent that. Reduced motion affects the reel appearance, not media state. No audio content, playback, synthesis, sample generation or media export has been performed in this guide pass. Media behavior remains an independently authorized test scope.

## Original artwork and visual state

Original source-demo artwork: [press-audio-transport.webp](press-audio-transport.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
