# Manga Character Counter

**Koma Press UI · component 48 · `[data-character-counter]`**

Manga Character Counter counts actual draft text across graphemes, word-like units and meaningful sentences. It supports an explicit fallback for environments without Intl.Segmenter. It is a local editorial measurement, not remote grammar analysis or user profiling.

[Standalone demonstration](index.html) · [Runtime module](manga-character-counter.js) · [Component stylesheet](manga-character-counter.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountCharacterCounter(root) expects textarea and output under data-character-counter. Initial matching roots auto-mount and new complete root can mount explicitly once. Native reset restores authored textarea default, empty in sample.

```html
<link rel="stylesheet" href="./manga-character-counter.css">
<script type="module" src="./manga-character-counter.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-character-counter>
      <div class="manuscript">
        <label for="draft">Manuscript draft</label>
        <textarea id="draft" name="draft" rows="8" aria-describedby="draft-method"></textarea>
        <output for="draft" aria-label="Draft counts">0 characters · 0 words · 0 sentences</output>
        <p id="draft-method">Counts include whitespace. Character counts use graphemes when supported, otherwise Unicode code points.</p>
        <button type="reset">Clear draft</button>
      </div>
      <figure>
        <img src="./proof-desk.webp" width="1024" height="1536" alt="Ink-stained hand marking a manuscript on a crowded desk">
        <figcaption>PROOF DESK / MARKUP STUDY</figcaption>
      </figure>
    </form>
```

Count function accepts text and useIntl flag; use false for deterministic fallback testing, but fallback is intentionally approximate. Characters include whitespace, word count uses meaningful language units, and sentence count excludes segments lacking letters/numbers/symbols.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| countDraft(text,useIntl=true) | Returns {characters,words,sentences}; Intl.Segmenter where available, fallback otherwise. |
| mountCharacterCounter(root) | Attaches textarea input and root reset, renders initial output; missing field/output no-op. |
| Fallback | Unicode code-point characters, regex word runs with apostrophes, sentence splits at .!? and common fullwidth punctuation. |
| Custom events | None; actual textarea value and output are native. |

Consumer example (after the delivered script has initialized the component):

```js
import {countDraft} from './manga-character-counter.js';
console.log(countDraft('A quiet morning. Two panels!'));
console.log(countDraft('A quiet morning.',false));
```

## State and visual choreography

Intl path iterates grapheme, word and sentence segmenters in platform locale. Word count retains isWordLike segments; meaningful sentence regex requires letter, number or symbol. Fallback uses Array.from code points, Unicode letter/number/mark runs with apostrophe continuation and terminal-punctuation split.

Every textarea input recomputes output text with pluralization, including whitespace in characters; reset defers render until actual native reset completion via requestAnimationFrame. The field content is neither altered nor transmitted.

## Keyboard, accessibility and interaction

- Native labelled textarea supports typing/paste/keyboard and reset.

- Output provides exact algorithmic counts in readable text.

- Do not equate grapheme count with byte, UTF-16 unit or storage limit.

- Fallback discrepancies in combining marks, abbreviations and languages needing word dictionaries are expected.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks segmentation and fallback, whitespace and meaningful sentence handling, actual editable field, keyboard/touch and reset at 930/390/320.

### Common integration failures

- If counts differ between systems, check Intl.Segmenter availability/locale and useIntl argument.
- If reset unexpectedly restores text, inspect authored textarea default.
- Avoid mounting same root repeatedly because code has no idempotence guard.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proof-desk.webp`](proof-desk.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-manga-character-counter`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./manga-character-counter --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
