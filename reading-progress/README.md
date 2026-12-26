# Reading Progress

**Koma Press UI · component 14 · `<koma-reading-progress>`**

Reading Progress measures where a reader is in an actual scrollable region. The vermilion ink rail, percentage, native progress bar and jump controls are all derived from scrollTop and real overflow geometry; it does not measure comprehension or claim that content was read.

[Standalone demonstration](index.html) · [Runtime module](reading-progress.js) · [Component stylesheet](reading-progress.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply a labelled focusable data-reading-region, native progress[data-progress] with max 100, visible data-percent, decorative data-ink and two native jump buttons data-top/data-bottom. The child region must genuinely scroll and retain its content.

```html
<link rel="stylesheet" href="./reading-progress.css">
<script type="module" src="./reading-progress.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-reading-progress><div class="mast"><div><span class="eyebrow">SHORT STORY / FIVE PANELS</span><h1>One rainy <i>evening.</i></h1></div><span class="counter"><strong data-percent>0%</strong><span>PAGE POSITION</span></span></div><div class="rail"><progress aria-label="Reading position" data-progress max="100" value="0"></progress><div class="track" aria-hidden="true"><div data-ink></div></div></div><div class="book"><div class="chapter" tabindex="0" data-reading-region role="region" aria-label="Scroll the manga story"><img src="rain-story.webp" alt="Five manga panels: a station clock and red umbrella, a woman leaving a train, boots splashing through a puddle, a glowing bookshop canopy, and the woman reading by a window."><p class="endnote">THE END · ONE RAINY EVENING</p></div><div class="gutter" aria-hidden="true">01&nbsp;&nbsp; / &nbsp;&nbsp;終</div></div><div class="foot"><span data-caption>Scroll the story to move the ink across the rail.</span><div><button type="button" data-top>First panel</button><button type="button" data-bottom>End of page</button></div></div></koma-reading-progress>
```

Use position for readback. jump accepts finite numeric percentages and uses the real scrollable distance; because it can scroll smoothly, treat resulting scroll events as the authoritative final position instead of assuming it updates synchronously.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.position` | Read-only numeric current progress value; fallback 0 before setup. |
| `.refresh()` | Remeasures scrollHeight/clientHeight/scrollTop and updates all visual/availability states. |
| `.jump(value)` | Returns false for nonfinite input; clamps 0–100 and scrolls the region to that fraction; reduced motion uses instant scroll. |
| `koma-reading-position` | Bubbling detail `{position}` when rounded measured percentage changes after initial setup. |

Consumer example (after the element connects and the module has registered its definition):

```js
const progress = document.querySelector('koma-reading-progress');
progress.addEventListener('koma-reading-position', ({detail}) => console.log(detail.position));
progress.jump(50);
```

## State and visual choreography

The measurement divides scrollTop by max(0, scrollHeight - clientHeight), rounds and bounds the percentage. No overflow yields zero rather than division by zero. The progress bar value, percentage text and ink width update together; top is disabled at 0, bottom at no overflow or 100.

Native scroll events and a ResizeObserver (region and its children at setup) refresh the measurement. A programmatic jump requests scrolling of that same region, and resulting measured changes emit events. Removal aborts scroll/click listeners and disconnects the observer.

## Keyboard, accessibility and interaction

- The region should have a readable label and be keyboard focusable; PageDown and native scrolling are real input.

- Actual progress is conveyed by the native progress element and percentage text, not the colored rail alone.

- First panel and End of page buttons disable at genuine boundaries.

- Reduced motion uses instant scrolling and removes the transition from the ink rail.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks actual scroll measurement, end/top jumps and reversal, exact events, keyboard PageDown, midpoint geometry, no overflow of document, reduced motion and browser errors.

### Common integration failures

- If progress remains at zero, inspect actual region.scrollHeight and clientHeight: content may not overflow.
- If jump(50) appears delayed, smooth scrolling can emit intermediate positions; read the final measured value or wait for actual scroll completion.
- If changing content topology does not trigger updates, call refresh; the source observes children present during connection.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`rain-story.webp`](rain-story.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-reading-progress`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./reading-progress --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
