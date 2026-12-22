# Display Empty State

Serve this directory over HTTP and open `index.html`. Install `@brajesh31-dev/koma-display-empty-state` to reuse it. The package exports the module at its root, the stylesheet at `/style.css`, and the demo at `/demo`. Keep the accompanying WebP beside the demo HTML.

The current shelf starts with two ready proofs. The next-season shelf starts with no data. The Drafts view starts empty on the current shelf. Search is case-insensitive and works inside the selected shelf and view. Clear search restores those results; Show all proofs clears the view and search. Create local draft adds a real in-memory record on the selected shelf and focuses it. Reloading restores the seeded data.

Run `node verify.cjs` with Playwright and Chromium installed. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` to reuse an existing installation. Set `SCREENSHOT_DIR` to capture screenshots.
