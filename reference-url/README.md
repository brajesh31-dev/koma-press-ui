# Reference URL

**Koma Press UI · component 55 · `main`**

Reference URL is native URL-field validation with a local literal text preview. It accepts complete HTTP/HTTPS addresses and shows parsed host plus actual input text, without generating an anchor, navigating, fetching, checking availability or remotely validating links.

[Standalone demonstration](index.html) · [Runtime module](reference-url.js) · [Component stylesheet](reference-url.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred standalone script targets one global form named reference, #preview/#host/#address/#error/#status and #clear. Keep input type=url, labels and actual constraints. It has no custom element or multi-instance export.

```html
<link rel="stylesheet" href="./reference-url.css">
<script defer src="./reference-url.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>REFERENCE DESK</span></header>
<div class="intro"><h1>Reference URL</h1><p>Keep a source address with the current proof.</p></div>
<div class="desk">
  <img src="./card-archive.webp" alt="A magnifier and cream index cards beside black archive drawers">
  <section aria-labelledby="desk-title">
    <h2 id="desk-title">Source address</h2>
    <form novalidate>
      <label for="reference">Reference URL</label>
      <input id="reference" type="url" name="reference" placeholder="https://example.org/source" required autocomplete="off" spellcheck="false" aria-describedby="help error">
      <p id="help" class="help">Enter a complete HTTP or HTTPS address.</p>
      <p id="error" aria-live="polite"></p>
      <div class="actions"><button type="submit">Save reference</button><button type="button" id="clear">Clear</button></div>
    </form>
    <section id="preview" aria-labelledby="preview-title" hidden>
      <h3 id="preview-title">Link preview</h3>
      <p id="host"></p>
      <p id="address"></p>
    </section>
    <p id="status" role="status"></p>
  </section>
</div>
</main>
```

Use normal complete HTTP or HTTPS strings. Native URL input trims surrounding whitespace; runtime additionally rejects backslashes/whitespace and malformed prefix/host/protocol. The preview never follows the address.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Native reference field | Exact browser-native URL input string; required/type constraints and explicit parser checks. |
| Submit action | Prevent actual submit, parse with URL, require HTTP(S) prefix/hostname and no whitespace/backslash; valid updates text preview. |
| Clear | Resets form, hides preview, clears host/address/status and returns field focus. |
| Public methods/events | None; inspect native form and local preview state. |

Consumer example (after the delivered script has initialized the component):

```js
const reference=document.querySelector('form').elements.namedItem('reference');
console.log(reference.value); // no request
```

## State and visual choreography

Submit attempts new URL, then checks actual native validity plus literal protocol prefix, hostname and disallowed whitespace/backslashes. Invalid input writes explicit error and focuses field, removing success status without presenting new result.

Valid input writes url.host and original browser field value via literal textContent and reveals preview with local saved status. Typing clears prior error/status but does not itself submit. Clear resets fields and hides saved preview. No anchor, network or persistence is introduced.

## Keyboard, accessibility and interaction

- Native labelled URL input and Enter submit support keyboard/touch.

- Invalid state uses aria-invalid/error text and returns focus.

- Parsed host and exact address are readable separately; preview is plain text, not executable navigation.

- Clear restores focus and removes local saved preview.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source covers valid/invalid protocol/address, exact output, native clear/focus and local nonnavigation behavior.

### Common integration failures

- If a URL is rejected, verify explicit http:// or https:// complete hostname and absence of literal spaces/backslashes.
- If surrounding whitespace disappears, native URL input normalization is expected.
- If edit leaves prior preview visible, it is the previous saved reference; save again or clear.
- Do not assume accepted syntax proves resource exists or is safe to visit.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`card-archive.webp`](card-archive.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-reference-url`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./reference-url --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
