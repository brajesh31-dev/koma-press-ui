# Ledger Sort

**Koma Press UI · component 16 · `<koma-ledger-sort>`**

Ledger Sort is an actual sortable semantic table for a small authored inventory or catalogue. The printed ink sweep identifies the real active sort column; row order derives from normalized data rather than rearranged artwork. It preserves the original stable ordering of equal values.

[Standalone demonstration](index.html) · [Runtime module](ledger-sort.js) · [Component stylesheet](ledger-sort.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The custom element generates its own table, caption, column-header buttons and data rows. Supply the data object with a nonempty columns array and rows array. Labels and cell values are rendered through textContent.

```html
<link rel="stylesheet" href="./ledger-sort.css">
<script type="module" src="./ledger-sort.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ledger-sort caption="Bindery print stock">
    <noscript>Enable JavaScript to sort this local stock catalogue.</noscript>
  </koma-ledger-sort>
```

Declare type number only for columns containing actual finite JavaScript numbers; numeric strings are not silently parsed. For text, values are converted to strings and compared by the platform’s locale with natural numeric comparison and base sensitivity.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `caption` | Optional initial accessible table caption, fallback Sortable ledger. |
| `.data = {columns,rows}` | Setter requires nonempty unique string column keys; columns label defaults to key and type is number or text; rows normalized to defined columns. |
| `.state` | Fresh {key,direction}; initially empty strings, retained on data replacement if column survives. |
| `.sortBy(key,direction="ascending")` | Silent true for changed valid sort; false for unknown key, wrong direction or same state. |
| `koma-ledger-sort` | Bubbling composed detail current {key,direction}, emitted for header activation only. |

Consumer example (after the delivered script has initialized the component):

```js
const ledger = document.querySelector('koma-ledger-sort');
ledger.data={columns:[{key:'label',label:'Edition'},{key:'count',label:'Count',type:'number'}],rows:[{label:'Issue 10',count:4},{label:'Issue 2',count:0}]};
ledger.sortBy('count','descending');
```

## State and visual choreography

Normalization retains only configured keys. Missing/null values render a dash. For number columns, nonfinite and nonnumeric inputs become null; null always sorts last even descending. A stable authored-position tie breaker preserves equal rows in either direction.

On a header activation, a new column starts ascending; activating the same ascending column changes to descending. Repaint updates a single aria-sort header, next-action button labels, visual signs, actual tbody order and status text. An empty dataset renders a single appropriately spanned No stock entries row rather than an empty visual table.

## Keyboard, accessibility and interaction

- Native table headers, row scopes and column scopes preserve tabular structure.

- Header native buttons support pointer, touch, Enter and Space; their label identifies the next sort direction.

- aria-sort and status expose actual selected order without requiring the ink marker.

- Reduced motion removes sweep choreography while preserving data order.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Exercise natural text order, ascending/descending numeric order, stable ties and null placement in both directions.
- Inspect retained test for exact header aria-sort, event semantics, empty table, original artwork and mobile fit.

### Common integration failures

- If data assignment throws, check columns is nonempty and all keys unique/nonblank.
- If numeric values show dashes, provide finite numbers instead of numeric-looking strings.
- If sortBy is silent, that is the programmatic contract; consume .state explicitly.
- If replaced data loses the active sort, check whether its column key still exists.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`bindery-counter.webp`](bindery-counter.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ledger-sort`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ledger-sort --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
