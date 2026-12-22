# Notation Pairs

Edit terms and their definitions as coupled records. Each row has separate native editable fields. The normalized duplicate check ignores case, leading/trailing whitespace, and compatible Unicode presentation differences, but it does not alter the submitted text. Terms are required and limited to 32 Unicode code points; definitions are required and limited to 140. Invalid fields receive inline errors and block native form submission.

Use the demo’s `<koma-notation-pairs>` markup and import the module and `/style.css`. The required row template supplies native inputs, a remove button, and optional inline error markers. A seed template supplies initial records. Each row serializes in order as `pairs[index][term]` and `pairs[index][definition]`; deletion and undo never swap terms with definitions. `pairs` returns a snapshot of current values. Add moves focus to the new term, remove moves focus to an adjacent term, and Undo restores the last deleted row in its original position if capacity allows. At least one row remains. Reset restores the original records. The demo validates the form locally but does not submit, send, or persist anything.

The planned npm name is `@brajesh31-dev/koma-notation-pairs`. The original `margin-drawers.webp` artwork is included. Run the normal browser and offline-package verification before release.
