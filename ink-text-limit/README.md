# Ink Text Limit

**Koma Press UI · component 33 · `[data-ink]`**

Ink Text Limit is a real UTF-8 byte-bounded export label form. It distinguishes storage bytes from rendered characters and retains exact entered text without silent truncation. Confirmation is local, not actual file export.

[Standalone demonstration](index.html) · [Runtime module](ink-text-limit.js) · [Component stylesheet](ink-text-limit.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The export mountInkTextLimit(form) auto-mounts data-ink roots. Form must have named label field, #byte-count, data-result and native data-clear button. Keep native required/label markup.

```html
<link rel="stylesheet" href="./ink-text-limit.css">
<script type="module" src="./ink-text-limit.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-ink>
  <label for="export-label">Export label</label>
  <input id="export-label" name="label" type="text" required aria-describedby="byte-count byte-help" autocomplete="off">
  <p class="counter" id="byte-count" role="status">0 / 24 bytes</p>
  <p id="byte-help">UTF-8 uses one byte for each ASCII character, three for a character like 紙, and four for many emoji. A visible symbol can combine several characters.</p>
  <div class="actions"><button type="submit">Set export label</button><button type="button" data-clear>Clear</button></div>
  <p data-result role="status" class="result"></p>
</form>
```

The byte boundary is fixed at 24; use countBytes for same calculation and retain native validation before FormData. The mount function assumes complete form and is not idempotence-guarded.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| BYTE_LIMIT / countBytes(value) | 24 bytes; TextEncoder encoded byte length, not characters. |
| mountInkTextLimit(form) | Attaches input/invalid/clear/submit handlers. |
| Native label field | Exact raw text; above 24 sets custom validity, within limit clears it; required stays native. |
| Custom events | None; submit is prevented and local result reads FormData. |

Consumer example (after the delivered script has initialized the component):

```js
import {countBytes,BYTE_LIMIT} from './ink-text-limit.js';
const label='Local proof';
console.log(countBytes(label),countBytes(label)<=BYTE_LIMIT);
```

## State and visual choreography

Native input computes count/overage, updates data-over, native custom validity and aria-invalid, and clears old confirmation after edits. The source never trims or truncates entered text.

Clear empties actual field and refocuses it. Submit is intercepted, updates count and calls reportValidity; if valid, reads exact FormData label and writes literal confirmation. No network/download action occurs.

## Keyboard, accessibility and interaction

- Native field accepts keyboard and multibyte text without forced truncation.

- Count/overage plus specific validity communicates state independently of color.

- Clear restores focus; native invalid attempt sets aria-invalid.

- Byte threshold differs from visible character count for accented or joined Unicode.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks exact 24-byte acceptance, 25-byte rejection, multibyte data, literal FormData, clear/focus and local result.

### Common integration failures

- If byte count differs from string.length, use countBytes.
- If empty fails despite zero bytes, inspect required.
- Avoid duplicate mounting because the automatic scan already initializes existing data-ink forms.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`label-press.webp`](label-press.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-text-limit`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-text-limit --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
