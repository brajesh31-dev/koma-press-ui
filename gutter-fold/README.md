# Gutter Fold

**Koma Press UI · component 06 · `<koma-gutter-fold>`**

Gutter Fold is a single-open accordion whose paper gutter is the actual disclosure. It is suited to FAQs and product explanations where one answer is expanded at a time, including the case where all answers are closed. The control progressively enhances supplied content rather than fetching or manufacturing answers.

[Standalone demonstration](index.html) · [Runtime module](gutter-fold.js) · [Component stylesheet](gutter-fold.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Each direct data-fold section must have a distinct nonempty key, a heading h2–h6 containing a native button, and a direct data-fold-panel child. Preserve the fold-clip and fold-answer structure so the CSS can interpolate the panel. Without complete valid sections, initialization refuses to attach.

```html
<link rel="stylesheet" href="./gutter-fold.css">
<script type="module" src="./gutter-fold.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-gutter-fold initial="proof">
<section data-fold="proof">
<h2><button type="button"><span class="fold-number">01</span><span>What is a press proof?</span><span class="fold-sign" aria-hidden="true"></span></button></h2>
<div data-fold-panel><div class="fold-clip"><div class="fold-answer"><b>CHECK THE INK</b><p>A press proof is a sample printed on your chosen paper. Check the dark areas, small lettering, and trim before you approve the full run.</p><a href="#proof-notes">Read the proof checklist ↓</a></div></div></div>
</section>
<section data-fold="paper">
<h2><button type="button"><span class="fold-number">02</span><span>What paper should I choose?</span><span class="fold-sign" aria-hidden="true"></span></button></h2>
<div data-fold-panel><div class="fold-clip"><div class="fold-answer"><b>FEEL THE STOCK</b><p>Try uncoated stock for readable blacks and a tactile finish. Fold a sample perpendicular to its grain and compare it with one folded along the grain.</p></div></div></div>
</section>
<section data-fold="trim">
<h2><button type="button"><span class="fold-number">03</span><span>Where will the pages be trimmed?</span><span class="fold-sign" aria-hidden="true"></span></button></h2>
<div data-fold-panel><div class="fold-clip"><div class="fold-answer"><b>ALLOW A MARGIN</b><p>Keep important text and artwork inside the safe area. For images that run to the edge, extend the artwork to the bleed guide supplied by your printer.</p></div></div></div>
</section>
</koma-gutter-fold>
```

Set initial to the desired open key or omit for all closed. The component generates IDs when absent; any IDs already supplied must be unique. Use null to close all and keep content inside the correct panel, rather than implementing your own asynchronous hidden-state timer.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `initial` | Key read on connection; invalid/absent means null. |
| `.value` | Read-only current open key or null. |
| `.select(keyOrNull)` | Applies valid state silently, returns false for invalid key or uninitialized instance; true for a recognized request even if unchanged. |
| `koma-fold` | Bubbling and composed `{value,previous}` for changed user activation. |

Consumer example (after the element connects and the module has registered its definition):

```js
const fold = document.querySelector('koma-gutter-fold');
fold.addEventListener('koma-fold', ({detail}) => console.log(detail));
fold.select(null); // close all without simulating user input
```

## State and visual choreography

A click on a closed question opens it and closes any prior answer; clicking the already selected question returns to null. Each row receives data-open, header aria-expanded and panel inert derived from the same selection. There is no separately stored open Boolean for each panel.

Header navigation moves keyboard focus without expanding a question. If an answer is being closed while it contains focus, the component moves focus to that answer’s header before applying inert. The CSS unfold and reverse transitions follow shared geometry, so rapid repetition does not queue multiple open/close timers.

## Keyboard, accessibility and interaction

- Native Enter and Space toggle the focused header; ArrowDown/Up wrap among headers; Home/End reach endpoints.

- Each panel is a region linked to its labelled header; a closed panel is inert immediately.

- Focus is returned to the appropriate header before a focused panel closes.

- Reduced motion removes unfolding travel; content and aria-expanded still describe actual state.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- The retained browser test exercises native header activation, focus movement, single-open behavior, reversible geometry and reduced motion.
- Check invalid key requests, closure with focus inside a panel, and short repeated input against one actual open value.

### Common integration failures

- If no headers work, check direct structure, heading/button presence, direct panel child and duplicate/empty data-fold keys.
- If motion looks wrong, keep fold-clip and fold-answer styles; do not remove inert or override aria-expanded.
- If select() returns true without firing an event, that is expected for programmatic operations.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`pressroom.webp`](pressroom.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-gutter-fold`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./gutter-fold --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
