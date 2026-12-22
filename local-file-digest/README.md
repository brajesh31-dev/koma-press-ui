# Local File Digest

Choose a local file to see its exact size and SHA-256 digest. The browser reads the file in memory and uses Web Crypto on localhost or HTTPS. Cancelling the file picker preserves a previous result. Reset removes the selected file and invalidates unfinished work.

Serve this folder with a local static server and open `index.html`. The demo has no remote dependencies. Run `node verify.cjs` with Playwright and Chromium installed. Set `CHROMIUM_DIR` to use a particular Chromium executable.
