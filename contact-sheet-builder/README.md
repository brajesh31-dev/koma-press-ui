# Contact Sheet Builder

**Independent Koma Press UI control 111/180** · Actual existing source, not a static component set.

[contact-sheet-builder.js](contact-sheet-builder.js) · [contact-sheet-builder.css](contact-sheet-builder.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Arrange up to six PNG/JPEG/WebP images in a real sheet, one to three columns, 160×120 fixed cells with eight-pixel gutters. Actual canvas composition centers and fits without stretching. Download the exact PNG; original procedural sample images allow immediate interaction. Validate signatures and 8 MB/20 MP image bounds; failed files preserve previous composition. No upload. `layoutSheet(count,columns)` returns exact geometry, `imageSignature(bytes,mime)` checks header; `mountContactSheet(root)` exposes state/destroy and emits `koma-contact-sheet`. Close images and revoke generated URLs on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-contact-sheet-builder` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./contact-sheet-builder`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-contact-sheet-builder` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./contact-sheet-builder.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./contact-sheet-builder.js"></script>
```

The source operates on the authored marker `[data-contact-sheet]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `layoutSheet(count,columns)` | Exported function. See operation notes and the implementation for return values and effects. |
| `imageSignature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountContactSheet(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `CELL_WIDTH` | Exported constant from the existing module. |
| `CELL_HEIGHT` | Exported constant from the existing module. |
| `GAP` | Exported constant from the existing module. |
| `MAX_IMAGES` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-contact-sheet`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-contact-sheet]");
control.addEventListener("koma-contact-sheet", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountContactSheet` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-contact-sheet]` | `<section>` | aria-label="Contact sheet builder" |
| `[data-files]` | `<input>` | type="file", id="sheet-files" |
| `[data-columns]` | `<select>` | id="sheet-columns" |
| `[data-sheet]` | `<canvas>` | role="img", aria-label="Rendered contact sheet preview" |
| `[data-size]` | `<p>` | Authored structural, visual or status marker. |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-samples]` | `<button>` | type="button" |
| `[data-reset]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="sheet-files"` | file, multiple |
| `id="sheet-columns"` | select |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Build a contact sheet from up to six accepted local PNG, JPEG or WebP images, each within its eight-megabyte and twenty-megapixel bounds. One to three columns change the actual layout: cells are 160 by 120 pixels with eight-pixel gutters. Source images fit inside their cells without stretching; differently shaped photos preserve aspect ratio.

Use the reported dimensions, image count and column count as layout state. Keep the prior valid composition if an attempted replacement fails validation; do not clear the whole sheet just because one attempted file is invalid. Export is a local rendered PNG, not a remote image service. The existing code cleans up image resources on replacement.

Exercise a portrait plus landscape pair, six images across three columns, a one-column layout, unsupported file bytes and an oversized rejection. Verify the exported PNG dimensions against the reported layout and ensure clearing or replacing local input does not carry stale previews forward.

## Original artwork and visual state

Original source-demo artwork: [contact-sheet-builder.webp](contact-sheet-builder.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual(layoutSheet(3,2),{width:344,height:264,rows:2,cells:[{x:8,y:8,width:160,height:120},{x:176,y:8,width:160,height:120},{x:8,y:136,width:160,height:120}]})
assert.throws(()=>layoutSheet(7,2))
assert.equal(await page.locator('[data-size]').textContent(),'3 images / 344 × 264 px')
assert.deepEqual(pixels,[[255,0,0,255],[0,0,255,255],[238,224,188,255]])
assert.equal(png.readUInt32BE(16),176)
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
