# Subtitle Cue Sheet

**Independent Koma Press UI control 73/180** · Actual existing source, not a static component set.

[subtitle-cue-sheet.js](subtitle-cue-sheet.js) · [subtitle-cue-sheet.css](subtitle-cue-sheet.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Edit an ordered caption track for a manga motion proof. Set start and end in seconds, add or edit a caption, jump to its start or scrub the exact preview time, and download a standard WebVTT text file. The preview is a local caption clock, not video playback.

## Integration

Import `subtitle-cue-sheet.js` and load `subtitle-cue-sheet.css`. Render `<koma-subtitle-cue-sheet>`, then call `configure(durationMs, [{start, end, text}])` with integer milliseconds. Cues are sorted by start time and cannot overlap; adjacent cues are permitted. The cue ending at a timestamp is no longer active there. Read the current copies through `.cues`, move the preview with `setTime(ms)`, or retrieve WebVTT text using `exportVtt()`. User-entered markup is treated as plain text; the export escapes the WebVTT text payload. Reset restores the configured cues.

Native fields, labels and buttons support keyboard and touch. The status announces edits and validation errors. Nothing is sent to a server. All exports are created in the browser and require a user action.

## Artwork and verification

The original `caption-viewing-desk.webp` depicts a fictional editor arranging caption slips under a hand-cranked film viewer. The standard verifier decodes the artwork and tests actual caption timings and export. `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate.

Package: `@brajesh31-dev/koma-subtitle-cue-sheet`. No npm publication.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-subtitle-cue-sheet` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./subtitle-cue-sheet.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./subtitle-cue-sheet.js"></script>
```

The authored host is `koma-subtitle-cue-sheet`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-subtitle-cue-sheet")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaSubtitleCueSheet` | Exported native custom-element class. |
| `cues` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-subtitle-cue-sheet` | `<koma-subtitle-cue-sheet>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use a millisecond timeline for the caller and native seconds fields only as editing presentation. Configure a finite duration and sorted records with start/end/text; adjacent intervals are valid but overlap is not, and the end instant is exclusive for active-caption selection. Inspect the fresh cues property after valid changes. setTime is a local preview clock, not a media player's currentTime binding. ExportVtt returns serialized caption text, not a video or audio file.

Test cues touching exactly at an endpoint, invalid overlap, sorting after insertion, preview at a boundary, and text containing angle brackets. The source escapes WebVTT payload and renders text as text, so pasted markup is not a rendered HTML effect. Reset restores configured cue data. Preserve native labelled timing fields, focus and status for errors. If a caption seems missing exactly at its end, the following interval or gap is intentional; do not change timing merely to extend visual overlap.

## Original artwork and visual state

Original source-demo artwork: [caption-viewing-desk.webp](caption-viewing-desk.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await list.getByRole('listitem').count(),3)
assert.equal(await preview.textContent(),'First proof. Dawn shift.')
assert.equal(await slider.getAttribute('aria-valuetext'),'00:00:12.000')
assert.equal(await preview.textContent(),'No caption at this time.')
assert.equal(await preview.textContent(),'Keep the gutter clear.')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
