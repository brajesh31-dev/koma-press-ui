# Horizontal Tab Overflow

**Independent Koma Press UI control 68/180** · Actual existing source, not a static component set.

[horizontal-tab-overflow.js](horizontal-tab-overflow.js) · [horizontal-tab-overflow.css](horizontal-tab-overflow.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

Open `index.html` offline. Choose a station with the tabs or use Arrow Left, Arrow Right, Home and End. Swipe the strip or use the side buttons to see more tabs. Scrolling keeps the current panel selected.

The scroll buttons only move the strip, not the selection. Press an arrow inside the tab list to move focus and activate the next or previous tab, and Home or End to jump to either end. Side scrolling is immediate when reduced motion is enabled.

Run `node verify.cjs --pack` for Chromium and a clean offline local install. Use `CHROMIUM_DIR` for an explicit browser binary, `PLAYWRIGHT_MODULE` for a module path, and `TABS_SCREENSHOT` to save a desktop screenshot. Registry publication is not implied.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-horizontal-tab-overflow` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./horizontal-tab-overflow.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./horizontal-tab-overflow.js"></script>
```

The source operates on the authored marker `[data-tabs]`. Keep that exact root marker present when the module evaluates. Where a mount function is exported, use it for newly inserted matching markup according to the source lifecycle; avoid adding duplicate listeners to a root already auto-mounted by the demo.

## Actual public source surface

This authored module has no named exports. Reuse the actual matching HTML and native control behavior; no exported mount function or framework-style API is implied.

No named CustomEvent dispatch was identified in the module. Read the source-defined native field/form state, public property or mount API where provided; do not subscribe to a fictitious Koma event.

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `[data-tabs]` | `<div>` | Authored structural, visual or status marker. |
| `[data-left]` | `<button>` | type="button", aria-label="Scroll tabs left", aria-controls="stations" |
| `[data-right]` | `<button>` | type="button", aria-label="Scroll tabs right", aria-controls="stations" |

| Named or identified native field | Native type/constraints |
|---|---|
| `id="tab-0"` | button |
| `id="tab-1"` | button |
| `id="tab-2"` | button |
| `id="tab-3"` | button |
| `id="tab-4"` | button |
| `id="tab-5"` | button |
| `id="tab-6"` | button |
| `id="tab-7"` | button |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Keep an actual tablist, one tab per linked panel and unique ID/aria-controls relationships. The tab strip can overflow the stage, but its scroll buttons only reveal other tabs: they do not alter the currently active panel. Arrow keys inside the tab list change focus and selection; Home/End move to the corresponding end. Clicking a native tab selects its panel and keeps it visible. Swipe and ordinary horizontal scroll retain selection.

Test at a narrow width with a tab initially out of view. Scroll the strip and confirm panel state remains unchanged, then activate a different tab by keyboard and check aria-selected, roving tabindex and matching panel hidden state. Side scroll controls expose aria-disabled according to actual scroll extent. Reduced motion avoids smooth programmatic scrolling. If a tab never opens its panel, check that its unique target exists within the same root; this side-effect script deliberately skips malformed cases rather than inventing panels.

## Original artwork and visual state

Original source-demo artwork: [coastal-press.webp](coastal-press.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await tabs.nth(i).getAttribute('aria-selected'),'true')
assert.equal(await tabs.nth(i).getAttribute('tabindex'),'0')
assert.equal(await page.locator('[role=tab][aria-selected=true]').count(),1)
assert.equal(await panel.count(),1)
assert.equal(await panel.getAttribute('aria-labelledby'),'tab-'+i)
```

Mode flags found in verifier source: `--pack`. A diagnostic that skips artwork, package or browser coverage is not full release verification. Do not infer successful registry publication from a local source/pack check.

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
