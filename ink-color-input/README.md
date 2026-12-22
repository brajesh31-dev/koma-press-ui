# Ink Color Input

A synchronized browser color picker and editable hex field. Valid input recolors the ink specimen immediately. Invalid or incomplete hex leaves the last valid color in place, shows an error, and blocks normal form submission. A picker selection replaces the draft and clears the error.

## Integration

Load `ink-color-input.css` and import `ink-color-input.js`. Place `<koma-ink-color-input name="ink" value="#a12d20"></koma-ink-color-input>` inside a form. The native color input submits one canonical lowercase `#rrggbb` string. The editable field accepts six hex digits with or without a leading # and normalizes valid input on blur. Reset restores the initial mix and validity. The component's `.value` property reads or writes the current color; programmatic writes reject invalid strings without changing the previous value.

User-initiated logical changes emit one bubbling `koma-color-change` event per changed value, with `value` and `source` (`text` or `picker`). Programmatic changes and form reset do not emit this event. The local demo previews the exact FormData value, with no submission over the network.

The color picker uses the browser's native control and platform dialog. Labels and a visible hex output communicate the value without relying on the specimen's hue. The specimen's color transition respects reduced motion.

Package name: `@brajesh31-dev/koma-ink-color-input`. Local archive verification does not publish to npm.
