# Section Index

Sticky, scroll-aware navigation for a long-form chapter or documentation page. Lens, Charts, and Harbor are ordinary fragment links: they still work without scripting. Deliberate activation moves focus into the destination section; scrolling only updates the marked location, not the address or focus.

Include `section-index.css` and the deferred `section-index.js`. Add `data-section-index` to a navigation element and point its fragment-only links at document sections in their reading order. Give destination sections `scroll-margin-top:var(--si-offset,78px)` to leave space below the sticky index; the script measures the current height. Duplicate/broken targets are ignored. The script does not require IntersectionObserver to be available.

The active link has `aria-current="location"`, and color transitions are disabled under reduced motion. The example features original `observatory.webp`. No network requests apart from initial local sources, and no external assets.

Run `node verify.cjs --pack` with Node Playwright and Chromium installed. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` for a custom path; optionally pass a screenshot directory. Planned package `@brajesh31-dev/koma-section-index` is not staged or published.
