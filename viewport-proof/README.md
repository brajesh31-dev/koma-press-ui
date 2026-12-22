# Viewport Proof

Serve the package directory over HTTP and open `index.html`. Use the 320, 390, or 768 px presets, or set any integer width from 280 to 960 px with the slider. The readout measures the actual border-box width of the preview in CSS pixels. A wide proof scrolls within the stage. The proof switches between one and two columns using a container query, while the browser viewport stays at its current size. Reset restores 390 px.

The module auto-mounts forms marked `[data-viewport-proof]` and exports `mountViewportProof(form)` for manual mounting. The demo has no runtime dependencies.

Run `npm test` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` to a local Playwright module path and `CHROMIUM_PATH` to a local Chromium executable if needed. The verifier uses local package files and makes no network requests.

The included original `crop-table.webp` illustration is an inked elevated railway proof on a crop table (1536 × 1024). Standard verification covers the image and behavior at 930, 390, and 320 px. For a source-only diagnostic, use `SKIP_ART_CHECK=1 npm test`; that is not a release gate. No device is emulated; the proof is a resizable CSS container.
