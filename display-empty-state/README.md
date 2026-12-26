# Display Empty State

**Koma Press UI · component 51 · `<koma-display-empty-state>`**

Display Empty State models three genuine no-results conditions in a fictional local archive: no records on shelf, no records for view, and no search matches within existing view. Different contextual actions operate on actual list state, not interchangeable decorative empty cards.

[Standalone demonstration](index.html) · [Runtime module](display-empty-state.js) · [Component stylesheet](display-empty-state.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Host enhances data-shelf, data-view, data-search, data-results, data-empty, data-status, data-clear, data-all, data-create plus data-heading/description in empty content. Keep all controls and empty message structure.

```html
<link rel="stylesheet" href="./display-empty-state.css">
<script type="module" src="./display-empty-state.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-display-empty-state>
    <div class="archive-controls">
      <div><label for="archive-shelf">Shelf</label>
        <select id="archive-shelf" data-shelf>
          <option value="active">Current editions</option>
          <option value="spare">Next season</option>
        </select>
      </div>
      <div><label for="archive-view">Show</label>
        <select id="archive-view" data-view>
          <option value="all">All proofs</option>
          <option value="draft" selected>Drafts</option>
          <option value="ready">Ready proofs</option>
        </select>
      </div>
      <div><label for="archive-search">Search titles</label>
        <input type="search" id="archive-search" data-search>
      </div>
    </div>
    <p class="archive-status" data-status role="status"></p>
    <ul class="archive-results" data-results aria-label="Proofs"></ul>
    <section class="archive-empty" data-empty aria-labelledby="archive-state">
      <div>
        <h2 id="archive-state" data-heading></h2>
        <p data-description></p>
        <button type="button" data-clear hidden>Clear search</button>
        <button type="button" data-all hidden>Show all proofs</button>
        <button type="button" data-create>Create local draft</button>
      </div>
      <img src="empty-shelf-crane.webp" alt="">
    </section>
  </koma-display-empty-state>
```

The source seeds current shelf active with two ready records and other shelf empty; it provides no external records setter. This standalone state is per element and persists only in memory until reload. Search matches trimmed case-insensitive title substring inside selected shelf/view.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Native shelf/view/search | Select shelf, view all/ready/draft and case-insensitive title query; each redraws actual local records. |
| data-state | populated, no-data, empty, no-match derived in that precedence. |
| Clear search / Show all / Create draft | Clear resets search; Show all resets view and search; Create adds a real local draft on selected shelf, switches to draft view and focuses item. |
| Public APIs/events | No exported data setter or custom event; inspect actual visible list/state/status. |

Consumer example (after the delivered script has initialized the component):

```js
const shelf=document.querySelector('koma-display-empty-state');
console.log(shelf.dataset.state,shelf.querySelector('[data-status]').textContent);
```

## State and visual choreography

Filtering computes shelf records, then chosen view, then title query. If visible records exist state is populated. Otherwise no shelf records gives no-data; no view records gives empty; remaining condition is no-match. The rendered list and empty panel are mutually visible.

Contextual actions differ: no-match offers clear search, empty view offers show all, no-data/empty offer create. Creating increments a local draft title counter, inserts actual record on selected shelf, switches view to draft, clears search, renders and focuses new row. Reload reinstates authored records.

## Keyboard, accessibility and interaction

- Native selects/search/buttons have meaningful labels and actual focus behavior.

- The empty heading/description and status identify reason, not just absence of artwork.

- Clear returns focus to search, Show all to view, Create focuses the new local list item.

- Result count and state derive from actual local records.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks three actual empty states, shelf/view/search, clearing, showing all, creating real draft, focus and responsive behavior.

### Common integration failures

- If clear search restores no items, inspect shelf/view emptiness rather than assuming no-match.
- If no create action for no-match, clear search first; contextual controls intentionally differ.
- To support real data, adapt explicit source contract rather than assume hidden private records have a public setter.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`empty-shelf-crane.webp`](empty-shelf-crane.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-display-empty-state`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./display-empty-state --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
