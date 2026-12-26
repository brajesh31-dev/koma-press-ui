# Ledger Columns

**Koma Press UI · component 41 · `main`**

Ledger Columns is native column visibility for an artwork inventory, hiding actual table cells instead of replacing rows or data. Title stays outside the controlled data-column set.

[Standalone demonstration](index.html) · [Runtime module](ledger-columns.js) · [Component stylesheet](ledger-columns.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred script queries #column-settings and all data-column cells globally. Keep real table headers/data cells and matching named checkbox for every token. Sample inventories existing Panel Cut/Speech Note files.

```html
<link rel="stylesheet" href="./ledger-columns.css">
<script defer src="./ledger-columns.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>PRODUCTION LEDGER</span></header>
<div class="intro"><h1>Ledger Columns</h1><p>Choose which details appear in the artwork inventory.</p></div>
<img class="banner" src="./bindery.webp" alt="Letterpress tools and a vermilion ink dish on a bindery worktable">
<section class="ledger" aria-labelledby="inventory">
  <form id="column-settings">
    <fieldset>
      <legend>Visible columns</legend>
      <label><input type="checkbox" name="title" checked disabled> Title <small>required</small></label>
      <label><input type="checkbox" name="component" checked> Component</label>
      <label><input type="checkbox" name="file" checked> Source file</label>
      <label><input type="checkbox" name="format"> Format</label>
    </fieldset>
    <button type="reset">Reset columns</button>
  </form>
  <table>
    <caption id="inventory">Koma Press artwork inventory</caption>
    <thead><tr><th scope="col">Title</th><th scope="col" data-column="component">Component</th><th scope="col" data-column="file">Source file</th><th scope="col" data-column="format" hidden>Format</th></tr></thead>
    <tbody>
      <tr><th scope="row">Arrival</th><td data-column="component">Panel Cut</td><td data-column="file">arrival.webp</td><td data-column="format" hidden>WebP</td></tr>
      <tr><th scope="row">Horizon</th><td data-column="component">Panel Cut</td><td data-column="file">horizon.webp</td><td data-column="format" hidden>WebP</td></tr>
      <tr><th scope="row">Turn</th><td data-column="component">Panel Cut</td><td data-column="file">turn.webp</td><td data-column="format" hidden>WebP</td></tr>
      <tr><th scope="row">Ink Studio</th><td data-column="component">Speech Note</td><td data-column="file">ink-studio.webp</td><td data-column="format" hidden>WebP</td></tr>
    </tbody>
  </table>
</section>
</main>
```

Use stable exact tokens for each controlled column and preserve always-visible title without data-column. This source is one standalone inventory per document, not multi-instance mount.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Native checkbox controls | Named settings match cell.dataset.column; checked means hidden=false. |
| Reset | Prevent native default then explicit checkbox.defaultChecked restore and visibility update. |
| Actual table | Original rows/cells retained; controlled cells hidden, Title uncontrolled. |
| Public APIs/events | None; inspect native form values and cell.hidden. |

Consumer example (after the delivered script has initialized the component):

```js
const settings=document.querySelector('#column-settings');
settings.addEventListener('change',()=>console.log([...settings.querySelectorAll('input:checked')].map(x=>x.name)));
```

## State and visual choreography

On native change every controlled cell finds the matching named form member and sets hidden from checked state. Matching tokens on header and body cells preserve column structure. No sorting or row reconstruction takes place.

Reset prevents default and uses each checkbox.defaultChecked before applying visibility. Sample defaults Component and Source file on, Format off. Title stays visible because it is not a data-column member.

## Keyboard, accessibility and interaction

- Native labelled checkboxes and actual table semantics preserve context.

- Retain matching header/data attributes to avoid malformed column relationships.

- Reset reflects authored default, not animation.

- Underlying row data is not filtered by column visibility.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verification covers actual cell/header visibility, reset and optional browser/source checks; no npm commands run.

### Common integration failures

- If initialization errors, confirm each exact data-column maps to named checkbox.
- If header/body mismatch, inspect corresponding tokens on all cells.
- Avoid duplicate #column-settings/global data-column for unrelated table without source adaptation.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`bindery.webp`](bindery.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ledger-columns`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ledger-columns --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
