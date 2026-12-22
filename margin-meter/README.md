# Margin Meter

Serve this directory over HTTP and open `index.html`. To reuse it, install `@brajesh31-dev/koma-margin-meter` and copy the markup from the demo. The package exports the module at its root, the styling at `/style.css`, and the demonstration at `/demo`. Keep the accompanying WebP beside the demo HTML.

The native range input writes a whole-number pixel margin to both inline sides of the writing sheet via `--writing-margin`. The component's read-only `value` gives the number, the output shows pixels, and `FormData` stores the exact string under `margin`. The demo ranges from 0 to 48 px in 1 px steps and resets to 24 px. The preview updates immediately throughout pointer, touch, and keyboard input.

Run `node verify.cjs` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` to use an existing installation. Set `SCREENSHOT_DIR` to save browser evidence.
