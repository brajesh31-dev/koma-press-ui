# Paper Bookmark

**Koma Press UI · component 05 · `<koma-paper-bookmark>`**

Paper Bookmark provides a real reversible saved state for one item, rendered as a paper marker on an illustrated cover. It is native-button backed rather than an image-only affordance, and can optionally store one Boolean in localStorage without implementing a bookmark service.

[Standalone demonstration](index.html) · [Runtime module](paper-bookmark.js) · [Component stylesheet](paper-bookmark.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The host creates its own button on first connection. Its decorative glyph and stable Bookmark label reflect the data; the surrounding demo supplies the original cover.

```html
<link rel="stylesheet" href="./paper-bookmark.css">
<script type="module" src="./paper-bookmark.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-paper-bookmark item-id="last-train-home" item-label="Last Train Home" storage-key="koma.demo.bookmark.last-train">
        <noscript>Enable JavaScript to use the bookmark demo.</noscript>
      </koma-paper-bookmark>
```

Use distinct item identifiers and storage keys when multiple bookmarks share an origin. Omit storage-key for in-memory/application-owned persistence. Initial storage read can override declared saved state; programmatic saved assignment is intentionally independent of localStorage writes.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `saved` / `.saved` | Reflected Boolean attribute/property; silent writes repaint aria-pressed. |
| `disabled` | Attribute disables the real button. |
| `item-label` / `item-id` | Label supplies stable accessible name; id is event data. Label is observed; id is read at activation. |
| `storage-key` | Optional origin-local key read at first connection and used for actual user toggles. |
| `.persistent` | Read-only last confirmed storage operation result; false for memory-only/failed writes. |
| `koma-bookmark` | Bubbling, composed detail `{id,saved,persistent}` on each successful user toggle. |

Consumer example (after the element connects and the module has registered its definition):

```js
const bookmark = document.querySelector('koma-paper-bookmark');
bookmark.saved = true; // reflects state, no user event
bookmark.addEventListener('koma-bookmark', ({detail}) => console.log(detail.id, detail.saved));
```

## State and visual choreography

First connection creates one native button, reads a stored true/false when configured, attempts to confirm writability of exactly that key, then paints the current state. Reconnection does not duplicate the button or reread storage after the first initialization.

User activation toggles the reflected Boolean and tries to persist that new value when configured; storage failure is caught and does not cancel the bookmark. The paper-tab visual follows the actual reflected state and can reverse midway without accumulating animations. The event carries the actual persistent outcome so a consumer can distinguish saved-in-memory from saved-in-storage.

## Keyboard, accessibility and interaction

- Pointer, touch, Space and Enter use the same real button.

- The stable accessible Bookmark label remains unchanged; aria-pressed communicates the saved value.

- Disabled uses the native button disabled property, not only a lower opacity.

- The reduced-motion stylesheet removes transition travel, without changing saved state.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Inspect the provided test for actual toggle, disabled behavior, stored state and storage-denial handling.
- Check keyboard/touch toggles yield one event and reflect exact id/saved/persistent; ensure original image remains decorative.

### Common integration failures

- If a declared saved state changes on first render, inspect the unique optional localStorage key and its existing Boolean.
- If persistent is false, localStorage may be absent or blocked; continue using in-memory state or own persistence.
- Direct .saved assignment deliberately does not emit a bookmark event or write localStorage; do not treat it as a user activation.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`rooftop-cover.webp`](rooftop-cover.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-paper-bookmark`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./paper-bookmark --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
