# Ink Tag Input

**Koma Press UI · component 23 · `<koma-ink-tag-input>`**

Ink Tag Input is a real local token field: the filing case contains accepted distinct labels, while the uncommitted text input remains separate. Each filed tag contributes one native hidden input; therefore FormData reflects the exact accepted set rather than the visible draft.

[Standalone demonstration](index.html) · [Runtime module](ink-tag-input.js) · [Component stylesheet](ink-tag-input.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The custom element generates its input/list/status and hidden native fields. Mount inside a form for native serialization and reset. Configure limits and initial tags before first connection, because only name is observed afterward.

```html
<link rel="stylesheet" href="./ink-tag-input.css">
<script type="module" src="./ink-tag-input.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-tag-input name="tag" max-tags="6" max-length="24" initial-tags="Printer’s Proof, Issue 04"></koma-ink-tag-input>
```

Labels normalize NFC, trim whitespace and collapse runs to a single space. Duplicates compare lowercase, preserving original display case; length uses grapheme clusters where supported. Commas are entry delimiters and cannot belong to filed labels.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `max-tags` / `max-length` | Positive integers ≤100 and ≤250 respectively, defaults 6 and 24; first-connection configuration. |
| `initial-tags` | Comma-separated initial labels normalized, deduplicated, filtered by length and capped to max-tags. |
| `name` | Native hidden input name, default tag; observed and updates existing fields. |
| `.tags` | Copied accepted label strings in entry order. |
| `.add(value)` / `.remove(value)` / `.clear()` | Return true for successful mutation, false for invalid/no-op; add before connection throws. remove normalizes/case-folds requested value. |
| `koma-tags-change` | Bubbling {action,value,tags}, action add/remove/clear; clear value null. API mutations emit too; form reset silent. |

Consumer example (after the delivered script has initialized the component):

```js
const tags = document.querySelector('koma-ink-tag-input');
tags.addEventListener('koma-tags-change', ({detail}) => console.log(detail.tags));
tags.add('Proof review');
console.log(new FormData(tags.closest('form')).getAll(tags.getAttribute('name') || 'tag'));
```

## State and visual choreography

Filing accepts normalized text only when nonempty, comma-free, within grapheme length, unique and below capacity. On failed filing the draft remains in place and status explains the exact reason. On success, one new token gets a stable internal id; the brass eyelet animation appears only on that new list item.

Hidden fields are rebuilt from accepted tags after every actual mutation or name change. Removing a focused chip returns focus to an adjacent chip or the input. Backspace on empty removes the last tag; clearing via the button returns focus to entry. Native form reset restores validated initial tags without emitting a user change.

## Keyboard, accessibility and interaction

- Enter or comma commits from focused entry, except during composition; the File label button is a native alternate.

- Each chip has a named Remove button and live status reports actual acceptance/rejection.

- Unfiled draft never contributes to FormData. A full case rejects new tags without erasing text.

- Reduced motion removes settle/eyelet choreography while field values remain exact.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Inspect retained test for normalization, duplicates, limits, exact hidden fields/name changes, keyboard deletion, focus, reset and actual mutation events.

### Common integration failures

- If add throws, connect and register the element first.
- If a seemingly unique tag is rejected, compare normalized NFC, collapsed whitespace and case-insensitive spelling.
- If FormData misses draft text, file the tag first; only accepted tags serialize.
- Changing max-tags or max-length after connection does not update the fixed configured bounds.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`filing-labels.webp`](filing-labels.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-tag-input`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-tag-input --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
