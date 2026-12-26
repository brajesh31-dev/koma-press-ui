# Panel Zoom

**Koma Press UI · component 35 · `main`**

Panel Zoom is an actual local artwork viewer with bounded magnification and pan. Image fit and translated edges are constrained against viewport geometry. It inspects existing artwork rather than modifying pixels or implementing image processing.

[Standalone demonstration](index.html) · [Runtime module](panel-zoom.js) · [Component stylesheet](panel-zoom.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. This deferred script targets the standalone .stage image, #zoom native range, output, #out/#in/#reset buttons. It is not a custom element/multi-instance mount. Copy complete main structure; repeated document IDs conflict.

```html
<link rel="stylesheet" href="./panel-zoom.css">
<script defer src="./panel-zoom.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>ARTWORK PROOFS</span></header>
<div class="intro"><h1>Panel Zoom</h1><p>Inspect the ink in <em>The Headland Light</em>.</p></div>
<figure>
  <div class="stage" tabindex="0" role="region" aria-label="Artwork viewport" aria-describedby="pan-help">
    <img src="./headland.webp" alt="An inked lighthouse on a rugged sea stack under a vermilion sun" draggable="false">
  </div>
  <figcaption><strong>The Headland Light</strong><span>BLACK + VERMILION</span></figcaption>
</figure>
<div class="controls" role="group" aria-label="Artwork zoom">
  <button type="button" id="out" aria-label="Zoom out">−</button>
  <label for="zoom">Zoom</label><input id="zoom" type="range" min="100" max="300" step="25" value="100" aria-valuetext="100 percent">
  <button type="button" id="in" aria-label="Zoom in">+</button>
  <output for="zoom">100%</output>
  <button type="button" id="reset">Reset</button>
</div>
<p class="help" id="pan-help">Zoom in, then drag the artwork or focus it and use the arrow keys to pan.</p>
</main>
```

Authored range selects 100–300% in 25% steps. Rendered image derives from natural dimensions and viewport fit before scaling. Geometry recomputes on image load and ResizeObserver.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Native #zoom range | Actual magnification; existing pan coordinates scale proportionally. |
| Pointer pan | Primary pointer with data-pannable=true; captures pointer, updates translated image, clears drag on lost capture. |
| Zoom/reset controls | Native stepDown/stepUp, disabled at bounds; reset sets minimum and centered pan. |
| Custom events/API | No exported mount/class/event; inspect native range and original image state. |

Consumer example (after the delivered script has initialized the component):

```js
const zoom=document.querySelector('#zoom');
zoom.addEventListener('input',()=>console.log(zoom.valueAsNumber));
```

## State and visual choreography

Render computes min(viewportWidth/naturalWidth, viewportHeight/naturalHeight), writes fitted sizes then translates/scales. Each pan limit is half scaled overflow, clamping to zero when an axis has no overflow.

Changing zoom rescales previous translation and reclamps. Pointer drag follows actual deltas when pannable; lost capture clears pending state. Keyboard arrows use 24px offsets bounded by the same geometry. Reset centers at initial minimum.

## Keyboard, accessibility and interaction

- Native zoom range and steps support keyboard/touch; output/aria-valuetext reflect magnification.

- Labelled focusable viewport handles arrows only when pannable.

- Retain meaningful artwork alt text and pan guidance.

- Actual state does not require animation.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source includes optional --browser real zoom bounds, pan clamp, reset, keyboard; documentation does not invoke package/browser tests.

### Common integration failures

- If no pan at 100%, fitted image may have no overflow.
- Wait for natural dimensions and inspect viewport layout if geometry unexpected.
- Multiple copies need instance-scoped adaptation rather than duplicate document selectors.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`headland.webp`](headland.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-panel-zoom`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./panel-zoom --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
