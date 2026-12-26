# Speech Note

**Koma Press UI · component 02 · `<koma-speech-note>`**

Speech Note is a reversible short-text proofing control: the editable speech balloon is backed by a native textarea/form, and a successful proof becomes a read-only text panel. It is not a message sender or storage service. The exact draft, character feedback and committed proof have distinct ownership.

[Standalone demonstration](index.html) · [Runtime module](speech-note.js) · [Component stylesheet](speech-note.css) · [Development manifest](package.json) · [Collection gallery](../index.html)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply the full existing form with textarea, bubble, proof paragraph, stamp, readout, status and controls. The script uses fixed descendants including `#count`, `.fill`, `.error`, `.commit`, `.clear`, `.undo`, and `.edit`. Native form semantics remain the host’s responsibility.

```html
<link rel="stylesheet" href="./speech-note.css">
<script type="module" src="./speech-note.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-speech-note limit="140"><form><div class="page"><img class="studio" src="ink-studio.webp" alt=""><span class="panel-no">B / 02</span><div class="bubble"><label for="dialogue">Dialogue</label><textarea id="dialogue" name="dialogue" rows="3" aria-describedby="count note-hint" placeholder="Write a line…">Some stories begin with a single line.</textarea><div class="meter"><div class="track" aria-hidden="true"><div class="fill"></div></div><output id="count" for="dialogue">0 / 140</output></div><p id="note-hint">Characters, not bytes. Nothing is sent.</p></div><div class="proof" hidden><span>PROOF / 01</span><p></p><button type="button" class="edit">Edit line</button></div><div class="stamp" aria-hidden="true">SET!</div></div>
<div class="bar"><div class="meta"><p class="status" role="status">Edit the speech bubble.</p><span class="error" role="alert"></span></div><div class="actions"><button type="button" class="clear">Clear</button><button type="button" class="undo" disabled>Undo clear</button><button type="submit" class="commit">Set proof</button></div></div></form></koma-speech-note>
```

Configure the host `limit` before connection. The count uses grapheme segmentation where available, not JavaScript string length; code-point fallback can count some visually joined characters differently. Editing, clearing and proofing preserve literal user text.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `limit` | Read on connection; number coerced and clamped 1–1000, fallback 140. |
| `.value` | Reads/writes textarea draft after initialization; setter clears undo, returns to edit mode and refreshes count/validity. |
| `.proof` | Last committed text, or null initially/reset; independent of draft while editing. |
| `.commit()` | Returns false for blank trimmed draft or above limit, otherwise shows proof and returns true. |
| `koma-note` | Bubbling `{value,count}` only when a successful proof differs from the previous committed text. |
| `countText(text)` export | Counts grapheme clusters via Intl.Segmenter when supported; otherwise Unicode code points. |

Consumer example (after the element connects and the module has registered its definition):

```js
const note = document.querySelector('koma-speech-note');
note.value = 'A new proof for the next chapter.';
note.addEventListener('koma-note', ({detail}) => console.log(detail.count));
note.commit(); // local proof; no network request
```

## State and visual choreography

Input computes the exact count, limits the percentage meter to 100%, sets the bubble invalid marker and textarea aria-invalid, and updates the actionable error text. The editor height follows actual scrollHeight bounded to 75–190 pixels rather than inventing a fixed speech bubble size.

Clear stores one prior draft as an undo buffer, returns to the editor and sets a visible message. Undo restores that prior draft only until the next input or direct value assignment. A valid commit writes textContent into the proof paragraph, hides the edit bubble and restarts the visual stamp; it focuses Edit rather than pretending any submission occurred.

## Keyboard, accessibility and interaction

- The native textarea and form submit path provide keyboard editing and proof activation.

- Invalid text remains visible; proof is disabled rather than truncating user input.

- Clear and Undo return focus to the textarea; Commit focuses Edit and Edit returns to the text field.

- The reduced-motion stylesheet removes the stamp choreography; the proof and exact text remain.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

This exact component folder has no independent verify.cjs. Use the root project test/workflow evidence and the explicit manual cases below; do not infer a component-local hosted pass from this guide.

- Manually test empty, whitespace-only, exact-limit and above-limit drafts; verify Unicode behavior and no input truncation.
- Exercise Clear/Undo, Edit, native reset, same-proof suppression and different-proof emission; inspect literal proof text and focus.

### Common integration failures

- If the count or controls fail, keep the exact required descendants from the demo and avoid duplicate #count IDs when adapting the markup.
- If a proof cannot be set, check both trimmed emptiness and the actual grapheme count against the configured limit.
- If proof does not match draft while editing, read .value for current draft and .proof for last successful commit.
- Do not interpret koma-note as submission confirmation; route the committed text only if your application explicitly implements that behavior.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`ink-studio.webp`](ink-studio.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-speech-note`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./speech-note --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
