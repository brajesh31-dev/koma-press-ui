# Proof Wizard

**Koma Press UI · component 22 · `<koma-proof-wizard>`**

Proof Wizard is a three-step native form review where each step validates actual form fields and preserves them while hidden. It guides a fictional printing brief toward a local review rather than performing an order or sending information to a backend.

[Standalone demonstration](index.html) · [Runtime module](proof-wizard.js) · [Component stylesheet](proof-wizard.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use a surrounding form, three data-step sections, .wizard-steps li markers, data-back/data-next buttons, a focusable h2 per step, and data-review fields corresponding to title, stock and copies. The demo form is novalidate so active-step logic owns reportValidity.

```html
<link rel="stylesheet" href="./proof-wizard.css">
<script type="module" src="./proof-wizard.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-proof-wizard>
        <ol class="wizard-steps" aria-label="Proof steps">
          <li aria-current="step">Edition</li><li>Stock</li><li>Review</li>
        </ol>
        <section data-step aria-labelledby="edition-heading">
          <h2 id="edition-heading" tabindex="-1">Name the edition</h2>
          <label for="proof-title">Edition title</label>
          <input id="proof-title" name="title" required maxlength="80" autocomplete="off">
        </section>
        <section data-step aria-labelledby="stock-heading" hidden>
          <h2 id="stock-heading" tabindex="-1">Set the print specs</h2>
          <label for="proof-stock">Paper stock</label>
          <select id="proof-stock" name="stock" required>
            <option value="">Choose a stock</option><option value="ivory">Ivory uncoated</option><option value="newsprint">Warm newsprint</option><option value="vellum">Translucent vellum</option>
          </select>
          <label for="proof-copies">Proof copies (1–20)</label>
          <input id="proof-copies" name="copies" type="number" min="1" max="20" step="1" required inputmode="numeric">
        </section>
        <section data-step aria-labelledby="review-heading" hidden>
          <h2 id="review-heading" tabindex="-1">Review the proof ticket</h2>
          <dl class="wizard-review">
            <dt>Edition</dt><dd data-review="title"></dd>
            <dt>Stock</dt><dd data-review="stock"></dd>
            <dt>Copies</dt><dd data-review="copies"></dd>
          </dl>
          <p class="wizard-note">This ticket is a preview. Nothing is sent.</p>
        </section>
        <div class="wizard-nav">
          <button type="button" data-back hidden>← Back</button>
          <button type="button" data-next>Next →</button>
        </div>
      </koma-proof-wizard>
```

The current code is specifically configured for three steps, with named title/stock/copies fields. Do not add/remove steps or rename title/stock without updating the implementation. Use the actual native select options and number constraints from the demo.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Native form values | title string, stock selected value (sample ivory/newsprint/vellum), copies whole-number string 1–20 per demo constraints. |
| Step controls | Next/submit/Enter on an input attempts active-step native reportValidity; title additionally rejects whitespace-only content. |
| Back and reset | Back returns to prior step; reset clears title custom validity and restores first step. |
| Public custom API/events | No public step setter or custom completion event; read native form data and use the real controls. |

Consumer example (after the delivered script has initialized the component):

```js
const wizard = document.querySelector('koma-proof-wizard');
const form = wizard.closest('form');
console.log(Object.fromEntries(new FormData(form))); // only read after reviewing valid inputs
```

## State and visual choreography

The wizard initially exposes the current step and sets exactly one aria-current=step marker. Next walks active input/select controls and calls reportValidity; the first invalid field prevents advancement. A title containing only whitespace gets custom validity, cleared on subsequent editing.

Back only changes visibility, not field identities. Final review reads actual FormData and writes literal values, substituting the stock option’s display label for readability. The last step hides Next and a submit does nothing further. Native form reset returns to first step after reset and clears title custom validity.

## Keyboard, accessibility and interaction

- Each step heading needs to be focusable, as the component focuses it when changing step.

- Native labels/input validity remain authoritative; aria-current marks the real step.

- Back retains previous field content rather than replacing inputs. Enter on composing input does not advance.

- Review describes locally supplied form data only; no checkout progress or submission success is announced.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers step progression from actual valid inputs, invalid blocking, back retention, review exact data, native reset, focus and responsive behavior.

### Common integration failures

- If nothing advances, verify there are exactly three data-step sections and required back/next/form.
- If review fails, check each data-review name matches an existing form field, especially stock selectedOptions.
- If whitespace title blocks advancement, enter a meaningful title and allow input to clear its custom validity.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proof-station.webp`](proof-station.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-proof-wizard`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./proof-wizard --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
