# Manga Back-to-Top

**Koma Press UI · component 46 · `[data-scroll-frame]`**

Manga Back-to-Top is a return sign tied to an actual nested scroll region. It restores the reading pane to its own top, not the outer document. The sign visibility follows real scroll position and keyboard focus, rather than an arbitrary scroll animation.

[Standalone demonstration](index.html) · [Runtime module](manga-back-to-top.js) · [Component stylesheet](manga-back-to-top.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred script scans existing data-scroll-frame containers. Each needs a labelled, focusable data-reading-pane and native data-back button, with aria-controls referencing actual pane ID. Complete markup must precede script scan.

```html
<link rel="stylesheet" href="./manga-back-to-top.css">
<script defer src="./manga-back-to-top.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<div class="frame" data-scroll-frame>
  <div class="pane" id="rooftop-story" data-reading-pane role="region" aria-label="Up the rooftops reading pane" tabindex="0">
    <figure><img width="1280" height="853" src="rooftops.webp" alt="A bicycle courier climbs stairs between rooftops"><figcaption>The hill route · courier dispatch</figcaption></figure>
    <section><p class="kicker">Lower quarter</p><h2>A letter before dawn</h2><p>The baker slipped the envelope beneath the courier’s bell. By the time the first shutters opened, the cobblestones were already warm.</p></section>
<section><p class="kicker">Market steps</p><h2>Above the awnings</h2><p>At the switchback, the courier dismounted and carried the bicycle uphill. A thin trail of flour marked the baker’s route in the opposite direction.</p></section>
<section><p class="kicker">East roof</p><h2>The brass weather vane</h2><p>The recipient waited beside the vane, watching a single sail cross the harbor mouth. The courier handed over the envelope without breaking its bright red seal.</p></section>
<section><p class="kicker">Return route</p><h2>Downhill in daylight</h2><p>There was time to pedal slowly on the way back. The shopkeepers were sweeping their stoops, and a bell rang from somewhere below the stairs.</p></section>
  </div>
  <button class="jump" data-back type="button" aria-controls="rooftop-story" hidden><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M3 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg> Back to top</button>
</div>
```

Provide optional data-threshold in pixels; finite numeric value clamps to zero minimum, otherwise default 160. The visibility condition is scrollTop strictly greater than threshold. Preserve actual pane overflow and the outer-page layout.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| data-threshold | Per-frame px threshold read during scan, default 160; nonnegative finite number. |
| data-reading-pane | Actual nested region with scrollTop and native scrollTo target. |
| data-back | Native button, hidden below threshold unless focused. |
| Public APIs/events | No custom element/method/event; observe real pane scroll and button hidden state. |

Consumer example (after the delivered script has initialized the component):

```js
const frame=document.querySelector('[data-scroll-frame]');
const pane=frame.querySelector('[data-reading-pane]');
pane.addEventListener('scroll',()=>console.log(pane.scrollTop),{passive:true});
```

## State and visual choreography

Scroll listener updates visibility: above threshold reveals sign; below hides only when it is not the active element. Blur schedules a refresh so a keyboard user is not left on a vanished focused control. Actual reaching zero ends tracked return state.

Activating focuses the nested pane using preventScroll, then requests top:0 with smooth or instant behavior according to reduced motion. Wheel/touch/keydown cancels tracking of a programmatic return; changing preference to reduced motion during a tracked return immediately moves to top.

## Keyboard, accessibility and interaction

- Use native button and labelled focusable nested pane; ensure actual aria-controls linkage.

- Focus moves back into reading context while outer page remains stable.

- A focused sign stays visible below threshold until blur.

- Reduced motion uses instant scroll and suppresses entry animation.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers nested scroll reveal, threshold, focus hold, actual return, outer-page position, reduced motion and responsive behavior.

### Common integration failures

- If sign never appears, inspect pane.scrollTop and actual nested overflow, not outer window.scrollY.
- At exactly threshold it remains hidden unless focused; condition is strictly greater.
- Dynamically added roots require source adaptation because current script scans existing frame elements once.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`rooftops.webp`](rooftops.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-manga-back-to-top`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./manga-back-to-top --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
