# Manga Back-to-Top

A return sign for a nested reading pane, not a fake page jump. Scroll past 160 px to reveal the sign. Activating it restores focus to the pane and moves only that pane to its top; outside page position is unchanged. The button is held visible while focused, then hidden on blur if the pane has moved above the threshold. Reduced-motion users get an instant jump and no entry animation.

Use the demo markup and load the script after the DOM with `defer`. Label the pane and set the button's `aria-controls` to its ID. Supply an optional `data-threshold` in pixels on the frame. Browser test command: `node verify.cjs --pack` with Node Playwright and Chromium, optionally set `CHROMIUM_DIR`.

Pack locally with `npm pack ./manga-back-to-top`. The npm name `@brajesh31-dev/koma-manga-back-to-top` is planned, not yet published.
