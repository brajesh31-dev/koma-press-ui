# Reference Copy

**Koma Press UI · component 31 · `[data-reference-copy]`**

Reference Copy is a truthful native clipboard action for a complete publication reference. It writes the existing readonly field exactly and displays copied only when the browser resolves the Clipboard API operation. The fallback selects the existing text instead of inventing success.

[Standalone demonstration](index.html) · [Runtime module](reference-copy.js) · [Component stylesheet](reference-copy.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The exported DOM-mount function enhances data-reference-copy. Keep a readonly field, native button and role=status, preferably data-copy-value and data-copy-button. Existing roots auto-mount; new roots can be explicitly mounted.

```html
<link rel="stylesheet" href="./reference-copy.css">
<script type="module" src="./reference-copy.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main class="reference-copy" data-reference-copy>
    <header><span>KOMA PRESS / ARCHIVE</span><span>23 / FIELD INDEX</span></header>
    <h1>Reference<br>Copy<span>.</span></h1>
    <article class="ticket" aria-labelledby="ticket-title">
      <figure><img src="./river-crossing.webp" width="1000" height="750" decoding="async" alt="Manga illustration of a railway bridge crossing a mountain river"><figcaption>PLATE 03 · RIVER CROSSING</figcaption></figure>
      <div class="stub">
        <p class="edition">ARCHIVE TICKET / KP–023</p>
        <h2 id="ticket-title">River Crossing</h2>
        <label for="reference">Publication reference</label>
        <textarea id="reference" data-copy-value readonly rows="2">Koma Press — River Crossing, plate 03 (KP-023)</textarea>
        <button type="button" data-copy-button hidden>Copy reference <span aria-hidden="true">+</span></button>
        <p class="feedback" role="status"></p>
      </div>
    </article>
  </main>
```

Use localhost or HTTPS and actual user activation for clipboard permission. Browser/iframe policies may still deny writes. The reference is authored text; this UI does not grant clipboard-read permission.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountReferenceCopy(root) | Mounts once through WeakSet; invalid/missing scaffold or already-mounted root returns without action. |
| Readonly field value | Exact native value is handed to navigator.clipboard.writeText, preserving punctuation and line breaks in field. |
| data-copy-state | copied on fulfilled clipboard write; manual on failure, not success. |
| Custom events | No custom completion event or copy method is exported. The actual button handles async write. |

Consumer example (after the delivered script has initialized the component):

```js
import {mountReferenceCopy} from './reference-copy.js';
mountReferenceCopy(document.querySelector('[data-reference-copy]'));
```

## State and visual choreography

Mount unhides the button and installs one click listener. A pending request ignores further activations, clears prior status, and awaits writeText with the exact field. Fulfillment records confirmation; rejection focuses and selects the existing field and checks complete selection before choosing honest manual guidance.

The pending flag always clears in finally. There is no unsupported fallback clipboard write, no copying of other fields and no reading current clipboard content. The confirmation imprint follows actual copied/manual status.

## Keyboard, accessibility and interaction

- Native button supports pointer, touch, Enter and Space.

- Success preserves focus; failure intentionally focuses the readonly field.

- Live status reports actual success or unavailable/manual selection rather than only imprint.

- Reduced motion removes the confirmation animation.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks requested clipboard value, truthful success/rejection, focus/selection and reduced motion.

### Common integration failures

- If button stays hidden, check required field/button/status and mount.
- If write fails, use manual selection; secure context is necessary but not always sufficient.
- The WeakSet guards repeated mount; no duplicate listeners.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`river-crossing.webp`](river-crossing.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-reference-copy`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./reference-copy --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
