# Panel Zoom

Artwork viewer with zoom and constrained pan for Koma Press UI. Open `index.html` directly in a browser. The demo bundles its artwork and uses system fonts, with no runtime dependencies.

Use the zoom buttons or native range to change magnification in 25% increments from 100% to 300%. Drag with a mouse or touch, or focus the artwork and use the arrow keys to pan. Reset returns to 100% and centers the illustration.

Run `npm test` for the source and packaging checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed to exercise the demo in a browser. Set `CHROMIUM_BIN` if using system Chromium.
