# Reference Copy

Copy a complete publication reference from the ticket stub. The clipboard call uses the field value exactly, including punctuation and line breaks. A successful copy leaves focus on the control and prints a confirmation. If the browser blocks clipboard access, the field receives focus and the component selects the reference for manual copying. It never claims a successful write on failure.

## Integration

Load `reference-copy.css` and import `reference-copy.js`. An initial markup root with `data-reference-copy` is mounted automatically. For dynamically inserted UI, call the exported `mountReferenceCopy(root)` function after insertion. Each root includes a readonly text input or textarea, a button, and an element with `role="status"`. Use `data-copy-value` and `data-copy-button` to identify the field and the action. No API key, external link, or runtime library is needed.

Run the demo on localhost or HTTPS to give the browser its normal clipboard prerequisites. Permission and embedded-site policies still apply. Keyboard and touch activation use the same native button. Reduced-motion preferences remove the small confirmation imprint.

Package: `@brajesh31-dev/koma-reference-copy`. Local archive verification does not publish to npm.
