# Proof Row Details

**Independent Koma Press UI control 92/180** · Actual existing source, not a static component set.

[proof-row-details.js](proof-row-details.js) · [proof-row-details.css](proof-row-details.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Expand independent inspection rows without turning the result table into disconnected panels. Each proof reports exact passed/review counts from its supplied checks; unreported checks remain visibly distinct, not counted as passed. Individual or all details expand and collapse. Replacing input preserves expanded IDs that still exist and removes obsolete ones.

Load the component's JS and CSS and create `<koma-proof-row-details></koma-proof-row-details>`. Assign `.jobs` an array of objects such as `{id:'KP-01',title:'Cover',checks:[{label:'Bleed',status:'review',note:'Check trim'}]}`. IDs must be unique; supported statuses are `pass`, `review`, `unknown`. `.expanded` returns a fresh ordered array of expanded job IDs. User changes emit `koma-proof-details-change` with `{expanded,source}`. Programmatic replacement is silent. The table uses real row headings and buttons with aria-expanded/controls. No information is sent.

## Artwork gate

Original `proof-magnifier.webp` depicts editorial manga close-up proofreader's gloved hand over ink-dense freshly printed sheet, large round magnifier and one vermilion pencil, cream stock, realistic halftone and ink strokes. No readable text or borrowed IP. The actual table is data-backed and the artwork merely sets context. Full verification requires the original WebP.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-proof-row-details` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./proof-row-details.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./proof-row-details.js"></script>
```

The authored host is `koma-proof-row-details`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-proof-row-details")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaProofRowDetails` | Exported native custom-element class. |
| `expanded` | Getter(s) exposed by the class source. |
| `jobs` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-proof-details-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-proof-row-details");
control.addEventListener("koma-proof-details-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-proof-row-details` | `<koma-proof-row-details>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Supply a jobs array with stable unique IDs, meaningful title and individually reported checks. Supported statuses pass/review/unknown have distinct meaning: an unknown check is not silently counted as passed. Expansion is independent per row; an all-details action changes actual expanded IDs. Replacing jobs preserves expansion only for IDs present in the replacement and removes obsolete IDs. Read the fresh expanded array rather than determining expansion from whether a CSS transition appears finished.

Test a mixture of pass/review/unknown, independent expansion of two rows, expand/collapse all and model replacement removing an expanded job. Confirm real row headings, aria-expanded/controls and appropriate focus after replacement. The detail text is supplied by the caller, not an automated audit or backend proof service. Programmatic job replacement is silent; user actions emit the actual expanded/source event. If the pass count looks low, inspect individual unknown/review records rather than reclassifying them to match an expected total.

## Original artwork and visual state

Original source-demo artwork: [proof-magnifier.webp](proof-magnifier.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await c.evaluate(e=>e.expanded),arr)
assert.equal(await c.locator('.pd-detail:visible').count(),arr.length)
assert.deepEqual(await c.locator('tbody tr[data-job="KP-01"]:not(.pd-detail) td').allTextContents(),['2','1','Open details'])
assert.equal(await a.getAttribute('aria-expanded'),'true')
assert.equal(await c.evaluate(e=>e.events.length),7)
```

Mode flags found in verifier source: `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
