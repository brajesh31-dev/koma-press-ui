# Inline Edit

**Koma Press UI · component 42 · `main`**

Inline Edit changes a real local galley title through reversible draft state. Editing, saving, cancelling and undoing are distinct actual DOM states; accepted text is preserved exactly. It is local title UI, not persistence.

[Standalone demonstration](index.html) · [Runtime module](inline-edit.js) · [Component stylesheet](inline-edit.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred script expects exact #read-view, #edit-view form with title, #value, #edit, #undo, #error, #status and #cancel. Preserve labelled input and read preview.

```html
<link rel="stylesheet" href="./inline-edit.css">
<script defer src="./inline-edit.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>COPY DESK</span></header>
<div class="intro"><h1>Inline Edit</h1><p>Revise the title on a local galley record.</p></div>
<div class="proof">
  <img src="./galley.webp" alt="An editor holds a vermilion pencil above a galley proof">
  <section aria-labelledby="record-title">
    <h2 id="record-title">Galley record</h2>
    <div id="read-view">
      <p class="field-name">Title</p>
      <p id="value">The Last Impression</p>
      <div class="actions">
        <button type="button" id="edit">Edit title</button>
        <button type="button" id="undo" disabled>Undo last save</button>
      </div>
    </div>
    <form id="edit-view" hidden novalidate>
      <label class="field-name" for="title">Title</label>
      <input type="text" id="title" name="title" required autocomplete="off" aria-describedby="limits error">
      <p class="help" id="limits">Use 1–80 characters. Escape cancels editing.</p>
      <p id="error" aria-live="polite"></p>
      <div class="actions"><button type="submit">Save</button><button type="button" id="cancel">Cancel</button></div>
    </form>
    <p id="status" role="status"></p>
  </section>
</div>
</main>
```

Validation rejects blank/whitespace-only and above 80 Unicode code points via array spread, not grapheme count. Accepted text uses textContent; keep input literal.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Edit | Copies current title into native input, switches view, focuses/selects draft. |
| Native submit | Valid nonblank ≤80 code points replaces title exactly; same-value save does not replace undo. |
| Cancel/Escape | Discards draft, restores read view/focus, no committed change. |
| Undo last save | Restores previous changed title once; clears undo. |
| Public API/events | None; inspect actual DOM title/state. |

Consumer example (after the delivered script has initialized the component):

```js
const title=document.querySelector('#value');
console.log(title.textContent);
```

## State and visual choreography

Open reads live committed title, hides read view and selects draft. Input clears error. Submit prevented; invalid retains editor with error/focus. Changed accepted draft stores one prior value, updates read view and closes with local status.

Cancel/Escape closes without writing draft. Undo restores previous title once, clears history and returns focus to Edit. No localStorage/network; reload restores authored title.

## Keyboard, accessibility and interaction

- Native Edit/Save/Cancel/Undo controls; Enter submits.

- Escape cancels outside composition, focus managed on open/close.

- aria-invalid plus error explains rejection.

- Read view is exact committed text, distinct from draft.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source checks exact title, invalid draft, cancel/Escape, one undo, focus and browser geometry.

### Common integration failures

- If save fails, check trimmed emptiness and code-point bound.
- Same-value save intentionally does not create new undo.
- Fixed document selectors require adaptation for multiple independent instances.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`galley.webp`](galley.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-inline-edit`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./inline-edit --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
