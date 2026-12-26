# Manga Glossary

**Koma Press UI · component 57 · `<koma-manga-glossary>`**

Manga Glossary filters an authored editorial dictionary and real letter-group fragment links. The source keeps native term/definition semantics and does not invent or fetch definitions. All query words must match within a single existing entry.

[Standalone demonstration](index.html) · [Runtime module](manga-glossary.js) · [Component stylesheet](manga-glossary.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use koma-manga-glossary with hidden search form[role=search], input[type=search], data-clear, role=status, nav, data-empty, .manga-glossary-definitions, sections[data-letter][id] and each entry dl > div. Initial markup remains readable without JS.

```html
<link rel="stylesheet" href="./manga-glossary.css">
<script type="module" src="./manga-glossary.js"></script>
```

The shipped host includes substantial labelled content. Copy the complete `<koma-manga-glossary>` section from [index.html](index.html), including every required descendant, rather than treating the host as a self-rendering widget. The example contains 4035 characters of actual markup; keeping it with the canonical demo avoids a second incomplete copy.

The exported mountMangaGlossary(root) supports alternative matching markup. A WeakSet prevents duplicate mount. Its normalization case-folds and strips Unicode combining marks; entry text is collected from each row’s direct children at initialization.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountMangaGlossary(root) | Returns false for invalid/already-mounted root, true on successful initialization. |
| koma-manga-glossary | Custom element schedules mount in connected microtask if still connected. |
| Search behavior | All normalized whitespace-delimited query words must occur in the same normalized entry; empty shows full authored dictionary. |
| Letter links | Actual fragment href mapping; hide groups with no matching entries. |
| Custom events | None; native search field, clear and real anchors own behavior. |

Consumer example (after the delivered script has initialized the component):

```js
const glossary=document.querySelector('koma-manga-glossary');
const search=glossary.querySelector('input[type=search]');
search.addEventListener('input',()=>console.log(search.value));
```

## State and visual choreography

Render compares every authored entry with every query word, hides unmatched rows and empty letter sections, hides corresponding known letter links, and updates exact result count and no-match state. The definition scroll area resets to top on filter changes.

Clear or Escape when nonempty resets query, restores all entries and focuses field. Selecting a visible mapped anchor preserves actual fragment navigation and schedules focus to the section’s heading. No text injection, remote lookup or custom router is used.

## Keyboard, accessibility and interaction

- Native term/definition markup and fragment anchors remain meaningful even without JavaScript.

- Search label and polite result count announce actual matches.

- Clear/Escape restore focus; letter activation focuses group heading (retain focusable heading markup).

- Reduced motion suppresses paper-tab transition without changing filtering.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks real entry filtering, multi-word/accent matching, no-match, clear/Escape, letter fragment/focus and responsive behavior.

### Common integration failures

- If mount false, inspect every required descendant and whether root already mounted.
- If a term does not match, test all query words within one entry; normalization is case/accent-insensitive, not fuzzy search.
- If a newly inserted entry never appears, current code collects rows once at mount; adapt data lifecycle before dynamic content usage.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`ink-lexicon.webp`](ink-lexicon.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-manga-glossary`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./manga-glossary --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
