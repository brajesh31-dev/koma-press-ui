# Proof Wizard

Install with `npm install @brajesh31-dev/koma-proof-wizard` or serve this folder over HTTP and open `index.html`.

Use the markup from `index.html` with the standalone module and stylesheet. The enclosing demo form uses `novalidate` so the wizard can call native validation only on the active step. Navigation preserves the actual form fields, including when a section is hidden. The exact `FormData` keys are `title`, `stock` (one of `ivory`, `newsprint`, `vellum`), and `copies` (a string representing a whole number from 1 through 20). The review displays the stock label and the original title and quantity. Back reopens the fields for editing. The form intercepts submission, and the final step is a local review.

The package exports the module at its root, the stylesheet at `/style.css`, and the demo at `/demo`. Keep the WebP illustration beside the demo HTML when copying the demo.

Run `node verify.cjs` with Playwright and Chromium available. Use `PLAYWRIGHT_MODULE` for an alternate module location, `CHROMIUM_DIR` for a system Chromium executable, and `SCREENSHOT_DIR` to save captures.
