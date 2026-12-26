# Panel Cut

**Koma Press UI · component 01 · `<koma-panel-tabs>`**

Panel Cut is a genuine chapter tab switcher in which the expanding manga frames are the visible tab affordance. It is intended for an illustrated three-part editorial presentation, not an auto-advancing slideshow. The selected tab, associated panel, chapter value and numeric readout all describe the same state.

[Standalone demonstration](index.html) · [Runtime module](panel-cut.js) · [Component stylesheet](panel-cut.css) · [Development manifest](package.json) · [Collection gallery](../index.html)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The element enhances existing light-DOM tabs and panels rather than creating them. Keep each tab button’s `role="tab"`, `data-key` and `aria-controls` relationship; the controlled panel needs the matching unique ID and `role="tabpanel"`. The optional previous/next, readout and sound controls are the ones shown in the source.

```html
<link rel="stylesheet" href="./panel-cut.css">
<script type="module" src="./panel-cut.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-panel-tabs value="turn">
<div class="frame-row" role="tablist" aria-label="Story chapters">
<button type="button" role="tab" id="tab-arrival" aria-controls="arrival" data-key="arrival" aria-selected="false" tabindex="-1" class="frame"><img src="arrival.webp" alt=""><span class="number">01</span><span class="title">Arrival</span></button>
<button type="button" role="tab" id="tab-turn" aria-controls="turn" data-key="turn" aria-selected="true" tabindex="0" class="frame"><img src="turn.webp" alt=""><span class="number">02</span><span class="title">The turn</span></button>
<button type="button" role="tab" id="tab-horizon" aria-controls="horizon" data-key="horizon" aria-selected="false" tabindex="-1" class="frame"><img src="horizon.webp" alt=""><span class="number">03</span><span class="title">Horizon</span></button>
</div>
<div class="caption-line"><span class="stamp" aria-hidden="true">CUT</span>
<div class="panels"><section role="tabpanel" id="arrival" aria-labelledby="tab-arrival" hidden tabindex="0"><h2>Rain at the station.</h2><p>Chapter 01. The courier enters the city just as the last train departs.</p></section><section role="tabpanel" id="turn" aria-labelledby="tab-turn" tabindex="0"><h2>Something shifts.</h2><p>Chapter 02. A turn in the road changes the direction of the story.</p></section><section role="tabpanel" id="horizon" aria-labelledby="tab-horizon" hidden tabindex="0"><h2>Above the noise.</h2><p>Chapter 03. The rooftops open onto a quiet, unfamiliar horizon.</p></section></div>
<div class="navigation"><button class="nav-prev" type="button" aria-label="Previous chapter">←</button><button class="nav-next" type="button" aria-label="Next chapter">→</button><div class="readout" aria-live="polite">02 / 03</div></div>
</div>
<div class="footerline"><span>← / → keys · Touch · Click any frame</span><button type="button" class="sound" aria-pressed="false">Sound off</button></div>
</koma-panel-tabs>
```

Choose a unique stable key for each chapter; keep keys separate from display titles. Set the host `value` attribute before connection to select the initial chapter. Once connected, use the property or select method rather than expecting later attribute edits to react.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `value` attribute | Initial selected key, falling back to the first tab if missing or unmatched; runtime reflects selected key. |
| `.value` | Reads the current key or null; assignment delegates to select. |
| `.select(key)` | Selects a matching tab silently; returns false if the key is unknown or already selected. |
| `koma-change` | Bubbling user-only detail `{value,index,previousIndex}`; indexes are zero-based. |
| Optional `.sound` button | Existing opt-in browser audio feature; sound is initially off and failure leaves it unavailable. No audio is required for the state contract. |

Consumer example (after the element connects and the module has registered its definition):

```js
const tabs = document.querySelector('koma-panel-tabs');
tabs.addEventListener('koma-change', ({detail}) => console.log(detail.value));
const firstKey = tabs.querySelector('[role=tab][data-key]').dataset.key;
tabs.select(firstKey);
```

## State and visual choreography

A valid selection updates all tab aria-selected values and roving tabindex, hides every non-current panel, and reflects the selected key on the host. The selected frame receives a direction from its position relative to the prior tab; a fresh class is applied to the panel only for a change after initial rendering. This is one selection model, not independent decorative flags.

Previous and next buttons are bounded by the first and last chapter, while the tablist arrow navigation wraps. They intentionally differ: directional tab focus can cycle, but the explicit page-like navigation cannot advance beyond the authored story.

The source has an existing optional audio affordance gated behind explicit activation. This guide does not exercise, create or add sound. The component disconnect callback aborts event listeners, closes the existing audio context if one was created, and resets its audio state.

## Keyboard, accessibility and interaction

- Tab into the selected tab; ArrowLeft/Right wrap, Home/End jump and focus the corresponding selected tab.

- Native clicks are real selection requests; nonselected panels must remain hidden and not act as duplicate readable content.

- Reduced-motion styling removes visual motion while selection and previous/next bounds still work.

- Use descriptive chapter labels and unique document-level panel IDs; the illustration does not carry the chapter name.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

This exact component folder has no independent verify.cjs. Use the root project test/workflow evidence and the explicit manual cases below; do not infer a component-local hosted pass from this guide.

- Manually exercise initial selection, each pointer activation, keyboard wrap/Home/End and previous/next boundaries; verify one active panel and one actual event per change.
- Check same-key and unknown-key select calls remain silent, duplicate document IDs are absent, and reduced motion changes presentation only.

### Common integration failures

- If selecting a tab produces no panel, compare aria-controls with the authored panel ID.
- If the first key does not initialize, confirm its exact spelling against data-key; editing the reflected value attribute alone after connection is not a reactive setter.
- If no event arrives after select(), that is intentional; emit your application state separately rather than fabricating a user event.
- A disconnected host with missing required tab markup cannot repair late-inserted tabs automatically; attach complete markup first.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`arrival.webp`](arrival.webp), [`horizon.webp`](horizon.webp), [`turn.webp`](turn.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-panel-cut`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./panel-cut --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
