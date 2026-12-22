# Speech Bubble Alignment

Serve this directory over HTTP and open `index.html`. To reuse it, install `@brajesh31-dev/koma-speech-bubble-alignment` and copy the markup from the demo. The package exports the module at its root, the styling at `/style.css`, and the demonstration at `/demo`. Keep the accompanying WebP beside the demo HTML.

Native left, center, and right radio choices align every paragraph in the preview. The read-only component value and the form's `FormData` reflect the selected `alignment` string. Native form reset restores the checked default from the markup, which is left in the demo.

Run `node verify.cjs` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` to use an existing installation. Set `SCREENSHOT_DIR` to save browser evidence.
