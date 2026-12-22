# Delimiter Sniffer

Paste a sample and compare comma, semicolon, tab and pipe candidates. The detector counts columns outside quoted fields and recommends only a single consistent candidate, otherwise reports ambiguity.

Labeled multiline input; real candidate results, row counts and ambiguity in text; keyboard-accessible inspection. Candidate rows fade briefly on new evidence; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-delimiter-sniffer` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./delimiter-sniffer`.

`countColumns(text, symbol)` returns quote-aware record widths for a supported candidate; `sniffDelimiter(text)` recommends only one consistent detector, marks multiple matches as ambiguous, and never guesses when evidence is inadequate. `mountDelimiterSniffer(root)` exposes copied state/destroy and `koma-delimiter-sniffer` events. This is evidence-based detection, not a duplicate import preview.
