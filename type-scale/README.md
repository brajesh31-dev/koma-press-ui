# Type Scale

**Koma Press UI · component 34 · `main.sheet`**

Type Scale is a native range that scales only actual proof text while preserving surrounding controls. It is local typographic preview, not a persistent browser zoom or page-wide accessibility setting.

[Standalone demonstration](index.html) · [Runtime module](type-scale.js) · [Component stylesheet](type-scale.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The exported mountTypeScale(form,proof) expects named size range, data-size output and separate data-proof target. Existing first matching data-scale form and data-proof are auto-paired.

```html
<link rel="stylesheet" href="./type-scale.css">
<script type="module" src="./type-scale.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main class="sheet">
<header class="masthead"><span>KOMA PRESS UI</span><span>COMPOSING ROOM</span></header>
<div class="layout"><section class="work" aria-labelledby="title">
<h1 id="title">Type<br>Scale</h1>
<p>Set the reading size for this proof.</p>
<form data-scale>
  <div class="size-label"><label for="size">Text size</label><output for="size" data-size aria-live="off">100%</output></div>
  <input id="size" type="range" min="80" max="160" step="5" value="100" aria-valuetext="100 percent">
  <div class="bounds" aria-hidden="true"><span>80%</span><span>160%</span></div>
  <div class="actions"><button type="reset">Reset size</button></div>
</form>
<article class="proof" data-proof aria-labelledby="proof-title"><h2 id="proof-title">The dawn edition</h2><p>Over the rooftops, the first light found the pressroom window. Below, the street was still quiet enough to hear a page turn.</p></article>
</section><figure><img src="./dawn-edition.webp" alt="" width="400" height="600"><figcaption>A view from the composing room</figcaption></figure></div>
</main>
```

The sample range is 80–160% in 5-point steps, initial 100%. CSS consumes --proof-scale as ratio; preserve proof styling so its text reflows rather than transforming the whole shell.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountTypeScale(form,proof) | Attaches range input/reset, renders initial size. No mount guard. |
| Native size value | range.valueAsNumber; authored bounds and reset. |
| --proof-scale | Derived ratio percent/100 on proof only. |
| Custom events | None; use native input or form range. |

Consumer example (after the delivered script has initialized the component):

```js
const form=document.querySelector('[data-scale]');
const range=form.elements.namedItem('size');
range.addEventListener('input',()=>console.log(range.valueAsNumber));
```

## State and visual choreography

Input reads actual native numeric value, updates aria-valuetext/percentage output and CSS ratio on the separate proof. The controls do not scale, preserving stable keyboard/pointer input while text wraps.

Native form reset schedules a read after default action restores actual range; no artificial animation or time-driven scaling, only deferred reset synchronization.

## Keyboard, accessibility and interaction

- Labelled native range supports touch, arrows, Home/End.

- Percent output/aria-valuetext expose actual scale.

- Keep text reflow readable at both bounds.

- Rendering updates immediately regardless of motion preference.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test verifies native range edges/steps, real computed font and layout, controls stable and reset.

### Common integration failures

- If value changes but text does not, check proof target and --proof-scale CSS.
- If reset restores unexpected scale inspect default value.
- Auto-mount targets first intended pair; explicitly mount additional pairs once.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`dawn-edition.webp`](dawn-edition.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-type-scale`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./type-scale --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
