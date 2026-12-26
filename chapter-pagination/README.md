# Chapter Pagination

**Koma Press UI · component 10 · `<koma-chapter-pagination>`**

Chapter Pagination is a local catalogue navigator with genuine page links and an exact visible range. The paper page stamp is a presentation of the current bounded chapter page rather than a slideshow; the caller owns the underlying ordered list.

[Standalone demonstration](index.html) · [Runtime module](chapter-pagination.js) · [Component stylesheet](chapter-pagination.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. This element creates the catalogue markup. Provide array records with title and series fields after registration. It accepts configuration attributes on first connection, not a reactive page-size property setter.

```html
<link rel="stylesheet" href="./chapter-pagination.css">
<script type="module" src="./chapter-pagination.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-chapter-pagination page-size="3" page-sizes="3,6" url-param="chapter">
    <noscript>Enable JavaScript to browse the chapter catalogue.</noscript>
  </koma-chapter-pagination>
```

Choose a distinct url-param for each widget if shareable page links are desired. Without it, the ordinary intercepted local clicks do not write browser history; generated page links still have fragment hrefs. Existing URL parameters can restore page and page size where valid.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `page-size` / `page-sizes` | Initial size positive integer ≤100 (default 3); optional comma-separated valid sizes ≤100, deduplicated; size selector appears for multiple choices. |
| `url-param` | Optional query parameter name, with corresponding -size key when size selector exists; popstate restore supported. |
| `.items` | Reads copied normalized {title,series} records; setter requires array and renders text literally. |
| `.page`, `.pageSize`, `.pageCount` | Read-only current page, size, and max(1, ceil(items.length / size)). |
| `.goTo(page)` | Normalizes/clamps page and silently redraws; returns actual page, does not push history. |
| `koma-page-change` | Bubbling composed `{page,pageSize,pageCount,source}` on user link/size or changed history state. |

Consumer example (after the element connects and the module has registered its definition):

```js
const catalogue = document.querySelector('koma-chapter-pagination');
catalogue.items = [{title:'Ink proof',series:'VOL I'},{title:'Railway study',series:'VOL II'}];
catalogue.addEventListener('koma-page-change', ({detail}) => console.log(detail.page));
catalogue.goTo(1);
```

## State and visual choreography

Page count never falls below one, even for an empty dataset. A page renders only its slice with original one-based order labels and exact visible range or No chapters. Long page strips show current-neighbor, first/last and gap marks rather than every page number.

Changing the selected page size retains the old first visible chapter as closely as possible. Normal primary clicks update local page state; modifier clicks retain anchor behavior. With url-param, successful changes try to push history and popstate restores a changed page or size. Sandbox history refusal leaves local UI functional.

The printed page number flip uses direction from previous and current page, but the actual paginated row set is updated directly from state. Programmatic goTo redraws without a user event/history write.

## Keyboard, accessibility and interaction

- Page controls are genuine anchors; the active page has aria-current=page. Out-of-range previous/next are labelled disabled spans.

- Native keyboard anchor/select activation remains available, with a live exact range.

- Reduced motion removes number-flip choreography while preserving page/size.

- Distinct URL parameters avoid collisions between instances and actual browser navigation.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Check empty and multi-page lists, page bounds, modified links, page-size anchoring, URL/history restoration, event source and reduced motion using the retained test.

### Common integration failures

- If initial page appears different, inspect URL query or chapter-page fragment restoration and current dataset bounds.
- If page size changes jump unexpectedly, check the previous first item index and new size; this is intentional retention behavior.
- If items throws, provide an array; use normalized title/series strings.
- goTo is silent and does not update history; call application router explicitly if that is needed.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`printer-ledger.webp`](printer-ledger.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-chapter-pagination`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./chapter-pagination --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
