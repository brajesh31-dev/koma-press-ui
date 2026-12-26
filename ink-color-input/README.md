# Ink Color Input

**Independent Koma Press UI control 64/180** · Actual existing source, not a static component set.

[ink-color-input.js](ink-color-input.js) · [ink-color-input.css](ink-color-input.css) · [Standalone HTML](index.html) · [Package manifest](package.json) · [Verifier](verify.cjs) · [Notice](NOTICE.md) · [License](LICENSE)

## Operation and source behavior

A synchronized browser color picker and editable hex field. Valid input recolors the ink specimen immediately. Invalid or incomplete hex leaves the last valid color in place, shows an error, and blocks normal form submission. A picker selection replaces the draft and clears the error.

## Integration

Load `ink-color-input.css` and import `ink-color-input.js`. Place `<koma-ink-color-input name="ink" value="#a12d20"></koma-ink-color-input>` inside a form. The native color input submits one canonical lowercase `#rrggbb` string. The editable field accepts six hex digits with or without a leading # and normalizes valid input on blur. Reset restores the initial mix and validity. The component's `.value` property reads or writes the current color; programmatic writes reject invalid strings without changing the previous value.

User-initiated logical changes emit one bubbling `koma-color-change` event per changed value, with `value` and `source` (`text` or `picker`). Programmatic changes and form reset do not emit this event. The local demo previews the exact FormData value, with no submission over the network.

The color picker uses the browser's native control and platform dialog. Labels and a visible hex output communicate the value without relying on the specimen's hue. The specimen's color transition respects reduced motion.

Package name: `@brajesh31-dev/koma-ink-color-input`. Local archive verification does not publish to npm.

## Developer integration and distribution boundary

The current source package identifies `@brajesh31-dev/koma-ink-color-input` version `0.1.0`. Its manifest exports `.` for JavaScript, `./style.css` for the stylesheet and `./demo` for authored HTML. Code-only distribution is being prepared separately; this existing source manifest may still list demo/artwork resources. No registry upload, GitHub Package or release is claimed. Do not treat an offline archive of the original source folder as the separately prepared code-only distribution.

Use the complete authored [index.html](index.html) scaffold with its actual input, label and region structure. To reuse, serve the separate source files from a local HTTP origin:

```html
<link rel="stylesheet" href="./ink-color-input.css">
<!-- Retain the corresponding authored markup in index.html. -->
<script type="module" src="./ink-color-input.js"></script>
```

The authored host is `koma-ink-color-input`. Preserve its marked children, template or slot structure from the supplied example wherever present. Wait for `customElements.whenDefined("koma-ink-color-input")` before reading properties in early application code. Keep form field names and document IDs appropriate to the embedding context.

## Actual public source surface

| Source symbol | Contract surface |
|---|---|
| `KomaInkColorInput` | Exported native custom-element class. |
| `value` | Getter(s) exposed by the class source. |
| `value` | Setter(s) exposed by source; use the documented supported values. |

Named custom events actually dispatched in source:

- `koma-color-change`: bubbling. Observe the source-defined event detail and operation boundaries, not decorative transitions.

After the matching scaffold and module have loaded:

```js
const control = document.querySelector("koma-ink-color-input");
control.addEventListener("koma-color-change", event => {
  console.log(event.detail); // actual source-defined user event
});
```

## Markup and native control contract

| Authored hook | Original element | Native/semantic attrs in the demo |
|---|---|---|
| `koma-ink-color-input` | `<koma-ink-color-input>` | name="ink" |

These hooks are extracted from the actual standalone HTML, not a guarantee that each internal selector is a stable public styling API. Some custom elements build descendants in their own module; consult the implementation for those generated nodes. Preserve native labels, form controls, required templates and status regions.

## Real application use, edge cases and troubleshooting

Bind the chosen color to a local application swatch by listening for the single logical koma-color-change event, including its source. Canonical color text is lowercase #rrggbb. A draft that is incomplete or invalid is not a live application color: it leaves the specimen and last valid value unchanged, marks the field invalid and prevents normal submission. A valid native-picker selection replaces that draft. Treat six-digit RGB as the implemented contract; do not imply support for alpha shorthand, CSS named colors or arbitrary color spaces.

Set the host value programmatically when loading a saved configuration and redraw external state explicitly; reset restores the original mix without fabricating a user change. Test valid hex with/without #, invalid draft, picker replacement, reset and exact FormData. Browser-native picker dialogs vary by platform; the visible label, exact hex output and editable field remain important equivalent access paths. The CSS tint is a preview, never a color-management guarantee for physical ink.

## Original artwork and visual state

Original source-demo artwork: [mixing-dish.webp](mixing-dish.webp). The existing original art establishes the editorial context; actual values are derived from input/state, not from the illustration. This documentation does not modify or regenerate artwork. See [notice](NOTICE.md); source-demo art is separate from the planned code-only distribution.

## Verification boundaries and local checks

The existing [verify.cjs](verify.cjs) is the authoritative component-specific verifier. Browser checks require the compatible Playwright/Chromium environment described in source. This documentation pass reads the implementation, authored HTML, manifest and verifier and validates references; it does not claim a newly executed browser suite or public distribution.

Selected original assertions in the existing verifier (source excerpts, not a newly executed pass or standalone test snippet):

```js
assert.equal(await picker.inputValue(),'#a12d20')
assert.equal(await hex.inputValue(),'#a12d20')
assert.deepEqual(await formData(),['#a12d20'])
assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1250)
assert.equal(await picker.inputValue(),'#3a6284')
```

Before claiming a change ready, compare the real standalone control behavior, keyboard/focus path, valid/invalid state boundaries and output against the implementation. Check the exact verified source and hosted evidence separately. Browser-side state is not authorization or proof of an external operation; handle application validation and permissions at the appropriate boundary.
