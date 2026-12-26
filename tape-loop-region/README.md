# Tape Loop Region

**Independent Koma Press UI control 106/180** · Actual existing source, not a static component set.

[tape-loop-region.js](tape-loop-region.js) · [tape-loop-region.css](tape-loop-region.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Generate an original four-second local mono rhythm and play a real AudioBufferSourceNode loop with applied loopStart/loopEnd. Choose quarter-second boundaries with at least 0.25 seconds between. Invalid bounds preserve prior valid playback. Apply while playing restarts the newly bounded loop, Stop stops sound, Reset restores 1–3 seconds. `validLoop(start,end)` checks bounds; `createLoopBuffer(context)` generates PCM; `makeLoopSource(context,buffer,start,end)` starts actual repeating source. `mountTapeLoop(root)` exposes state/destroy and emits `koma-tape-loop`. No autoplay or uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-tape-loop-region` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./tape-loop-region`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-tape-loop-region` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./tape-loop-region.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./tape-loop-region.js"></script>
```

The source operates on the authored marker `[data-loop-region]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `validLoop(start,end)` | Exported function. See operation notes and the implementation for return values and effects. |
| `createLoopBuffer(context)` | Exported function. See operation notes and the implementation for return values and effects. |
| `makeLoopSource(context,buffer,start,end)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountTapeLoop(root)` | Exported function. See operation notes and the implementation for return values and effects. |

Named custom events actually dispatched in source:

- `koma-tape-loop`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

The exported `mountTapeLoop` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-loop-region]` | `<section>` | aria-label="Tape loop region" |
| `[data-band]` | `<span>` | Authored structural, visual or status marker. |
| `[data-loop-form]` | `<form>` | Authored structural, visual or status marker. |
| `[data-start]` | `<input>` | type="number", id="loop-start", min="0", max="4", step=".25", required |
| `[data-end]` | `<input>` | type="number", id="loop-end", min="0", max="4", step=".25", required |
| `[data-applied]` | `<output>` | Authored structural, visual or status marker. |
| `[data-length]` | `<p>` | Authored structural, visual or status marker. |
| `[data-play]` | `<button>` | type="button" |
| `[data-stop]` | `<button>` | type="button", disabled |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="loop-start"` | number, min=0, max=4, step=.25, required |
| `id="loop-end"` | number, min=0, max=4, step=.25, required |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use this as a bounded region editor for an existing tape workflow, not as a generic progress slider. The two edges represent seconds within the existing four-second region; the editor requires an ordered span of at least a quarter second and the applied region is distinct from the uncommitted numeric fields.

A valid edge change can be committed to the region; an invalid ordering must not replace the previous applied region. The visual tape and edge markers reflect the selected region rather than a decorative independent counter. The existing source includes playback-dependent region handling; this guide documents the state model only and does not generate, play, or reproduce audio.

In a consumer application persist only validated start/end pairs, and keep the draft fields separate from the committed region if a form offers Cancel. Verify fractional boundaries, minimum span, invalid ordering, stop/reset state, keyboard increment controls and a second instance independently. The source's audio-specific execution paths were not exercised here.

## Original artwork and visual state

Original source-demo artwork: [tape-loop-region.webp](tape-loop-region.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

This is an existing media-related control. No audio was generated, started, played, exported or auditioned during this documentation work. API names identify existing source interfaces only; no sample sequence or audio reproduction instructions are supplied. Media verification must remain separate and subject to explicit audio instructions.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
