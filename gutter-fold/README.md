# Gutter Fold
A single-open accordion with a letterpress scene and a paper gutter that unfolds from the edge of each question. Use it for FAQs, product details, or a compact runbook.

## Use
Open `index.html` through a static server, or import `@brajesh31-dev/koma-gutter-fold` and its `/style.css` in an application once published. This package is not currently published. To try a local copy, run `npm pack ./gutter-fold` and install the resulting tarball.

Mark up one `<koma-gutter-fold initial="proof">`. Its direct child sections each need a unique `data-fold` value, a heading containing a native button, and a `[data-fold-panel]` child wrapping `.fold-clip > .fold-answer`. All answers remain readable without JavaScript. The optional `initial` attribute picks the first open section, otherwise all start shut.

- `value`: open key or `null`.
- `select(key)` / `select(null)`: open or close silently; returns `false` for an invalid key.
- `koma-fold`: a bubbling user-interaction event, with `{value, previous}`; one event per actual change.

Enter or Space toggles the focused header. Arrow keys, Home, and End move focus, without changing state. A closed panel is inert immediately so its links aren’t reachable while closing. Opening and closing interpolate the same CSS geometry and reverse on repeated activation without timers. Reduced motion removes those transitions.
