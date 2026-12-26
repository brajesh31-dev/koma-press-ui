# Ink Address

**Koma Press UI · component 24 · `<koma-ink-address>`**

Ink Address is a six-digit fictional pickup reference input. One native text field drives six decorative ink marks; the actual typed string retains leading zeros, selection, mobile numeric keyboard and normal form interoperability. It is not an OTP verification or address lookup service.

[Standalone demonstration](index.html) · [Runtime module](ink-address.js) · [Component stylesheet](ink-address.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Copy the labelled named input type=text, native six-digit pattern and appropriate inputmode, six .ink-marks i nodes, and data-error. Use a real form and unique input ID. Do not replace the text field with six disconnected digit boxes.

```html
<link rel="stylesheet" href="./ink-address.css">
<script type="module" src="./ink-address.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-address>
      <label for="pickup-reference">Pickup reference</label>
      <div class="ink-entry">
        <div class="ink-marks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <input type="text" name="pickup-reference" id="pickup-reference" inputmode="numeric" autocomplete="off" spellcheck="false" pattern="[0-9]{6}" required aria-describedby="pickup-hint pickup-error">
      </div>
      <p id="pickup-hint">Six digits, including any leading zero. Try 031826.</p>
      <p id="pickup-error" data-error role="status" hidden></p>
    </koma-ink-address>
```

The runtime normalizes compatibility characters (NFKC) and removes whitespace/ASCII hyphens from input or paste. It deliberately leaves other characters and excess digits visible so native pattern validation rejects them. Read the actual field string and validity rather than coercing to number.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.value` | Read-only current normalized text string, fallback empty. |
| `.valid` | Read-only actual input.validity.valid, false before initialization. |
| Native input value | Pattern and required attributes in demo own six-digit validation; leading zeros retained. |
| Custom events | No custom reference/verification event. Use normal form processing. |

Consumer example (after the delivered script has initialized the component):

```js
const address = document.querySelector('koma-ink-address');
console.log(address.value, address.valid); // fictional reference only
```

## State and visual choreography

After input (excluding ongoing composition), the component normalizes actual text while preserving the logical selection positions computed from normalized prefixes. On paste it intercepts only when normalization changes the clipboard text, replaces the selected range, then dispatches a native input event. Compositionend synchronizes afterward.

Each decorative mark toggles data-inked if its corresponding char is ASCII digit; the marks do not replace the field. Error visibility begins after blur with nonempty text or native invalid attempt and then reflects actual validity. Reset schedules a refresh and clears the attempted error state.

## Keyboard, accessibility and interaction

- Native single input supports editing, selection, paste, deletion and mobile keyboard.

- Harmless separators normalize without silently stripping arbitrary invalid characters.

- Named field, native pattern, aria-invalid and error text communicate exact validity.

- Reduced motion removes mark transition, not input normalization or form behavior.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks leading zeros, separator/compatibility paste and selection, invalid/excess text, native FormData, reset and reduced motion.

### Common integration failures

- If valid is true for invalid strings, inspect the required/pattern markup; .valid directly reflects native validity.
- If a code loses leading zero, do not convert this field value to number in the host.
- If the marks do not fill, retain six .ink-marks i nodes and actual text field.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`pickup-post.webp`](pickup-post.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-address`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-address --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
