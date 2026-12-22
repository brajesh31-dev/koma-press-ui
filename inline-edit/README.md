# Inline Edit

Inline editor for a local galley record for Koma Press UI. Open `index.html` directly in a browser. Artwork and styles are bundled, and the demo has no runtime dependencies.

Choose Edit title, change the value, then choose Save or press Enter. Cancel and Escape discard the draft. The validator rejects blank or whitespace-only values and values over 80 Unicode code points. Save preserves accepted text exactly. Undo last save restores the previous title. Changes are stored in the current page and reset on reload.

Run `npm test` for the source and offline package checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed for the browser checks. Set `CHROMIUM_BIN` to use a specific Chromium binary.
