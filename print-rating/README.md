# Print Rating

**Koma Press UI · component 21 · `<koma-print-rating>`**

Print Rating presents a five-choice native rating group as an illustrated printed scale. It is a simple semantic enhancement of ordinary radios rather than a star widget with an independent numeric state. The native checked radio is the application’s form value.

[Standalone demonstration](index.html) · [Runtime module](print-rating.js) · [Component stylesheet](print-rating.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Retain the five native rating radios in a shared form and one shared name; each has a visible accessible label. The sample output describes rating and the form reset button clears according to actual authored default.

```html
<link rel="stylesheet" href="./print-rating.css">
<script type="module" src="./print-rating.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-print-rating>
      <fieldset aria-describedby="rating-scale">
        <legend>How did the print land?</legend>
        <p id="rating-scale">1 = needs work · 5 = outstanding</p>
        <div class="rating-marks">
          <label><input type="radio" name="rating" value="1"><span>1</span></label>
          <label><input type="radio" name="rating" value="2"><span>2</span></label>
          <label><input type="radio" name="rating" value="3"><span>3</span></label>
          <label><input type="radio" name="rating" value="4"><span>4</span></label>
          <label><input type="radio" name="rating" value="5"><span>5</span></label>
        </div>
      </fieldset>
      <div class="rating-slip">
        <output aria-live="polite">No rating selected</output>
        <button type="reset">Clear rating</button>
      </div>
    </koma-print-rating>
```

Use initial checked markup when a nonempty default is appropriate; otherwise retain the sample empty start. No value setter or custom event is provided. Change the real native radio for application-controlled selection and use ordinary form change events.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.value` | Read-only string from the checked native radio, or empty string if none. |
| Native rating form field | The sample named rating carries strings 1–5 when selected; absent when no choice checked. |
| Native reset | Restores browser default checked state; output refreshes in microtask. |
| Custom events | None defined by current runtime; use native change. |

Consumer example (after the delivered script has initialized the component):

```js
const rating = document.querySelector('koma-print-rating');
rating.addEventListener('change', () => console.log(rating.value));
console.log(rating.value);
```

## State and visual choreography

Connection attaches a change listener to re-render output and an optional form reset listener. The getter queries checked radio directly, so the source does not hold a separate stars counter. The output describes Rated X of 5 or No rating selected.

Any initial checked native input remains the browser reset default. The illustrated card/selection styling follows ordinary radio state. Disconnection aborts listeners; no rating is submitted, persisted or transmitted by this enhancement.

## Keyboard, accessibility and interaction

- Pointer, touch, Tab/Space and arrow-radio behavior are native.

- Retain meaningful per-choice labels and a group label; output communicates exact rating independent of decoration.

- Native reset can restore a selected default; do not relabel it as guaranteed clear when a default is checked.

- Use form validation appropriate to the host if rating must be required.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- The retained standalone test checks exact radio/form value, empty selection and native reset, keyboard/device behavior and responsive source rendering.

### Common integration failures

- If value is empty, inspect checked radio state rather than assigning to read-only value.
- If reset restores a rating instead of clearing, check the original checked attribute; this is native behavior.
- If ratings in two widgets interfere, use separate group names or separate forms.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`reader-proof.webp`](reader-proof.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-print-rating`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./print-rating --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
