# Animation Timeline

**Independent Koma Press UI control 97/180** · Actual existing source, not a static component set.

[animation-timeline.js](animation-timeline.js) · [animation-timeline.css](animation-timeline.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Play, pause, resume and scrub a real 4.4-second manga panel reveal. One elapsed-time clock drives three Web Animations tracks: the exposed image area, traveling registration cut and caption imprint. The readout displays the same animation time applied to all three tracks.

## Integration

Import animation-timeline.js and load animation-timeline.css. Add `<koma-animation-timeline></koma-animation-timeline>` to the page. The component starts paused and does not automatically animate, including in reduced-motion mode. Play explicitly starts motion. Pause holds the current frame; Replay restarts from zero after the end; Reset returns to frame zero paused. A hidden or removed component stops playing. Scrubbing or selecting a cue pauses at its chosen time.

Read `.currentTime` and `.duration` in milliseconds, inspect `.playing`, or call `play()`, `pause()` and `seek(ms)`. The native slider supports pointer and touch. Arrow keys move 100 ms and Page Up/Down move a second; Home/End move to bounds. The timestamp is announced as the slider value, and only play-state actions produce live messages so the readout doesn't announce every frame. This demo makes no network request apart from loading its own files.

## Original artwork

The original platform-gate-reveal.webp is included. Run normal verification for the actual animation controls and artwork.

Image brief: one 2.75:1 wide overhead manga panel of a small local train platform gate as two old metal shutters have just opened at first light. Shot from low behind the turnstile toward the narrow platform; a distant paper shop sign blank and anonymous coat silhouette on far right; cropped heavy gate uprights at the far left edge. Original mature nonfiction seinen linework, warm natural cream pulp, black hatching and a tiny muted vermilion signal flag. The opening cut travels left to right so keep a readable silhouette and dark shapes along the entire center band. Leave the lower left visually quiet for an actual HTML caption. No words, numerals, labels, promotional text, recognizable franchise characters, copied imagery or artificial digital color gradients.

Package name: @brajesh31-dev/koma-animation-timeline. No npm publication.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-animation-timeline` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./animation-timeline.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./animation-timeline.js"></script>
```

The authored host is `koma-animation-timeline`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-animation-timeline")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaAnimationTimeline` | Exported native custom-element class. |
| `currentTime`, `playing`, `duration` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-animation-timeline` | `<koma-animation-timeline>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use one elapsed-time value to coordinate the source's three visual Web Animations tracks. All tracks receive the same currentTime, so scrubbing the timeline changes the revealed area, registration cut and caption imprint together. The source starts paused; reduced motion does not invent a play operation. Selecting a cue or seeking pauses at the selected frame. Reset returns to zero paused, replay starts from zero only when appropriate, and hidden/removal lifecycle stops playing.

Test a seek at the endpoints, play/pause/resume state, selecting a cue while playing, keyboard slider increments and removal/visibility behavior. The actual time getter is in milliseconds and the duration reflects the 4.4-second scene. Do not drive separate unsynchronized clocks from visual CSS transforms. The native range and timestamp communicate state while avoiding frame-by-frame live announcements. This is an original visual panel reveal only, not movie/audio playback or a general-purpose editing engine.

## Original artwork and visual state

Original source-demo artwork: [platform-gate-reveal.webp](platform-gate-reveal.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await time(),0)
assert.equal(await widget.evaluate(el=>el.playing),false)
assert.deepEqual(await clocks(),[0,0,0])
assert.match(await panel.evaluate(el=>getComputedStyle(el).clipPath),/100%/)
assert.equal(await caption.evaluate(el=>getComputedStyle(el).opacity),'0')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
