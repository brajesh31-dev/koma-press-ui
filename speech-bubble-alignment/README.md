# Speech Bubble Alignment

**Koma Press UI · component 37 · `<koma-speech-bubble-alignment>`**

Speech Bubble Alignment is a native alignment-radio group for reading preview. It sets actual data-alignment so CSS aligns paragraphs instead of a cosmetic selection unrelated to text.

[Standalone demonstration](index.html) · [Runtime module](speech-bubble-alignment.js) · [Component stylesheet](speech-bubble-alignment.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Place native radios named alignment, data-preview and enclosing form. Keep left/center/right label/value triples from demo; checked default controls native reset.

```html
<link rel="stylesheet" href="./speech-bubble-alignment.css">
<script type="module" src="./speech-bubble-alignment.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-speech-bubble-alignment>
      <div class="alignment-controls">
        <fieldset>
          <legend>Text alignment</legend>
          <div class="alignment-options">
            <label><input type="radio" name="alignment" value="left" checked><span>Left</span></label>
            <label><input type="radio" name="alignment" value="center"><span>Center</span></label>
            <label><input type="radio" name="alignment" value="right"><span>Right</span></label>
          </div>
        </fieldset>
        <button type="reset">Reset</button>
      </div>
      <section class="alignment-panel" aria-label="Speech bubble preview">
        <img src="midnight-dialogue.webp" width="930" height="620" alt="">
        <div class="alignment-bubble" data-preview data-alignment="left">
          <p>The last train left an hour ago.</p>
          <p>If we start walking now, we’ll reach the river before sunrise.</p>
        </div>
      </section>
    </koma-speech-bubble-alignment>
```

Use selected native radio value or form data. No value setter or custom event; update real native radio and preserve default.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .value | Read-only checked alignment value or empty string. |
| Native alignment field | Left/center/right strings under alignment name. |
| data-alignment | Derived preview state on connection, native change and reset. |
| Custom events | None; listen to native change. |

Consumer example (after the delivered script has initialized the component):

```js
const alignment=document.querySelector('koma-speech-bubble-alignment');
alignment.addEventListener('change',()=>console.log(alignment.value));
```

## State and visual choreography

The change listener recognizes only input[type=radio][name=alignment] and updates preview dataset. CSS aligns actual paragraphs. Reset defers refresh until native defaults restore; aborted listeners prevent stale updates after removal.

Getter queries actual checked input, no parallel cache. Settings apply to designated preview only. Sample left default can be changed by host authored checked state.

## Keyboard, accessibility and interaction

- Native labelled radios support keyboard/touch.

- Keep group semantics and exact field name.

- Text remains literal; alignment affects presentation only.

- Reset restores authored default, not a hardcoded choice.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained browser test checks native radio/FormData, computed paragraph alignment, reset and keyboard/mobile.

### Common integration failures

- If preview does not update, check data-preview and CSS selectors.
- If FormData empty, inspect checked radio/name.
- Value is read-only; use native controls for writes.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`midnight-dialogue.webp`](midnight-dialogue.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-speech-bubble-alignment`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./speech-bubble-alignment --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
