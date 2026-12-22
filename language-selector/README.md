# Language Selector

Serve the package directory over HTTP and open `index.html`. Choose English, Japanese, or Arabic to translate the harbor dispatch, including the departure label, displayed time, and illustration description. The dispatch sets its own `lang` and `dir` attributes, with right-to-left layout for Arabic. The surrounding language controls remain in English.

`new FormData(form).get('language')` returns `en`, `ja`, or `ar`. Reset restores English and its left-to-right layout. Translations are bundled locally. The module auto-mounts forms marked `[data-language-selector]` and exports `mountLanguageSelector(form)` for manual mounting.

Run `npm test` with Playwright and Chromium available. Set `PLAYWRIGHT_MODULE` to a local Playwright module path and `CHROMIUM_PATH` to a local Chromium executable if needed. The verifier uses local package files and makes no network requests.

The included original `lantern-ferry.webp` illustration depicts a fictional stone harbor under a vermilion moon (1536 × 1024). Run `node verify.cjs --pack` for the full artwork, translation, direction, FormData and offline package checks at 930, 390 and 320 px.
