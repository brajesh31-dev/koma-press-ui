# Horizontal Tab Overflow

Open `index.html` offline. Choose a station with the tabs or use Arrow Left, Arrow Right, Home and End. Swipe the strip or use the side buttons to see more tabs. Scrolling keeps the current panel selected.

The scroll buttons only move the strip, not the selection. Press an arrow inside the tab list to move focus and activate the next or previous tab, and Home or End to jump to either end. Side scrolling is immediate when reduced motion is enabled.

Run `node verify.cjs --pack` for Chromium and a clean offline local install. Use `CHROMIUM_DIR` for an explicit browser binary, `PLAYWRIGHT_MODULE` for a module path, and `TABS_SCREENSHOT` to save a desktop screenshot. Registry publication is not implied.
