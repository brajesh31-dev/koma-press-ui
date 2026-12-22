# Ink Swatches

The named radio buttons expose their exact hex value as the ink entry in FormData and paint the sample with the selected color. Moss is disabled. Clear removes the ink entry and Reset restores Carbon.

Serve the folder with a local static server and open `index.html`. No remote assets or dependencies are needed in the browser. Run `node verify.cjs` with Playwright and Chromium installed. Set `CHROMIUM_DIR` to use a specific Chromium executable.
