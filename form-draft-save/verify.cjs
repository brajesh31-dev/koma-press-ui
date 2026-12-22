const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

async function verify() {
  const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp" };
  const server = http.createServer(async (request, response) => {
    const filename = path.basename(new URL(request.url, "http://localhost").pathname) || "index.html";
    try {
      const contents = await fs.readFile(path.join(__dirname, filename));
      response.writeHead(200, { "Content-Type": mime[path.extname(filename)] || "application/octet-stream" });
      response.end(contents);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || process.env.CHROMIUM_DIR });
    for (const width of [930, 390, 320]) {
      const mobile = width < 600;
      const page = await browser.newPage({
        viewport: { width, height: 850 }, hasTouch: mobile, isMobile: mobile,
        reducedMotion: mobile ? "reduce" : "no-preference"
      });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.goto(`http://127.0.0.1:${server.address().port}/`);
      assert(await page.locator("img").evaluate(img => img.complete && img.naturalWidth > 0));
      const fits = () => page.evaluate(() => document.documentElement.scrollWidth === innerWidth);
      assert(await fits());
      assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), mobile);
      await page.keyboard.press("Tab");
      const activate = locator => mobile ? locator.tap() : locator.click();
      const heading = page.getByLabel("Edition heading");
      const notes = page.getByLabel("Proof notes");
      const remember = page.getByRole("checkbox");
      const status = page.locator("[role=status]");
      const clear = page.getByRole("button", { name: "Clear draft" });
      const key = "koma-press:form-draft-save:v1";
      const stored = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
      assert(await heading.evaluate(element => element === document.activeElement));
      await page.keyboard.type("  First proof  ");
      await notes.fill("Ink on page one\n  Check trim.  ");
      assert.equal(await stored(), null);
      await activate(remember);
      assert.deepEqual(await stored(), { heading:"  First proof  ", notes:"Ink on page one\n  Check trim.  " });
      await notes.fill("  Proof two\nSecond line  ");
      await page.reload();
      assert(await remember.isChecked());
      assert.equal(await heading.inputValue(), "  First proof  ");
      assert.equal(await notes.inputValue(), "  Proof two\nSecond line  ");
      await activate(remember);
      assert.equal(await stored(), null);
      assert.equal(await notes.inputValue(), "  Proof two\nSecond line  ");
      await activate(remember);
      await activate(clear);
      assert.equal(await heading.inputValue(), "");
      assert.equal(await notes.inputValue(), "");
      assert.deepEqual(await stored(), {});
      await page.reload();
      assert.equal(await notes.inputValue(), "");
      assert(await remember.isChecked());
      await page.addInitScript(() => {
        Object.defineProperty(window, "localStorage", { get() { throw new DOMException("Denied", "SecurityError"); } });
      });
      await page.reload();
      assert.match(await status.innerText(), /Could not restore/);
      await activate(remember);
      await heading.fill("Current page proof");
      assert.equal(await heading.inputValue(), "Current page proof");
      assert.match(await status.innerText(), /storage is unavailable/);
      await activate(clear);
      assert.equal(await heading.inputValue(), "");
      assert(await fits());
      assert.deepEqual(errors, []);
      await page.close();
      console.log(`Passed ${width}px keyboard and ${mobile ? "touch with reduced motion" : "pointer"}`);
    }
  } finally {
    await browser?.close();
    await new Promise(resolve => server.close(resolve));
  }
}

verify().catch(error => { console.error(error); process.exitCode = 1; });
