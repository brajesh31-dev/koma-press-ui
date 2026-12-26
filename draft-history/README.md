# Draft History

**Koma Press UI · component 44 · `<koma-draft-history>`**

Draft History is explicit local version stack for working text. Save snapshots, restore prior text exactly, undo latest restore before typing. No autosave, storage or network persistence.

[Standalone demonstration](index.html) · [Runtime module](draft-history.js) · [Component stylesheet](draft-history.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Host builds own textarea, save/undo controls, status and proof list. Programmatic draft/snapshot operations use generated timestamps. No external backend.

```html
<link rel="stylesheet" href="./draft-history.css">
<script type="module" src="./draft-history.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-draft-history>
  <noscript>Enable JavaScript to edit draft text and manage snapshots.</noscript>
 </koma-draft-history>
```

Bounded 12 most-recent-first snapshots, 4,000 UTF-16 code-unit limit. Line endings normalize LF. Labels trimmed/capped 80 with numbered default. Use fictional text, not secrets.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .draft | Read/write string normalized LF; changed assignment clears restore undo. |
| .snapshots | Copied {id,label,createdAt,text} array. |
| .save(label?) | Returns copied numeric id/ISO timestamp/exact text or null for blank/oversized/duplicate-most-recent/full. |
| .restore(id) | Strict numeric matching; captures previous draft for undo; false unknown/same text. |
| .undo() | Restore prior draft once, false unavailable. |
| koma-draft-history | Bubbling composed {action,id,count} UI save/restore/undo only; undo id null; no draft text/event for API. |

Consumer example (after the delivered script has initialized the component):

```js
const history=document.querySelector('koma-draft-history');
history.draft='First fictional proof';
const saved=history.save('Proof A');
history.draft='Revised proof';if(saved){history.restore(saved.id);history.undo();}
```

## State and visual choreography

Save validates draft, denies duplicate-most-recent, stores new numeric id and ISO time with exact text. Visual list is rebuilt most-recent-first with human-friendly timestamp and Restore controls; event never contains draft text.

Restore different saved text captures former working draft, updates editor. Undo returns exact prior value once, while typing or changed assignment clears undo. Motion marker follows real action rather than inventing history.

## Keyboard, accessibility and interaction

- Native textarea/button labels identify editing and operations.

- UI save focuses textarea; restore focuses Undo; undo returns editor; status describes action.

- Invalid/duplicate/full save unavailable.

- Reduced motion affects proof movement, not exact stored text.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test exercises exact snapshot/time, copy isolation, limits, restore/undo, event detail and focus/reduced motion.

### Common integration failures

- If save null check emptiness/UTF-16 length/duplicate-most-recent/capacity.
- Pass numeric snapshot id, not label/string.
- Typing invalidates previous-restore undo intentionally.
- Durable history requires separate application persistence.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`editing-desk.webp`](editing-desk.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-draft-history`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./draft-history --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
