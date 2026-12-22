# Pick List Transfer

Move checked proof slips from Available to Chosen, or return them to the source tray. Checkboxes do not change the submitted choice until you activate the relevant transfer button. Chosen items are submitted as repeated values in their display order. The local demo previews real FormData without sending a request.

## Integration

Import `pick-list-transfer.js`, load `pick-list-transfer.css`, and place `<koma-pick-list-transfer name="proof"></koma-pick-list-transfer>` inside a form. Use `configure(entries, defaults)` to set a catalogue and optional initial chosen values. Each entry needs a unique string `value`, a nonempty `label`, and an optional `description`. Read `selectedValues` or `new FormData(form).getAll("proof")`. Clear all choices with `clear()`. Form reset restores the configured defaults.

A transfer appends moved values in catalogue order, regardless of the click order used to check them. Returned values go back to their original catalogue positions. The bubbling `koma-pick-change` event exposes `action` (`choose`, `return` or `clear`), `moved` and `values`. A reset restores defaults without emitting a change event.

## Input and motion

Native fieldsets label the two trays. Toggle a row with Space or tap, then activate the matching action. Each action is disabled until applicable. On move, focus follows the first transferred row and the status announces the amount moved. The slip enters each destination from the direction of transfer; reduced-motion settings remove the effect.

Package name: `@brajesh31-dev/koma-pick-list-transfer`. Local archive verification does not publish to npm.
