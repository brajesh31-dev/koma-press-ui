# Manga Timeline

**Koma Press UI · component 26 · `<koma-manga-timeline>`**

Manga Timeline is a chronological list and its actual article details, filtered by a native period selector. The vermilion marker reflects the selected real chronological milestone; href fragments remain navigation addresses rather than fabricated animation steps.

[Standalone demonstration](index.html) · [Runtime module](manga-timeline.js) · [Component stylesheet](manga-timeline.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply an ordered list with time[datetime] and href anchors linked to matching article IDs inside the host; add native select, data-empty and data-count. Only matched time/link/detail records enter the managed timeline.

```html
<link rel="stylesheet" href="./manga-timeline.css">
<script type="module" src="./manga-timeline.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-manga-timeline>
  <div class="timeline-bar"><label for="timeline-period">Production period</label>
    <select id="timeline-period"><option value="all">All periods</option><option value="2027-01">January 2027</option><option value="2027-02">February 2027</option><option value="2027-03">March 2027</option><option value="2027-04">April 2027</option></select>
    <span role="status" data-count>6 milestones</span>
  </div>
  <div class="timeline-grid">
    <nav aria-label="Production milestones">
      <ol class="timeline-track">
        <li><time datetime="2027-01-08">08 JAN</time><a href="#tl-script" aria-current="location">Script lock</a></li>
        <li><time datetime="2027-01-24">24 JAN</time><a href="#tl-thumbs">Thumbnails complete</a></li>
        <li><time datetime="2027-02-06">06 FEB</time><a href="#tl-ink">Inks delivered</a></li>
        <li><time datetime="2027-02-25">25 FEB</time><a href="#tl-proof">Proof approved</a></li>
        <li><time datetime="2027-03-07">07 MAR</time><a href="#tl-bind">First binding</a></li>
        <li><time datetime="2027-03-19">19 MAR</time><a href="#tl-shelf">Books on shelf</a></li>
      </ol>
      <p data-empty hidden>No milestones in this period.</p>
    </nav>
    <div class="timeline-details">
      <article id="tl-script" tabindex="-1"><img src="./draft.webp" alt="" width="512" height="1024"><div><p>01 / WRITING</p><h2>Script lock</h2><p>The last dialogue pass is complete. Page count is now fixed so the artist can map the quiet beats between chapters.</p></div></article>
      <article id="tl-thumbs" tabindex="-1"><img src="./draft.webp" alt="" width="512" height="1024"><div><p>02 / LAYOUT</p><h2>Thumbnails complete</h2><p>Every spread has a small sketch. The final page turn now lands on the train arriving, rather than on a caption.</p></div></article>
      <article id="tl-ink" tabindex="-1"><img src="./proof.webp" alt="" width="512" height="1024"><div><p>03 / DRAWING</p><h2>Inks delivered</h2><p>Line art for the full volume is ready. The production pass checks gutters, balloon margins, and black coverage.</p></div></article>
      <article id="tl-proof" tabindex="-1"><img src="./proof.webp" alt="" width="512" height="1024"><div><p>04 / PRESS</p><h2>Proof approved</h2><p>The revised paper stock holds the gray tones without filling them. The print run uses this checked proof.</p></div></article>
      <article id="tl-bind" tabindex="-1"><img src="./shelf.webp" alt="" width="512" height="1024"><div><p>05 / BINDERY</p><h2>First binding</h2><p>The stitched sample opens cleanly at the center spread, with the artwork clear of the fold.</p></div></article>
      <article id="tl-shelf" tabindex="-1"><img src="./shelf.webp" alt="" width="512" height="1024"><div><p>06 / RELEASE</p><h2>Books on shelf</h2><p>Finished copies move from the print shop into the fictional shop’s display window.</p></div></article>
    </div>
  </div>
</koma-manga-timeline>
```

Use sortable ISO date strings (YYYY-MM-DD) and period values all or a year/month prefix such as 2026-03. The source checks startsWith(period + "-") rather than parsing calendar date validity, so provide valid authored dates. Stable equal-date order is preserved by the sort.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.selected` | Read-only {id,date} for actual current detail or null when no match. |
| Native period selector | all or date-prefix period; user change retains current if still shown, otherwise first available. |
| `koma-timeline` | Bubbling {period,selected} on valid ordinary link interaction or native filter change; hashchange itself does not emit duplicate event. |
| Hash navigation | Matching fragment selects real detail, resets filter to all if necessary; normal href remains authored. |

Consumer example (after the delivered script has initialized the component):

```js
const timeline = document.querySelector('koma-manga-timeline');
timeline.addEventListener('koma-timeline', ({detail}) => console.log(detail.period, detail.selected));
console.log(timeline.selected);
```

## State and visual choreography

Connection matches list rows to local detail articles, sorts date strings and appends retained rows in true chronological order. Render updates each managed row.hidden, each detail.hidden, single current anchor and live count/empty visibility.

If a filter excludes the current milestone, the first matching item is selected; a fragment referencing the eliminated milestone is cleared via history replaceState when relevant. Browser hash navigation to a real hidden milestone widens the filter to all and shows its matched article, without duplicating a user event.

## Keyboard, accessibility and interaction

- Native select and anchors preserve keyboard and touch interaction.

- aria-current=location identifies the one visible current milestone.

- Count and empty state convey actual matching records; details use hidden state rather than decorative clipping alone.

- Reduced motion disables ink-marker travel without losing chronology.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Review retained test for chronological order, matched article/current anchor, retained selection on period switch, empty state, fragment restoration and no duplicate event.

### Common integration failures

- If a list entry is unmanaged, verify its ISO datetime, href and matching local article ID.
- If a year/month filter misses expected dates, compare exact period prefix and hyphen-separated ISO values.
- A hash navigation may reset the filter to all to display its referenced real milestone; this is intentional.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`draft.webp`](draft.webp), [`proof.webp`](proof.webp), [`shelf.webp`](shelf.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-manga-timeline`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./manga-timeline --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
