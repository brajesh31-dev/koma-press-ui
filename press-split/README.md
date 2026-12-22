# Press Split

Resizable proofing layout with a keyboard-accessible separator for Koma Press UI. Open `index.html` directly in a browser. The demo bundles its artwork and uses system fonts, with no runtime dependencies.

Drag the divider to resize the notes pane between 25% and 65% of available pane width. With the separator focused, use Left and Right to move by two percentage points, Shift with an arrow key to move by ten, Home and End to jump to the limits, or Enter to reset. The Reset width button restores 36%.

Run `npm test` for the source and packaging checks. Run `node verify.cjs --browser` with Playwright and Chromium already installed to exercise the demo in a browser. Set `CHROMIUM_BIN` if using system Chromium.
