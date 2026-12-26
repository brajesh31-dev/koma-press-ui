# Local File Digest

**Koma Press UI · component 53 · `[data-digest]`**

Local File Digest calculates SHA-256 and actual byte size of one user-chosen local file using Web Crypto. It neither uploads file content nor sends a remote verification request. The visible hash is derived from actual selected file bytes.

[Standalone demonstration](index.html) · [Runtime module](local-file-digest.js) · [Component stylesheet](local-file-digest.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountLocalFileDigest(form) expects named file input, role=status, data-result, data-name, data-size and data-hash in data-digest form. Existing roots auto-mount; use localhost or HTTPS for Web Crypto availability.

```html
<link rel="stylesheet" href="./local-file-digest.css">
<script type="module" src="./local-file-digest.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-digest>
<label for="file">Choose a file</label>
<input id="file" type="file" name="file" aria-describedby="privacy">
<p id="privacy">The file stays in this browser.</p>
<div class="actions"><button type="reset">Reset file</button></div>
<p role="status">No file selected.</p>
<dl data-result hidden><dt>File</dt><dd data-name></dd><dt>Size</dt><dd data-size></dd><dt>SHA-256</dt><dd><code data-hash></code></dd></dl>
</form>
```

The digestFile function reads entire File into memory via arrayBuffer, then hashes locally. For large input, consumer should establish explicit size/resource constraints; this source does not impose a maximum. A digest is an integrity identifier, not proof of authorship or malware safety.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| digestFile(file) | Async exported function returns lowercase 64-character SHA-256 hex from actual binary file. |
| mountLocalFileDigest(form) | Binds native file input change/cancel and reset handlers. |
| Native file selection | First selected File processed, actual name/byte count shown; picker cancel preserves prior result when file still selected. |
| Custom events | None; status shows actual pending/ready/failure and result text. |

Consumer example (after the delivered script has initialized the component):

```js
import {digestFile} from './local-file-digest.js';
const sample=new File(['fictional proof'],'sample.txt',{type:'text/plain'});
console.log(await digestFile(sample));
```

## State and visual choreography

Selection increments revision, clears stale digest, displays actual filename/byte count and computing status, then awaits arrayBuffer and Web Crypto digest. Each byte encodes as two lowercase hex characters, forming actual SHA-256.

Only results matching current revision update output; selecting another file or resetting invalidates pending results. Errors show Could not compute rather than a fabricated hash. Reset hides result and clears fields/status; picker cancellation does not replace existing digest.

## Keyboard, accessibility and interaction

- Native file picker and reset remain accessible; status describes computation outcome.

- Names and sizes render as literal text; no real private files are needed for verification.

- Do not confuse selected file length with character count; File.size is bytes.

- No drag/drop or upload endpoint is added.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks exact digest for known fixture bytes, empty/selected size/status, cancellation and reset/stale computation handling.

### Common integration failures

- If crypto.subtle unavailable, serve from supported secure context; do not claim a digest without successful computation.
- If older result disappears, a newer revision intentionally superseded it.
- Large files are read entirely into memory in this implementation; establish appropriate limits in host before using sensitive/huge files.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`proof-inspector.webp`](proof-inspector.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-local-file-digest`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./local-file-digest --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
