# Proof Checklist

A native preflight checklist with a checked, unchecked, or mixed bulk control. The master marks all enabled tasks when mixed or clear, and clears all when checked. Disabled tasks are neither modified nor included in the completion count.

Load the module and stylesheet and adapt the fieldset from `index.html`. Use labelled checkboxes with `data-task`, a shared form name, and unique values. The master `input[data-master]` should have no name. Native FormData only includes completed, enabled tasks, in DOM order. Reset restores default checked states and recomputes the aggregate.

`values` returns the enabled checked values. Call `refresh()` after programming changes to checked or disabled state. The bubbling `koma-proof-checks` event reports `{action, values, complete, total}` once per user action. Reset does not emit the event. Ink tick motion honors reduced-motion settings. The demo never transmits or persists the checklist.

Local package: `npm pack ./proof-checklist`. The name `@brajesh31-dev/koma-proof-checklist` is planned, not yet published.
