# Print Time Estimate

**Koma Press UI · component 49 · `[data-print-estimate]`**

Print Time Estimate is an exact local arithmetic preview of uninterrupted press duration using pages per copy × copies ÷ pages per minute. It provides decimal or reduced fractional minutes rather than rounding a real nonterminating result. This is not a booking, production quote or machine forecast.

[Standalone demonstration](index.html) · [Runtime module](print-time-estimate.js) · [Component stylesheet](print-time-estimate.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountPrintEstimate(form) expects named pages/copies/rate inputs and output inside data-print-estimate. Existing forms auto-mount. Keep native number constraints for positive whole page/copy values and positive rate.

```html
<link rel="stylesheet" href="./print-time-estimate.css">
<script type="module" src="./print-time-estimate.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-print-estimate aria-describedby="print-formula">
      <p id="print-formula">Pages × copies ÷ pages printed per minute.</p>
      <div class="fields">
        <label for="pages">Pages per copy
          <input id="pages" name="pages" type="number" min="1" max="9007199254740991" step="1" value="24" required>
        </label>
        <label for="copies">Copies
          <input id="copies" name="copies" type="number" min="1" max="9007199254740991" step="1" value="50" required>
        </label>
        <label for="rate">Pages printed per minute
          <input id="rate" name="rate" type="number" min="0" step="any" value="120" required>
        </label>
      </div>
      <div class="actions">
        <button type="submit">Estimate print time</button>
        <button type="reset">Reset</button>
      </div>
      <output for="pages copies rate">Enter a print run to estimate its duration.</output>
      <p class="estimate-note">Steady-rate printing only. Setup, interruptions, and drying are not included.</p>
    </form>
```

Call estimateMinutes with safe positive integers and a positive rate string. Parser accepts bounded decimal/scientific notation (≤128 characters, exponent magnitude ≤512), rejects malformed grammar and nonfinite/zero numeric rate before exact arithmetic. String rate preserves source precision.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| estimateMinutes(pages,copies,rate) | Returns exact minute string or reduced fraction for nonterminating decimal; null for invalid. |
| mountPrintEstimate(form) | Attaches input/invalid/reset/submit and local output rendering. |
| Rate parser | Positive decimal/scientific string, finite Number check, no leading sign/whitespace grammar, bounded exponent; exact BigInt calculation after parsing. |
| Custom events | None; submit is prevented, output is local estimate. |

Consumer example (after the delivered script has initialized the component):

```js
import {estimateMinutes} from './print-time-estimate.js';
console.log(estimateMinutes(20,3,'12.5')); // 4.8
console.log(estimateMinutes(1,1,'3')); // 1/3
```

## State and visual choreography

The parser walks digits and optional decimal/exponent in one pass, rejects missing mantissa or exponent digits, and limits input/exponent. It converts decimal components into an exact BigInt numerator/denominator, multiplies by page and copy counts, and reduces with gcd.

A reduced denominator containing only factors 2 and 5 produces an exact terminating decimal. Otherwise output is numerator/denominator. The form clears previous estimates on edits/reset/invalid state and sets custom rate validity when the estimator rejects input. Successful submit displays pluralized minutes without performing external scheduling.

## Keyboard, accessibility and interaction

- Native number fields preserve labels, required/min/step validation and keyboard/touch.

- Exact output avoids claiming misleading rounded duration; fraction clarifies model precision.

- Validation guidance and reset clear stale estimate.

- The calculation assumes uninterrupted constant rate; use operational evidence for real durations.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers exact formula, decimal/fraction, invalid/excessive grammar, reset, native validation and desktop/narrow controls. This guide does not invoke npm or browser commands.

### Common integration failures

- If result null, check safe integer pages/copies and rate string grammar, positive finite value and size bounds.
- A fraction is intentional, not a formatting bug.
- If rate custom validity remains after programmatic edit, native input event clears it.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`press-roller.webp`](press-roller.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-print-time-estimate`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./print-time-estimate --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
