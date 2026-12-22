# Jump to Page

Enter a whole page number in the native input, then press Enter or Open. Invalid entries leave the currently open folio in place. Reset returns to the initial folio and the input's focus. The exact input value remains a native FormData field.

Use the `[data-page-case]` scaffold and add a title and summary in each `template[data-pages]` article. The input's range follows the article count. `koma-page-jump` bubbles once per changed page with `{page,title}`; reset and invalid/no-change actions do not emit it. The opened folio is announced through a status region and transitions only when reduced motion is off. There is no navigation request or persistence.

Verify with `node verify.cjs --pack` in a source checkout with Node Playwright and Chromium. Optionally set `CHROMIUM_DIR`. Local package: `npm pack ./jump-to-page`. The npm name `@brajesh31-dev/koma-jump-to-page` is planned, not yet published.
