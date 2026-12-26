# Press Split

**Koma Press UI · component 36 · `main`**

Press Split is a directly manipulable proofing layout separator. The actual notes pane width changes as percentage of available pane space and the proof pane takes remaining space. Aria/readout describe same state.

[Standalone demonstration](index.html) · [Runtime module](press-split.js) · [Component stylesheet](press-split.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred standalone script targets .desk, .divider, output and #reset globally. Keep focusable separator role, aria-valuemin/max and notes/proof sibling structure.

```html
<link rel="stylesheet" href="./press-split.css">
<script defer src="./press-split.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>LAYOUT DESK</span></header>
<div class="intro"><h1>Press Split</h1><p>Make room for notes or the proof.</p></div>
<div class="desk">
  <aside id="proof-notes" aria-labelledby="notes-title">
    <h2 id="notes-title">Proof notes</h2>
    <dl><dt>Stock</dt><dd>Warm cream</dd><dt>Pass 1</dt><dd>Carbon black</dd><dt>Pass 2</dt><dd>Vermilion</dd></dl>
  </aside>
  <div class="divider" role="separator" tabindex="0" aria-orientation="vertical" aria-labelledby="notes-title" aria-describedby="split-help" aria-controls="proof-notes" aria-valuemin="25" aria-valuemax="65" aria-valuenow="36"></div>
  <figure>
    <img src="./night-courier.webp" alt="A bicycle courier passing brick shops and a red lantern">
    <figcaption>Night Courier</figcaption>
  </figure>
</div>
<div class="controls"><output aria-live="off" aria-label="Notes width">36%</output><button type="button" id="reset">Reset width</button></div>
<p class="help" id="split-help">Drag the divider or focus it and use ← / →. Home and End set the width limits.</p>
</main>
```

Default width hardcoded 36%, sample bounds 25–65 from separator attributes. CSS consumes --notes-width as 0–1 fraction. Ensure desk has positive available width after excluding separator.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Separator width | Integer rounded/clamped to aria-valuemin/max; default 36. |
| Pointer | Captures primary pointer and preserves offset inside divider; uses desk clientWidth minus divider width. |
| Keys/reset | Left/right step 2, Shift step 10, Home/End bounds, Enter or Reset width to 36. |
| Custom APIs/events | None; aria-valuenow/output/CSS reflect state. |

Consumer example (after the delivered script has initialized the component):

```js
const separator=document.querySelector('.divider');
console.log(separator.getAttribute('aria-valuenow'));
```

## State and visual choreography

Each width request clamps, rounds and writes CSS fraction, visible percent, aria-valuenow and aria-valuetext. Actual layout follows the same CSS variable.

Captured grip offset prevents jump when grabbing inside divider. Geometry uses available pane width rather than global viewport; lost pointer capture clears dragging. Keyboard input calls same width handler.

## Keyboard, accessibility and interaction

- Keep focusable separator with meaningful min/max/current values.

- Left/right by 2, Shift by 10, Home/End bounds, Enter resets.

- Reset width native action and output give exact percent.

- Actual pointer capture supports bounded direct movement.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source covers keyboard/pointer layout, clamps, reset and source/package checks. No browser run claimed here.

### Common integration failures

- If bounds unexpected, check numeric aria-valuemin/max.
- If divider jumps, preserve actual desk/divider geometry.
- No custom event; external synchronization requires host integration rather than a fabricated event.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`night-courier.webp`](night-courier.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-press-split`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./press-split --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
