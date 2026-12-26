# Drop Proof

**Koma Press UI · component 12 · `<koma-drop-proof>`**

Drop Proof is local image-file intake with an actual removable preview rack. It accepts only validated bounded image candidates and displays local previews; the illustrated press slot represents drag depth and accepted file intake, not any upload progress or server result.

[Standalone demonstration](index.html) · [Runtime module](drop-proof.js) · [Component stylesheet](drop-proof.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Required descendants are data-drop-target, input[type=file][data-picker], data-browse, data-previews, data-count and data-status. Keep the normal file picker and native button rather than making drag-and-drop the sole route.

```html
<link rel="stylesheet" href="./drop-proof.css">
<script type="module" src="./drop-proof.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-drop-proof>
    <div class="proof-tray" data-drop-target>
      <img class="proof-cabinet" src="proof-cabinet.webp" width="1440" height="480" alt="" aria-hidden="true">
      <div class="intake-slot" aria-hidden="true"><span class="intake-sheet">PROOF<span>012</span></span><span class="intake-louver"></span></div>
      <div class="intake-controls">
        <div><p class="intake-label">Proof intake</p><p id="proof-limits">Drop up to 4 PNG, JPEG or WebP images, 5 MiB each.</p></div>
        <input type="file" accept="image/png,image/jpeg,image/webp" multiple hidden data-picker>
        <button type="button" data-browse aria-describedby="proof-limits">Choose images <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
      </div>
    </div>
    <section class="intake-receipts" aria-labelledby="intake-heading">
      <h2 id="intake-heading">On the proof rack <span data-count>0 / 4</span></h2>
      <p data-status role="status">Previews stay on this device. Nothing is uploaded.</p>
      <ul data-previews aria-label="Selected image previews"></ul>
    </section>
  </koma-drop-proof>
```

Consume the latest files array only after the actual change event or by explicitly reading .files. Intake is asynchronous because it checks signatures and decodes images before accepting them. Client-side checks are a preview boundary, not sufficient for an actual upload service.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.files` | Fresh array of current browser File objects; the files themselves are not cloned. |
| `koma-proofs-change` | Bubbling detail `{files}` on successful additions and removals. |
| Admission rules | PNG/JPEG/WebP MIME, matching file signature and successful decode; 1 byte–5 MiB, maximum four active records; first 24 candidates inspected per intake. |
| Duplicate rule | Active rack fingerprint combines name/type/size/lastModified; removed record can be added again. |

Consumer example (after the element connects and the module has registered its definition):

```js
const rack = document.querySelector('koma-drop-proof');
rack.addEventListener('koma-proofs-change', ({detail}) => console.log(detail.files.length));
console.log(rack.files.length); // metadata only; no upload
```

## State and visual choreography

File dragenter increments depth only for actual Files drag; dragleave decrements and removes data-dragging at zero. Drop resets depth and sends candidate files through the same queued path as the picker. The source checks MIME, size, duplicates, file signature and browser image decode before creating a retained preview record.

Object URLs are revoked when a preview is removed or the element disconnects. An epoch guards against an asynchronous decode completing after disconnection. Accepted items update count, status and actual preview list; only afterward the illustrative sheet performs travel when motion is allowed. All operations remain browser-local.

## Keyboard, accessibility and interaction

- Use Choose images/native picker as a keyboard and touch alternative to drag-and-drop.

- Each present preview has a named Remove button; removal focuses a nearby remaining control or Choose images.

- Rejection status names actual reasons; decorative illustrations are not the sole indicator.

- Reduced motion suppresses feed travel; accepted records and previews remain the same.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks signature-valid decode, rejection messages, duplicate and max count, object URL revocation and actual event order.
- Verify pointer/native picker, focus restoration, artwork decode, reduced motion and mobile fit with safe fixture images.

### Common integration failures

- If no files are added, inspect MIME/size/signature/decode and active rack fullness; a filename extension alone is insufficient.
- If a duplicate is rejected, remove the existing fingerprint or select a different file.
- If a Blob URL becomes invalid after removal/disconnect, that is intentional cleanup; consume File objects rather than retaining revoked preview URLs.
- For real upload integration perform independent server-side validation and explicit user submission.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proof-cabinet.webp`](proof-cabinet.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-drop-proof`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./drop-proof --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
