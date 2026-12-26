# Frame Carousel

**Koma Press UI · component 29 · `[data-frame-carousel]`**

Frame Carousel is a bounded three-shot story sequence on a real scrolling viewport. Unlike an auto-play slideshow, the selected panel changes only through explicit navigation or a qualifying touch gesture. The sample images are original and preserve descriptive captions.

[Standalone demonstration](index.html) · [Runtime module](frame-carousel.js) · [Component stylesheet](frame-carousel.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. This is a deferred ES-module DOM enhancer, not a registered custom element. Keep a data-frame-carousel root, data-viewport with direct slide elements, exactly one data-page button per slide, data-prev/data-next and data-status. Add the markup before the script runs because the source scans existing roots once.

```html
<link rel="stylesheet" href="./frame-carousel.css">
<script type="module" src="./frame-carousel.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<section class="rail" data-frame-carousel role="region" aria-roledescription="carousel" aria-label="Last train across the flats">
  <div class="frames">
    <div class="viewport" data-viewport tabindex="0" aria-label="Story frames">
      <figure role="group" aria-roledescription="slide" aria-label="1 of 3"><img width="1080" height="720" src="causeway.webp" alt="A red train crosses the salt marsh under storm clouds" draggable="false"><figcaption>The causeway</figcaption></figure>
      <figure role="group" aria-roledescription="slide" aria-label="2 of 3" aria-hidden="true" inert><img width="1080" height="720" src="window.webp" alt="A passenger looks out the carriage window at the salt marsh" draggable="false"><figcaption>The carriage</figcaption></figure>
      <figure role="group" aria-roledescription="slide" aria-label="3 of 3" aria-hidden="true" inert><img width="1080" height="720" src="horizon.webp" alt="The train curves away toward a red sun across the marsh" draggable="false"><figcaption>Beyond the marsh</figcaption></figure>
    </div>
  </div>
  <div class="controls">
    <h2>Read the sequence</h2>
    <p class="status" data-status role="status">1 / 3 · The causeway</p>
    <div class="pages" role="group" aria-label="Choose a frame">
      <button type="button" data-page aria-current="true" aria-label="Frame 1">01</button>
      <button type="button" data-page aria-label="Frame 2">02</button>
      <button type="button" data-page aria-label="Frame 3">03</button>
    </div>
    <div class="steps" role="group" aria-label="Step through frames">
      <button type="button" data-prev aria-disabled="true" aria-label="Previous frame">← Prev</button>
      <button type="button" data-next aria-label="Next frame">Next →</button>
    </div>
  </div>
</section>
```

The current source accepts nonmouse primary pointer gestures only for direct frame drag. Mouse users have native step/page controls. Use stable authored slide order and captions; dynamic insertion after the scan is not automatically initialized.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| DOM root `[data-frame-carousel]` | Existing root enhanced once at module evaluation; requires all matching controls and slide/page counts. |
| Native step/page controls | Bounded first/last or direct index, no wrap or autoplay. |
| `koma-frame-change` | Bubbling detail {index,label}, zero-based index and figcaption text; emitted only for changed selection. |
| Public programmatic methods | No exported class, value property or select API; use existing real controls and observe actual event. |

Consumer example (after the delivered script has initialized the component):

```js
const rail = document.querySelector('[data-frame-carousel]');
rail.addEventListener('koma-frame-change', ({detail}) => console.log(detail.index,detail.label));
```

## State and visual choreography

Selecting a frame clamps index and scrolls viewport to index × current viewport width, smoothly unless reduced motion or a nonanimated resize update. Only selected slide is interactive; inactive slides are inert and aria-hidden. Page buttons and bounded previous/next availability reflect the same index.

Touch/pen primary pointer captures starting position. Horizontal movement begins once at least 9px and dominates vertical motion by the 1.25 ratio. A release commits one frame when horizontal displacement is ≥35px and dominant; otherwise it returns to the current frame. Pointer cancellation/lost capture restores current index. ResizeObserver and motion-preference change settle the rail at current width without changing selection.

## Keyboard, accessibility and interaction

- Native step/page buttons are keyboard-focusable; arrows and Home/End operate while a viewport/button is focused and no modifier is held.

- Inactive slide inert/aria-hidden and selected page aria-current reflect actual frame.

- Status announces index/count and caption without redundant updates.

- Short or mostly vertical gestures do not advance; reduced motion makes settling immediate.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained verification covers real frame scroll/index, bounded edges, touch swipe, keyboard, cancellation, aria states, artwork and reduced motion.

### Common integration failures

- If root is never initialized, check script runs after markup and slide/page count matches with all required controls present.
- If mouse drag does not advance, that is intentional; use native previous/next or page controls.
- If a swipe snaps back, check 35px threshold and horizontal dominance.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`causeway.webp`](causeway.webp), [`horizon.webp`](horizon.webp), [`window.webp`](window.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-frame-carousel`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./frame-carousel --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
