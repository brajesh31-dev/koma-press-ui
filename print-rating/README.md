# Print Rating

Install with `npm install @brajesh31-dev/koma-print-rating` or serve this folder over HTTP and open `index.html`.

Use the markup from `index.html` with the standalone module and stylesheet. Keep the five native radio inputs inside one form with the shared name `rating`. The component's read-only `value` and the form's `FormData` report the exact selected string from `"1"` through `"5"`. An empty selection gives an empty component value and omits `rating` from the form. Clear rating uses native form reset, so the demo restores its initial empty selection. A checked default in copied markup becomes that form's reset value. Native keyboard and touch behavior comes from the radio inputs.

The package exports the module at its root, the stylesheet at `/style.css`, and the demo at `/demo`. Keep the WebP illustration beside the demo HTML when copying the demo.

Run `node verify.cjs` with Playwright and Chromium available. Use `PLAYWRIGHT_MODULE` for an alternate module location, `CHROMIUM_DIR` for a system Chromium executable, and `SCREENSHOT_DIR` to save captures.
