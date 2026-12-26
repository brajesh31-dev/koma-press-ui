# Margin Tooltip

**Koma Press UI · component 30 · `.help-row`**

Margin Tooltip reveals short contextual print definitions anchored to their real focusable terms. Each visual note is supplementary text already connected through aria-describedby, not a complex popup, menu or interactive dialog.

[Standalone demonstration](index.html) · [Runtime module](margin-tooltip.js) · [Component stylesheet](margin-tooltip.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. This is a deferred DOM enhancer, not a custom element. For each button[data-margin-anchor], provide aria-describedby with an ID pointing to a unique role=tooltip element in the same document. The wrapper and tooltip participate in hover retention; keep tooltip text noninteractive.

```html
<link rel="stylesheet" href="./margin-tooltip.css">
<script defer src="./margin-tooltip.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<div class="help-row">
      <div class="anchor-wrap"><button type="button" aria-describedby="screen-note" data-margin-anchor>Screen tone</button><div class="margin-tip" role="tooltip" popover="manual" id="screen-note"><span>A pattern of small dots that prints as a shade of gray.</span></div></div>
      <div class="anchor-wrap"><button type="button" aria-describedby="gain-note" data-margin-anchor>Dot gain</button><div class="margin-tip" role="tooltip" popover="manual" id="gain-note"><span>The amount by which printed dots spread on the paper.</span></div></div>
    </div>
```

The module scans the anchors present at initialization; dynamically inserted anchors are not automatically enhanced. If the platform supports Popover API and the tooltip has popover, it uses that native surface; otherwise the same fixed-position CSS remains.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| data-margin-anchor and aria-describedby | Stable native button plus existing described role=tooltip ID; unmatched anchors skipped. |
| Visual state | data-open on tooltip, one visible controller at a time, 350 ms activation delay. |
| Native controls | Hover/focus-visible and click/tap pin state; Escape or outside pointer dismisses. |
| Public methods/events | No exported custom element, method or custom event. Preserve ordinary button semantics. |

Consumer example (after the delivered script has initialized the component):

```js
const term = document.querySelector('[data-margin-anchor]');
const described = document.getElementById(term.getAttribute('aria-describedby').split(/\s+/)[0]);
console.log(described.textContent); // existing accessible description
```

## State and visual choreography

Each anchor tracks keyboard focus-visible, hover, pinned and suppressed flags plus one delay timer. A wanted state opens only after 350 ms; leaving all qualifying states cancels/hides. Clicking pins or toggles dismissal. Dismissing suppresses reopening until a fresh qualifying focus/hover/pin event.

The global visible controller closes a prior tooltip when another opens. Positioning uses anchor rect, tooltip dimensions and viewport bounds, horizontally clamping to an 8px margin and placing below if space allows, otherwise above. Scroll/resize reposition the visible tooltip; if anchor moves outside viewport it dismisses.

## Keyboard, accessibility and interaction

- Descriptions are linked through aria-describedby even before the visual delay.

- Keyboard Tab focus-visible opens; Escape dismisses without moving focus. Native Enter/Space and tap toggle pinned visibility.

- Pointer may enter the tooltip itself without losing hover; pinned outside pointer dismisses.

- Tooltip copy must remain noninteractive, and reduced motion removes imprint animation but not the activation delay.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test exercises timed focus/hover, pointer within tooltip, tap pin, Escape/outside dismissal, viewport placement and native/fallback popover layout.

### Common integration failures

- If no tooltip opens, inspect exact aria-describedby ID and role=tooltip; unmatched anchors are skipped.
- If visual hover closes too soon, preserve wrapper and tooltip relationship and avoid replacing with interactive controls.
- If immediate open is expected, note the fixed 350 ms delay.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`moth-proof.webp`](moth-proof.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-margin-tooltip`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./margin-tooltip --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
