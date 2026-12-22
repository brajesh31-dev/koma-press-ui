# Reference URL

Native URL input with a local text preview for Koma Press UI. Open `index.html` directly in a browser. Artwork and styles are bundled, and the demo has no runtime dependencies.

Enter a complete HTTP or HTTPS URL and choose Save reference or press Enter. The preview prints the parsed host and the exact value from the browser's native URL input. The browser trims surrounding whitespace in this input type. The preview creates no link, navigation, or network requests. Clear removes the saved preview and returns focus to the field. Values are scoped to the current page.

Run `npm test` for the source and offline package checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed for browser checks. Set `CHROMIUM_BIN` to use a specific Chromium binary.
