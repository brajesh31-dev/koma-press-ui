# Ink Address

Six-digit entry for a fictional pickup reference. One native text field means leading zeros, paste, keyboard selection, deletion, mobile numeric keyboard, and FormData all work without moving focus between six separate inputs.

Adapt the `koma-ink-address` scaffold in `index.html` and load its ES module and CSS. Keep one labelled named input, the six decorative marks, and the error region. Update the ID references if mounting more than one instance. `value` and `valid` expose the current string and native validation result.

- The six marks fill and unfill as digits are added or erased, with reduced-motion support.
- Spaces and ASCII hyphens are harmless separators; Unicode compatibility characters normalize before validation. Invalid characters and excess digits are not silently dropped; the native form pattern prevents submitting them.
- Paste preserves the existing caret/selection. Native reset clears draft, marks and validation state. No real OTP, personal address, or pickup check is used.
- The demo previews the native FormData value only. It sends and stores nothing.

Pack locally with `npm pack ./ink-address`. The npm name `@brajesh31-dev/koma-ink-address` is planned, not yet published.
