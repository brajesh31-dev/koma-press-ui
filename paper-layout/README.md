# Paper Layout

**Koma Press UI · component 28 · `<koma-paper-layout>`**

Paper Layout is a native paper-size and orientation selector. The original sheet changes its scaled geometry to represent exact listed millimetre dimensions. It is useful as an editorial preview, not a calibrated physical display or print execution tool.

[Standalone demonstration](index.html) · [Runtime module](paper-layout.js) · [Component stylesheet](paper-layout.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply data-paper size select, native radio inputs named orientation, data-sheet visual sheet and data-dimension output within the custom host. Use enclosing form if native reset is desired.

```html
<link rel="stylesheet" href="./paper-layout.css">
<script type="module" src="./paper-layout.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-paper-layout><div class="layout"><div class="controls"><label>Paper size<select name="paper" data-paper><option value="a4" selected>A4 · 210 × 297 mm</option><option value="a5">A5 · 148 × 210 mm</option><option value="letter">Letter · 215.9 × 279.4 mm</option></select></label><fieldset><legend>Orientation</legend><label><input type="radio" name="orientation" value="portrait" checked> Portrait</label><label><input type="radio" name="orientation" value="landscape"> Landscape</label></fieldset><output data-dimension aria-live="polite">210 × 297 mm</output><p class="caption">The sheet is scaled to fit the proof stage. It is a layout preview, not a calibrated ruler.</p><button type="reset">Reset sheet</button></div><div class="stage"><div class="sheet" data-sheet><div class="sheet-top">KOMA PRESS <span>032</span></div><img src="lettering-desk.webp" alt="Original manga illustration of a letterer working at a manuscript desk"><strong>Lettering<br>proof.</strong><p>Plate 032 / Sample only</p></div></div></div></koma-paper-layout>
```

Current supported size keys are a4, a5 and letter. Keep orientation values portrait and landscape; other values do not receive the landscape swap. The visual preview uses intrinsic ratio and scale, not real-world monitor DPI.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.dimensions` | Reads {paper,orientation,width,height}; A4 210×297, A5 148×210, Letter 215.9×279.4 millimetres; landscape swaps width/height. |
| `.refresh(emit)` | Redraws CSS --w/--h, landscape marker and output; emits only if requested and changed. |
| `koma-paper-layout` | Bubbling detail same dimensions object for actual changed refresh during native changes/reset. |
| Native form reset | Deferred refresh(true) after controls restore defaults; a changed reset can emit. |

Consumer example (after the delivered script has initialized the component):

```js
const layout = document.querySelector('koma-paper-layout');
layout.addEventListener('koma-paper-layout', ({detail}) => console.log(detail.width, detail.height));
console.log(layout.dimensions);
```

## State and visual choreography

On connection, the component reads current native control values, derives width/height from its fixed size table, and renders without an event. On native change, the dimension object determines CSS geometry and text. Unknown paper keys use A4 dimension fallback but the raw selected key remains part of the object; retain authored keys.

Each rendered dimension object is serialized for change detection. A genuine native reset refreshes after browser default values are restored and can emit if dimensions changed; repeated identical states are suppressed. The sheet’s aspect ratio visually represents the size, with reduced motion removing transitions.

## Keyboard, accessibility and interaction

- Native select and radio controls supply accessible keyboard/touch behavior.

- The exact dimension text in millimetres remains meaningful independent of sheet illustration.

- Orientation changes are actual native form selection.

- Reduced motion removes aspect-ratio/geometry travel, not the exact measurements.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Inspect retained test for exact A-series/Letter dimensions, landscape swap, actual CSS geometry, native reset and changed events.

### Common integration failures

- If dimensions are wrong, check the actual size and orientation values against the supported keys.
- If reset emits a change event, that is current behavior when dimensions changed; do not assume reset silent.
- Do not measure the rendered pixels as physical millimetres; this is a scaled preview.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`lettering-desk.webp`](lettering-desk.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-paper-layout`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./paper-layout --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
