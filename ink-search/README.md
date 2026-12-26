# Ink Search

**Koma Press UI · component 04 · `<koma-ink-search>`**

Ink Search is an application-supplied catalogue search with a native modal dialogue and active-option navigation. The railway archive illustration establishes the editorial setting; search results derive from the real local records and selecting a card transfers the record object to the consumer rather than performing artificial routing.

[Standalone demonstration](index.html) · [Runtime module](ink-search.js) · [Component stylesheet](ink-search.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The element builds its own contained light-DOM interface and resolves its original illustration relative to the module. It does not require authored result markup. Supply records with unique, nonempty ids and titles; the component stringifies its supported fields, not arbitrary object keys.

```html
<link rel="stylesheet" href="./ink-search.css">
<script type="module" src="./ink-search.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-search></koma-ink-search>
```

Set entries before opening or replace them while open. The local matcher case-folds, normalizes to NFD and removes combining marks; all whitespace-separated query words must occur somewhere in the concatenated supported fields. Ordering remains input order.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.entries` | Copied normalized records with id, title, type, description, keywords; setter rejects nonarray, nonobject record, empty id/title or duplicate id. |
| `.open()` | Returns false unless connected with closed initialized dialog; resets query, renders hits, opens modal and focuses input. |
| `.close()` | Returns false when already closed, otherwise dismisses and returns true. |
| `koma-search-select` | Bubbling event detail is the selected normalized record (id/title/type/description/keywords), not an index or navigation result. |

Consumer example (after the element connects and the module has registered its definition):

```js
const search = document.querySelector('koma-ink-search');
search.entries = [{id:'proof-a', title:'Café proof', type:'Chapter', description:'First archive card', keywords:'rain'}];
search.addEventListener('koma-search-select', ({detail}) => console.log(detail.id));
search.open();
```

## State and visual choreography

An empty query returns the complete local index. The search input remains focused while results update. Rendering creates literal text nodes, gives every option a generated per-instance ID and sets the active option through aria-activedescendant; a no-match query hides the options and clears active state.

The list count, output card title and dialogue lifecycle have separate roles. Choosing a hit changes the selected-record text, closes the modal and emits the normalized record. Closing without a choice does not select or navigate. The current component does not fetch, rank, fuzzy-match or perform remote catalogue search.

## Keyboard, accessibility and interaction

- Find a card opens the modal; Ctrl/Cmd+K is handled only when keyboard events originate within the widget.

- ArrowUp/Down cycle active hits, Enter selects, and Escape/backdrop/close dismiss. IME composition is ignored for Enter handling.

- Native dialog modal semantics and focus restoration protect context; pointer selection prevents mouse focus loss before selection.

- Labels, result count, active option and selected-record status are readable without the decorative original image. Reduced motion removes the opening slip effect.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Exercise accent-insensitive and multi-word matching, no-match state, active-option keyboard wrap, selection payload and focus restoration.
- Review the local test for pointer/touch and viewport checks; verify external routing is not implied.

### Common integration failures

- If a setter throws, ensure each record has a unique id and nonblank title, rather than supplying primitive strings.
- If no cards match, try one unaccented word; every token must match, and unsupported fields are ignored.
- If open() returns false, confirm the element is connected and module registered; a global Ctrl+K shortcut requires application ownership.
- Do not assume emitted detail navigates; use its id in the host’s own router or consumer.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`railway-index.webp`](railway-index.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-search`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-search --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
