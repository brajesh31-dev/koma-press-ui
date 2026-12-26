# Channel Inspector

**Independent Koma Press UI control 118/180** · Actual existing source, not a static component set.

[channel-inspector.js](channel-inspector.js) · [channel-inspector.css](channel-inspector.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Choose red, green, blue or alpha channel of locally decoded image, copy each selected byte into all three RGB output channels and set output alpha to 255. Min/max/mean are computed from all decoded pixels. PNG export contains the actual grayscale plane. Source signature checked (8 MB/4 MP limit); invalid files preserve previous result. RGB byte values are decoder/canvas values, not original compressed bytes. `extractChannel(rgba,channel)` returns the opaque channel plane plus stats. `mountChannelInspector(root)` exposes state/destroy and emits `koma-channel-inspector`. No upload or remote dependencies.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-channel-inspector` (not staged or published). Verify via `node verify.cjs` and local `npm pack ./channel-inspector`.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-channel-inspector` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./channel-inspector.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./channel-inspector.js"></script>
```

The source operates on the authored marker `[data-channel-inspector]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `extractChannel(rgba,channel)` | Exported function. See operation notes and the implementation for return values and effects. |
| `signature(bytes,mime)` | Exported function. See operation notes and the implementation for return values and effects. |
| `mountChannelInspector(root)` | Exported function. See operation notes and the implementation for return values and effects. |
| `CHANNELS` | Exported constant from the existing module. |

Named custom events actually dispatched in source:

- `koma-channel-inspector`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("[data-channel-inspector]");
control.addEventListener("koma-channel-inspector", event => {
  console.log(event.detail); // actual source-defined user event
});
```

The exported `mountChannelInspector` is the manual integration boundary for matching authored markup. The existing demo initializes its own root. Retain the original lifecycle contract rather than mounting the same root twice.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-channel-inspector]` | `<section>` | aria-label="Channel inspector" |
| `[data-file]` | `<input>` | type="file", id="channel-file" |
| `[data-source]` | `<canvas>` | role="img", aria-label="Decoded source image" |
| `[data-output]` | `<canvas>` | role="img", aria-label="Selected grayscale channel image" |
| `[data-label]` | `<p>` | Authored structural, visual or status marker. |
| `[data-stats]` | `<p>` | Authored structural, visual or status marker. |
| `[data-export]` | `<a>` | Authored structural, visual or status marker. |
| `[data-sample]` | `<button>` | type="button" |
| `[data-status]` | `<p>` | role="status" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="channel-file"` | file |
| `name="channel"` | radio |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Inspect a single selected RGBA channel of a decoded local image, bounded to eight megabytes and four megapixels. Its output canvas displays that byte as opaque grayscale, including the alpha plane when selected. Minimum, maximum and mean describe actual decoded channel values.

Treat the grayscale output as a channel visualization rather than a compression-format or ICC-analysis report. Alpha inspection has distinct semantics: the grayscale opacity-byte visualization itself is opaque. The local PNG export preserves the inspected image dimensions and does not require upload.

Check a two-by-two fixture with distinct RGBA values, move through all four channels and compare grayscale samples and measured statistics. Try a fully transparent pixel and an invalid file replacement; the latter should not overwrite the previous accepted inspection.

## Original artwork and visual state

Original source-demo artwork: [channel-inspector.webp](channel-inspector.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.deepEqual([...p.output],[150,150,150,255,20,20,20,255])
assert.throws(()=>extractChannel(new Uint8Array(4),'cyan'),RangeError)
assert.deepEqual(await pix(1,1),[181,181,181,255])
assert.deepEqual(await pix(1,1),[61,61,61,255])
assert.deepEqual(await pix(60,45),[128,128,128,255])
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
