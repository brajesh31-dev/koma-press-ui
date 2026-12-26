# Crop Window

**Independent Koma Press UI control 82/180** · Actual existing source, not a static component set.

[crop-window.js](crop-window.js) · [crop-window.css](crop-window.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Crop a local PNG, JPEG or WebP without uploading it. Choose an image (up to 12 MB, at most 4096 pixels per edge), drag to move the window, drag its lower-right grip to resize, or use the Left, Top, Width and Height number fields. Escape cancels an active drag. Undo restores the previous committed box.

Prepare PNG creates a real local PNG of precisely those source pixels and enables a Download PNG link. Coordinate inputs are source pixels, not page dimensions. Editing invalidates stale downloads. Clear releases the source and any prepared output and enables another selection. No editing or data persists after leaving the page. Serve the folder over HTTP for the ES module.

## Original artwork and verification

`crop-desk.webp` (1080 × 450) depicts a fictional editor’s contact sheet with cropping guides. It accompanies the control but is not uploaded as its working image. Run `node verify.cjs --pack` for the actual crop editor, original artwork and installed package. `--source-only` uses a transient synthetic fixture for behavior diagnostics only. Planned npm name `@brajesh31-dev/koma-crop-window`; not staged or published.

Security: PNG/JPEG/WebP signatures must match the declared media type. Decoded source pixels are drawn into a new PNG preview before display; original file bytes and markup cannot be attached to the visible DOM. Local preview URL is revoked when replaced or cleared.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-crop-window` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./crop-window.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./crop-window.js"></script>
```

The source operates on the authored marker `[data-crop-window]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `constrainCrop(box,width,height)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountCropWindow(root)` | Exported function. See operation notes and the implementation for return values and effects. |

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

The exported `mountCropWindow` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-crop-window]` | `<section>` | aria-label="Image crop editor" |
| `[data-file]` | `<input>` | type="file" |
| `[data-clear]` | `<button>` | type="button", disabled |
| `[data-work]` | `<div>` | Authored structural, visual or status marker. |
| `[data-stage]` | `<div>` | Authored structural, visual or status marker. |
| `[data-source]` | `<img>` | Authored structural, visual or status marker. |
| `[data-crop]` | `<div>` | Authored structural, visual or status marker. |
| `[data-box]` | `<input>` | type="number", min="0", step="1" |
| `[data-undo]` | `<button>` | type="button", disabled |
| `[data-export]` | `<button>` | type="button" |
| `[data-download]` | `<a>` | Authored structural, visual or status marker. |
| `[data-status]` | `<p>` | role="status" |
| `[data-resize]` | `<span>` | Authored structural, visual or status marker. |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

The crop rectangle's source pixel coordinates are authoritative, not the DOM's scaled preview position. Use constrainCrop to keep the left/top and whole-pixel size within actual decoded image dimensions. The drag surface and numeric controls share this box; pointer Escape cancels an active movement, while Undo restores the previous committed rectangle. Preparing PNG creates the actual selected source pixels, not a screenshot of its visual overlay. Any edit invalidates a prior prepared download.

Check an image whose displayed width differs from source width, crop movement at all four edges, resize limits, an invalid source selection, undo and final exported width/height. Keep the native numeric fields as an equivalent alternative to drag. Do not assume a visible preview constitutes an exported file; use the actual ready download after preparation. Signature checking and re-encoding reduce some attachment risks but do not certify arbitrary files safe. The source and generated URLs are released on clear/replacement; caller-controlled upload/storage is separate.

## Original artwork and visual state

Original source-demo artwork: [crop-desk.webp](crop-desk.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await work.isVisible(),false)
assert.equal(await image.getAttribute('src'),initialURL)
assert.equal(await image.evaluate(async e=>{const b=await(await fetch(e.src)).blob();return b.type}),'image/png')
assert.deepEqual(await coords(),[0,0,20,12])
assert.deepEqual(await coords(),[0,0,14,8])
```

Mode flags found in verifier source: `--pack`, `--source-only`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
