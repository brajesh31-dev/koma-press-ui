# Inline Validation Summary

Serve this directory over HTTP and open `index.html`. Install `@brajesh31-dev/koma-inline-validation-summary` to reuse it. The package exports the module at its root, the stylesheet at `/style.css`, and the demo at `/demo`. Keep the accompanying WebP beside the demo HTML.

Use the form markup from the demo. The required title and email keep their native names and constraints. The component reports a whitespace-only title, a missing email, and an invalid email format. Check intake reveals identical inline and summary messages, and the summary links focus their matching fields without changing the URL. Editing after a check updates the summary; reset clears the messages and form. A valid check stays on the page.

Run `node verify.cjs` with Playwright and Chromium installed. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` to reuse an existing installation. Set `SCREENSHOT_DIR` to capture screenshots.
