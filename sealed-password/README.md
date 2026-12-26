# Sealed Password

**Koma Press UI · component 11 · `<koma-sealed-password>`**

Sealed Password is a native password field enhancement with a reversible wax-seal visibility control and grapheme-aware length validation. It changes actual input display type, not access rights, credential storage, authentication, strength or confidentiality guarantees. The application retains full ownership of sensitive credentials.

[Standalone demonstration](index.html) · [Runtime module](sealed-password.js) · [Component stylesheet](sealed-password.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply a normally labelled named native password input and native button[data-seal-toggle]. A stable button accessible name remains essential; optional data-seal-action, data-seal-rule and data-seal-count render visual guidance. Configure required if empty values must fail normal validation.

```html
<link rel="stylesheet" href="./sealed-password.css">
<script type="module" src="./sealed-password.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-sealed-password minimum="12">
<label for="sealed-passphrase">Demo passphrase</label>
<div class="sealed-field">
<input id="sealed-passphrase" type="password" name="passphrase" required autocomplete="new-password" spellcheck="false" autocapitalize="none" aria-describedby="sealed-rule" placeholder="Enter a sample phrase">
<button data-seal-toggle type="button" disabled aria-label="Show passphrase" aria-pressed="false" aria-controls="sealed-passphrase"><span class="seal-wax" aria-hidden="true"></span><span data-seal-action aria-hidden="true">Unseal</span></button>
</div>
<div class="sealed-meta" id="sealed-rule"><span data-seal-rule>At least 12 characters</span><span data-seal-count>0 characters</span></div>
</koma-sealed-password>
```

Set minimum before connection. The runtime uses the existing input object in text or password mode; it does not replace or copy the secret into event details. For runtime assignment without a native input event, call validate explicitly and allow native form validation in your host.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `minimum` | Integer 1–256, fallback 12; read on connection. |
| `.visible` | Read-only current display state. |
| `.setVisible(boolean)` | Returns false before input initialization; otherwise changes native input.type and returns true, preserving selection when supported. |
| `.validate()` | Marks validation attempted, refreshes native custom validity/inline state, returns native validity or false before initialization. |
| Native FormData | Input name and value are unchanged in either display mode. |
| Custom events | No password-value CustomEvent is defined. |

Consumer example (after the element connects and the module has registered its definition):

```js
const seal = document.querySelector('koma-sealed-password');
seal.setVisible(false); // reseal display; no secret is logged
const valid = seal.validate();
```

## State and visual choreography

Visibility change records the relevant selection before toggle focus interactions, then changes native type and restores selection. A subsequent animation-frame restore addresses a blurred mobile field and is cancelled if the field is refocused or edited. The data-unsealed marker, aria-pressed and Unseal/Reseal label correspond to actual type.

Validation counts grapheme clusters or code points fallback, adds custom validity for a nonempty short value, and leaves required emptiness to the native input. aria-invalid and data-short appear for invalid input only after an attempt. Reset clears the attempted state, reseals and updates guidance. Disconnection also reseals and clears pending restoration.

## Keyboard, accessibility and interaction

- Preserve normal input label, autocomplete/name/required as appropriate to the host form.

- The toggle is a native button with stable name and aria-pressed; selection restoration does not move focus deliberately.

- Length feedback and attempted-invalid state are visible/readable without interpreting wax-seal art.

- Do not test with real credentials; use fictional synthetic text only. Reduced motion affects the seal illustration, not input type.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Use the retained browser suite with synthetic input to inspect selection preservation, displayed type, exact FormData, minimum validity, reset, keyboard and reduced-motion behavior.

### Common integration failures

- If the component does not initialize, verify a named password input and matching native data-seal-toggle button exist before connection.
- If a programmatic .value change leaves stale validation, use validate or dispatch the normal input event in the host.
- If empty validates, check the native required attribute; length alone does not make emptiness invalid.
- Masking is only presentation. Handle real credentials through your application’s established secure flow and do not log the field.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`night-mail.webp`](night-mail.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-sealed-password`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./sealed-password --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
