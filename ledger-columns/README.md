# Ledger Columns

Native artwork inventory with selectable table columns for Koma Press UI. Open `index.html` directly in a browser. Artwork and styles are bundled, and the demo has no runtime dependencies.

Toggle Component, Source file, and Format with their labeled checkboxes. Title stays visible. Reset columns restores Component and Source file and hides Format. The rows catalog files in the existing Koma Press UI Panel Cut and Speech Note packages.

Run `npm test` for the source and offline package checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed for the browser checks. Set `CHROMIUM_BIN` to use a specific Chromium binary.
