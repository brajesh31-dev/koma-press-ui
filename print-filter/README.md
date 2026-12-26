# Print Filter

**Koma Press UI · component 17 · `<koma-print-filter>`**

Print Filter presents structured multi-select archive filters. A stamped chip is a real Boolean selection: selected tokens jointly derive which existing records are visible. It does not clone rows, request search results from a backend, or reorder the original catalogue.

[Standalone demonstration](index.html) · [Runtime module](print-filter.js) · [Component stylesheet](print-filter.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use native button[data-filter] elements with unique group:value tokens, and data-print records with whitespace-delimited tokens. Related chips belong in labelled fieldsets; optional clear/count/empty descendants use their corresponding data-filter attributes. Nested custom hosts are scoped by closest().

```html
<link rel="stylesheet" href="./print-filter.css">
<script type="module" src="./print-filter.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-print-filter>
<div class="filter-toolbar">
<fieldset><legend>Subject</legend><button type="button" data-filter="subject:city" aria-pressed="false" disabled>City</button><button type="button" data-filter="subject:nature" aria-pressed="false" disabled>Nature</button><button type="button" data-filter="subject:travel" aria-pressed="false" disabled>Travel</button></fieldset>
<fieldset><legend>Format</legend><button type="button" data-filter="format:strip" aria-pressed="false" disabled>Strip</button><button type="button" data-filter="format:folio" aria-pressed="false" disabled>Folio</button></fieldset>
<button type="button" data-filter-clear disabled>Clear filters</button>
</div>
<p class="filter-count" role="status" data-filter-count>6 of 6 prints</p>
<ul class="filter-prints" aria-label="Matching prints">
<li data-print="subject:city format:folio"><span>B-01 / CITY • FOLIO</span><h2>Rooftop Index</h2><p>Tiles, tanks and skyline silhouettes.</p></li>
<li data-print="subject:city format:strip"><span>B-02 / CITY • STRIP</span><h2>Last Train Home</h2><p>Four frames above the evening streets.</p></li>
<li data-print="subject:nature format:strip"><span>B-03 / NATURE • STRIP</span><h2>Field Notes</h2><p>Small things found at the riverbank.</p></li>
<li data-print="subject:nature format:folio"><span>B-04 / NATURE • FOLIO</span><h2>Cedar Guide</h2><p>A foldout study of an old forest.</p></li>
<li data-print="subject:travel format:folio"><span>B-05 / TRAVEL • FOLIO</span><h2>The Night Route</h2><p>Slow stations on a long journey.</p></li>
<li data-print="subject:city format:folio"><span>B-06 / CITY • FOLIO</span><h2>Rain at Noon</h2><p>Paper umbrellas on market day.</p></li>
</ul>
<div class="filter-empty" data-filter-empty hidden><strong>Nothing in this drawer.</strong><p>Clear a stamp or try a different combination.</p></div>
</koma-print-filter>
```

Token grammar is lowercase group beginning with a letter; subsequent group characters may be letters, digits or hyphens. Value begins lowercase alphanumeric and likewise allows hyphens. Supply initial aria-pressed=true on desired valid chips before connection.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.filters` | Copied selected tokens in authored chip order. |
| `.count` | Current number of visible records. |
| `.setFilters(tags)` | Returns false unless valid array with only known tokens and initialized controls; successful no-op returns true; silent. |
| `koma-filter` | Bubbling composed {filters,count} for genuinely changed user toggles or clear. |

Consumer example (after the delivered script has initialized the component):

```js
const filter = document.querySelector('koma-print-filter');
filter.addEventListener('koma-filter', ({detail}) => console.log(detail.filters, detail.count));
filter.setFilters([]);
```

## State and visual choreography

Selected tags are grouped by prefix before the colon. A record passes if it includes at least one selected token in every active group: OR inside a group and AND across groups. An empty selection passes all records. The exact authored row order is never modified.

A render updates native chip aria-pressed state, actual row.hidden state, count text and empty indicator. If a hidden record contained current focus, the runtime focuses clear or first chip before hiding. No-op selection sets produce no render/event, and invalid token candidates do not partially apply.

## Keyboard, accessibility and interaction

- Use native toggle buttons for Space/Enter/touch; label group fieldsets.

- aria-pressed communicates real selected state; hidden records leave focus/readability.

- The count and no-results region must remain discoverable; focus is redirected if the current row disappears.

- Reduced-motion styling removes the stamp transition without changing filter semantics.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Test no tags, OR within a group, AND across groups, no matches, clear, invalid/no-op set and preserved original order.
- Inspect retained suite for real focus recovery, keyboard and reduced motion.

### Common integration failures

- If a chip has no effect, verify its exact data-filter grammar and uniqueness.
- If a row unexpectedly remains visible, inspect the OR-within/AND-across grouping logic and whitespace-delimited data-print.
- If setFilters returns false, correct every unknown token before retrying; it is all-or-nothing.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proof-desk.webp`](proof-desk.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-print-filter`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./print-filter --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
