# Ink Compare

**Koma Press UI · component 08 · `<koma-ink-compare>`**

Ink Compare is a genuine image inspection range: two registered plates show the same original scene, with a movable clipping edge exposing one while concealing the other. It is useful for before/after art, retouching or contrast inspection where framing remains identical.

[Standalone demonstration](index.html) · [Runtime module](ink-compare.js) · [Component stylesheet](ink-compare.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The host expects a native input[type=range], optional output b, and optional data-compare-reset button. Keep both registered image layers, matching dimensions and the supplied CSS layering. A filled numeric range alone will not reproduce the visual plate comparison.

```html
<link rel="stylesheet" href="./ink-compare.css">
<script type="module" src="./ink-compare.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-compare>
    <figure>
      <div class="ink-viewport" data-compare-stage>
        <img class="ink-art" src="./rooftop-line.webp" width="1536" height="1024" alt="A crouching courier and a pigeon overlook a hillside city from a tiled rooftop.">
        <img class="ink-art ink-tone" src="./rooftop-tone.webp" width="1536" height="1024" alt="" aria-hidden="true">
        <span class="ink-tag ink-tag-tone" aria-hidden="true"><span>02</span> TONE</span>
        <span class="ink-tag ink-tag-line" aria-hidden="true">LINE <span>01</span></span>
        <span class="ink-rule" aria-hidden="true"></span>
        <span class="ink-thumb" aria-hidden="true">‹<span></span>›</span>
        <label class="ink-sr" for="ink-reveal">Screentone reveal</label>
        <input id="ink-reveal" type="range" min="0" max="100" step="1" value="54" aria-describedby="ink-compare-hint">
      </div>
      <figcaption>
        <div><strong>Rooftop Call</strong><span class="ink-credit">FRAME 08 / SAME DRAWING, TWO PASSES</span></div>
        <output for="ink-reveal" aria-hidden="true"><b>54%</b> tone</output>
      </figcaption>
    </figure>
    <div class="ink-docket">
      <p id="ink-compare-hint">Drag or tap the picture. With the slider focused, use arrow keys to compare and Home or End for either plate.</p>
      <button type="button" data-compare-reset>Split 50 / 50</button>
    </div>
  </koma-ink-compare>
```

Set matching image geometry and meaningful shared scene alternative text. Read or assign .value after the range is connected. The current default reset action always selects 50, not any arbitrary authored initial value.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.value` | Reads current range value (initial fallback 50); finite-number setter clamps 0–100, redraws silently, ignores invalid/noninitialized writes. |
| `koma-compare` | Bubbling detail `{tone,line}` where line = 100 - tone; emitted on native range change and midpoint reset if it changes value. |
| `--ink-split` | CSS visual percentage derived from range; style output, not an independent public data setter. |

Consumer example (after the element connects and the module has registered its definition):

```js
const compare = document.querySelector('koma-ink-compare');
compare.value = 72;
compare.addEventListener('koma-compare', ({detail}) => console.log(detail.tone, detail.line));
```

## State and visual choreography

The range input is the authoritative percentage. Each native input event redraws the clip and updates aria-valuetext and output, while change emits the current complementary percentages. Setting .value updates exactly the same presentation without dispatching a user event.

The two registered images stay in the same viewport throughout. CSS uses --ink-split to expose the screentone percentage immediately in both directions. Midpoint reset is suppressed when value already equals 50; no timer, image replacement or automatic animation decides the percentage.

## Keyboard, accessibility and interaction

- Native range supports pointer, touch, arrows and Home/End.

- The aria-valuetext explicitly describes both screentone and line-art percentages.

- The images must have matching framing and shared alternative description, with unnecessary duplicate descriptions avoided.

- Actual clipped geometry is not dependent on animation or color alone.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Verify 0, 50 and 100 percentages, intermediate range changes, complementary payloads, silent programmatic clamp and no image replacement.
- Read the existing browser test for asset decode, keyboard/pointer behavior and responsive checks.

### Common integration failures

- If the plates slide instead of align, use identical registration/aspect ratio and retain the layered CSS.
- If assigning a string does nothing, .value requires a finite number.
- A midpoint button does not restore an arbitrary source default: the code sets 50.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`rooftop-line.webp`](rooftop-line.webp), [`rooftop-tone.webp`](rooftop-tone.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-compare`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-compare --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
