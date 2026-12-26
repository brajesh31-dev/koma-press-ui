# Press File Intake

**Independent Koma Press UI control 95/180** · Actual existing source, not a static component set.

[press-file-intake.js](press-file-intake.js) · [press-file-intake.css](press-file-intake.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose multiple local files via the native picker, or drop them into the proof tray. The demo accepts PDF, PNG and JPEG, up to 2 MiB each and three files total. It validates the extension, declared MIME when present, leading file signature and exact duplicate bytes; it does not parse these documents or claim they are safe to open.

- Each rejection leaves its own filename and reason. Accepted files keep their input order. Remove an item to free a slot, or reset to clear accepted files and rejection history.
- Read the accepted `File` objects through `element.files` or `new FormData(form).getAll('proof')`; rejected files are never included. The source picker is intentionally unnamed.
- The demo prevents submission. It reads bytes only for local validation and duplicate comparison. It does not upload files, call a service, or write to browser storage.

The original `incoming-proofs.webp` is included. Run `node verify.cjs --pack` to verify browser behavior, original artwork and offline package installation. No registry release is implied.

## Original artwork brief
Portrait 1024×1536 original warm cream/black/one vermilion indie manga panel: three differently sized blank proof folders gathered in a bent-wire incoming tray at the entrance of a dark print shop, with an apron sleeve and bare hand lowering a fourth sheet, calibrated corner crop marks, chipped table and textured engraved ink. Entire tray centered for a narrow crop; no readable text, identifiable existing panels, brands, or characters.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-press-file-intake` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./press-file-intake.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./press-file-intake.js"></script>
```

The authored host is `koma-press-file-intake`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-press-file-intake")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaPressFileIntake` | Exported native custom-element class. |
| `files` | Getter(s) exposed by the class source. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-drop]` | `<section>` | aria-label="Drop proofs here" |
| `[data-status]` | `<p>` | role="status" |
| `[data-accepted]` | `<ul>` | Authored structural, visual or status marker. |
| `[data-no-accepted]` | `<p>` | Authored structural, visual or status marker. |
| `[data-rejected]` | `<ul>` | Authored structural, visual or status marker. |
| `koma-press-file-intake` | `<koma-press-file-intake>` | Authored structural, visual or status marker. |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="intake-files"` | file, multiple |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Use the intake as a local candidate filter before any consumer-owned upload, not an upload endpoint. The source picker is unnamed; accepted original File objects are separately contributed under the configured demonstration form name. Extension, declared MIME where present, leading signature, size/count limits and exact duplicate-byte detection are independent checks. A filename or matching signature cannot certify a document safe or fully parsed. Rejected records retain reasons and never become accepted working files.

Test valid PDF/PNG/JPEG, misleading extension/signature pairs, exact duplicate bytes under another name, size/count threshold, removal freeing capacity and reset. Check actual FormData arrays and accepted order. Preserve the native picker as an alternative to drop and the text rejection list. Caller must perform any upload, scanning, remote authorization and application validation independently. The demo's local byte reads do not represent network transfer; never add private documents merely to demonstrate UI behavior.

## Original artwork and visual state

Original source-demo artwork: [incoming-proofs.webp](incoming-proofs.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(await names(),['spread.png','stamp.jpg'])
assert.deepEqual(await names(),['spread.png','stamp.jpg','proof.pdf'])
assert.equal((await expectedReasons())['copy name.png'],'These exact bytes are already in the draft.')
assert.equal((await expectedReasons())['over-count.jpg'],'The draft already has three files.')
assert.deepEqual(serialized,[
    {name:'spread.png',type:'image/png',bytes:[...png]},{name:'stamp.jpg',type:'image/jpeg',bytes:[...jpeg]},{name:'proof.pdf',type:'application/pdf',bytes:[...pdf]}
   ])
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
