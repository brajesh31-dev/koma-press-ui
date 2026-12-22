# Character Category Inspector

Inspect grapheme clusters by Unicode category. Filter actual letters, numbers, punctuation, symbols and emoji, whitespace or other characters, then inspect a selected cluster’s code points.

Labeled textarea, category and cluster selects, actual numeric counts and code points in accessible text. Selected cluster proof changes on input; no animation necessary.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-character-category-inspector` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./character-category-inspector`.

`categoryOf(cluster)` assigns deterministic Unicode-based category precedence; `inspectCharacters(text,Segmenter)` uses native grapheme segmentation or code-point fallback, counts categories and returns exact code points. `mountCategoryInspector(root)` exposes copied state/destroy and `koma-character-category` events without source text. Unlike the total grapheme/word counter, this is category-specific inspection and selection.
