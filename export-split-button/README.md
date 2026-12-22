# Export Split Button

Local text and JSON downloads from a split button for Koma Press UI. Open `index.html` directly in a browser. Artwork and styles are bundled, and the demo has no runtime dependencies.

Use Download text to export the displayed fictional notes. Open More export formats by clicking or tapping, or with Enter, Space, Up, or Down. Choose Download JSON to export the same notes as JSON. Escape closes the menu and returns focus to the trigger. Downloads use browser-generated Blob URLs, which are revoked after the browser has time to start the download.

Run `npm test` for the source and offline package checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed for browser checks. Set `CHROMIUM_BIN` to use a specific Chromium binary.
