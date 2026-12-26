# Chapter Snap

**Independent Koma Press UI control 96/180** · Actual existing source, not a static component set.

[chapter-snap.js](chapter-snap.js) · [chapter-snap.css](chapter-snap.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A native horizontal reading strip, not a single-image carousel. Multiple chapters are visible at once and all remain available to assistive technology. Scroll, swipe, or use the focused region's Arrow Left/Right, Home, and End keys. Prev and Next are bounded. The current chapter is synchronized only after native scrolling settles; size changes realign the same active chapter. Reduced motion makes programmatic navigation instant.

Adapt the `koma-chapter-snap` scaffold in `index.html`: a labelled scroll region containing uniquely identified `[data-chapter]` articles, trailing spacer, two buttons, and a live status. `index` is the zero-based active position. The bubbling `koma-chapter-position` event provides `{index,id,title}` only on an actual settled chapter change. Native scrolling needs no external service.

Original `market-serial.webp` is included. See ART-BRIEF.md. `node verify.cjs --pack` verifies browser behavior, artwork and offline package checks. Planned name: `@brajesh31-dev/koma-chapter-snap`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-chapter-snap` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./chapter-snap.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./chapter-snap.js"></script>
```

The authored host is `koma-chapter-snap`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-chapter-snap")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaChapterSnap` | Exported native custom-element class. |
| `index` | Getter(s) exposed by the class source. |

Named custom events actually dispatched in source:

- `koma-chapter-position`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-chapter-snap");
control.addEventListener("koma-chapter-position", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-prev]` | `<button>` | type="button", aria-label="Previous chapter" |
| `[data-next]` | `<button>` | type="button", aria-label="Next chapter" |
| `[data-strip]` | `<div>` | role="region", aria-labelledby="serial-heading" |
| `[data-chapter]` | `<article>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |
| `koma-chapter-snap` | `<koma-chapter-snap>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the active index to coordinate a local reading position while preserving all chapter articles and the native horizontal scroll experience. Each chapter needs a unique data-chapter identifier; the trailing spacer supports reaching the last snap position. Several articles remain visible and accessible at once, so this is not a carousel that removes nonselected content. Programmatic navigation may scroll smoothly unless reduced motion applies, but the current index/event follows the settled actual position, not the start of animation.

Test previous/next boundaries, focused ArrowLeft/Right/Home/End, native scroll or touch swipe, and container resize retaining the same active chapter. Inspect the actual settled index and event detail rather than sampling immediately after asking the browser to scroll. Keep labelled scroll region and status, and do not add aria-hidden to articles merely because they are not active. The component is a local reader position, not a routing or content-fetch service.

## Original artwork and visual state

Original source-demo artwork: [market-serial.webp](market-serial.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await cards.nth(index).getAttribute('aria-current'),'location')
assert.equal(await root.locator('[aria-current=location]').count(),1)
assert.equal(await status.textContent(),`${index+1} / 5 · ${details[index][1]}`)
assert.equal(await prev.getAttribute('aria-disabled'),'true')
assert.equal(await strip.evaluate(el=>Array.from(el.querySelectorAll('article')).filter(card=>card.getBoundingClientRect().left<el.getBoundingClientRect().right&&card.getBoundingClientRect().right>el.getBoundingClientRect().left).length>=2),true)
```

Mode flags found in verifier source: `--behavior-only`, `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
