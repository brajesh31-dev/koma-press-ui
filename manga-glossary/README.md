# Manga Glossary

An editorial print glossary with genuine term-and-definition filtering and fragment links to letter groups. The demo mixes established print vocabulary with fictional workshop shorthand.

## Integration

Load `manga-glossary.css` and import `manga-glossary.js`. Use the structure in `index.html` inside `<koma-manga-glossary>`: a hidden search form, a letter navigation, an empty result notice and a definition region containing sections with unique IDs. Each term and definition live in a `dl > div` group, preserving native semantics. Letter links point to real section IDs. This structure remains readable and the anchors still work without JavaScript.

Programmatically mount alternative matching markup with `mountMangaGlossary(root)`. The function reads the authored dictionary and does not modify or inject text. All query words must occur somewhere in the same entry. Filtering is case- and accent-insensitive. Letter links that have no matching entries are hidden until the query is cleared; no requests or routing are initiated by the filter itself.

## Accessibility and motion

Labels and a polite result count describe search. Clear and Escape reset the filter and return focus to the field. Activating a letter navigates to its actual fragment and focuses the group heading. Keyboard users can focus and scroll the definitions region. The selected letter's small paper-tab movement is suppressed by reduced-motion preferences.

Package name: `@brajesh31-dev/koma-manga-glossary`. Local archive verification does not publish to npm.
