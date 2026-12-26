# Batch Digest Queue

**Independent Koma Press UI control 113/180** · Actual existing source, not a static component set.

[batch-digest-queue.js](batch-digest-queue.js) · [batch-digest-queue.css](batch-digest-queue.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Hash up to eight local files in order (8 MB per file), using native Web Crypto SHA-256. Progress increments only on completed files. Cancel stops subsequent work, dropping any result completed after cancellation. Download actual completed filenames, byte counts and hashes as JSON. Three sample files provided. Secure context required (localhost/HTTPS). No uploads. `digestQueue(files,{signal,onResult,digest})` exposes real queue with cancellation; `toHex(buffer)` converts digest bytes. `mountDigestQueue(root)` exposes state/destroy and emits `koma-batch-digest`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-batch-digest-queue` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and local `npm pack ./batch-digest-queue`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-batch-digest-queue` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./batch-digest-queue.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./batch-digest-queue.js"></script>
```

The source operates on the authored marker `[data-digest-queue]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `toHex(buffer)` | Exported function. See operation notes and the implementation for return values and effects. |
| `digestQueue(files,{signal,onResult=()=>{},digest=bytes=>crypto.subtle.digest('SHA-256',bytes)}={})` | Exported asynchronous function. See operation notes and the implementation for return values and effects. |
| `mountDigestQueue(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `MAX_FILES` | Exported constant from the existing module. |
| `MAX_FILE_BYTES` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-batch-digest`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-digest-queue]");
control.addEventListener("koma-batch-digest", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountDigestQueue` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-digest-queue]` | `<section>` | aria-label="Batch digest queue" |
| `[data-files]` | `<input>` | type="file", id="digest-files" |
| `[data-progress]` | `<progress>` | id="digest-progress", max="1" |
| `[data-count]` | `<output>` | Authored structural, visual or status marker. |
| `[data-list]` | `<ol>` | aria-label="File digest results" |
| `[data-run]` | `<button>` | type="button" |
| `[data-cancel]` | `<button>` | type="button", disabled |
| `[data-sample]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-save]` | `<a>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="digest-files"` | file, multiple |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Process up to eight local files with a per-file eight-megabyte limit. This uses native SHA-256 in the browser and preserves queue order. Progress reflects completed digests, not bytes transferred across a server. Cancel stops subsequent work and suppresses late results from an invalidated run.

The completed JSON result contains each file's name, byte count and computed hash. Use it as a content fingerprint for comparison, never as proof of sender identity, file safety, or an authenticated signature. A secure-context digest API must be available; no files need uploading.

Review a known small fixture, duplicate file bytes under different names, maximum accepted queue size, an invalid input and cancellation between results. In a host with navigation or remounting, abort or discard the old queue so its eventual digest cannot overwrite a newer selection.

## Original artwork and visual state

Original source-demo artwork: [batch-digest-queue.webp](batch-digest-queue.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(toHex(Uint8Array.from([0,1,254,255])),'0001feff')
assert.equal(done.results.length,1)
assert.equal(done.results[0].sha256,createHash('sha256').update(Buffer.from([0])).digest('hex'))
assert.rejects(()=>digestQueue([]),RangeError)
assert.equal(await page.locator('[data-count]').textContent(),'0 / 3')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
