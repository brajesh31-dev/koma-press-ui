# Inline Validation Summary

**Koma Press UI · component 50 · `<koma-inline-validation-summary>`**

Inline Validation Summary aligns a local intake form’s exact inline errors and linked summary. It distinguishes not-yet-checked form from invalid or valid reviewed form. Valid feedback explicitly says nothing was sent.

[Standalone demonstration](index.html) · [Runtime module](inline-validation-summary.js) · [Component stylesheet](inline-validation-summary.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use form, data-summary with ul, status, input[data-error] fields and matching unique error IDs. Keep the demo novalidate form so deliberate submit reaches the component’s own review; field native constraints and labelled IDs are authoritative.

```html
<link rel="stylesheet" href="./inline-validation-summary.css">
<script type="module" src="./inline-validation-summary.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-inline-validation-summary>
      <form novalidate>
        <section class="validation-summary" data-summary hidden aria-labelledby="intake-summary-heading" tabindex="-1">
          <h2 id="intake-summary-heading">Check these fields</h2>
          <ul></ul>
        </section>
        <div class="validation-fields">
          <label for="intake-title">Edition title <span>Required</span></label>
          <input id="intake-title" name="title" required maxlength="80" data-error="intake-title-error">
          <p id="intake-title-error" class="field-error" hidden></p>
          <label for="intake-email">Contact email <span>Required</span></label>
          <input id="intake-email" name="email" type="email" required autocomplete="email" data-error="intake-email-error">
          <p id="intake-email-error" class="field-error" hidden></p>
        </div>
        <div class="validation-actions">
          <button type="submit" disabled>Check intake</button><button type="reset">Reset</button>
        </div>
        <p data-status role="status" class="validation-status"></p>
      </form>
    </koma-inline-validation-summary>
```

The source is specialized to title and contact email. It rejects whitespace-only title and reports missing/malformed email, using native validation message for other invalidity. Keep summary focusable and native input IDs unique.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| data-error | Each input points to actual inline message ID; CSS.escape resolves local error node. |
| Submit review | Prevents actual submit, enables checked state, renders and focuses summary if errors. |
| Summary links | Actual matching field id stored on generated link; click prevents fragment navigation and focuses field. |
| Public custom API/events | None; native form inputs and visible validation/status own state. |

Consumer example (after the delivered script has initialized the component):

```js
const summary=document.querySelector('koma-inline-validation-summary');
const form=summary.querySelector('form');
console.log(Object.fromEntries(new FormData(form)));
```

## State and visual choreography

Before first Check intake, messages are withheld. Submit sets checked and computes actual messages for each data-error input. Same message text populates both inline element and generated linked summary item. Existing aria-describedby IDs are preserved except the dynamically added error description when resolved.

After a check, native input redraws live summary without moving focus. Summary selected link focuses the exact field without hash change. Reset defers until native fields restore, sets checked false and clears messages. A valid review reports local validity only.

## Keyboard, accessibility and interaction

- Keep native labels, required/type email constraints, unique ids and focusable summary.

- Summary links and inline messages match; aria-invalid/aria-describedby identify real field errors.

- First deliberate invalid review focuses summary; editing afterward does not steal focus.

- Valid feedback does not imply routing, storage or submission.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers blank/whitespace title, missing/invalid email, matching inline/summary, no hash change, focus, live corrections, reset and valid local status.

### Common integration failures

- If submit is blocked before summary displays, preserve demo novalidate and actual review button setup.
- If link fails, ensure field id matches generated data-field/error mapping.
- Additional generic fields may receive specialized missing/type messages; adapt message mapping when changing form structure.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proofreader-marks.webp`](proofreader-marks.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-inline-validation-summary`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./inline-validation-summary --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
