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
      await page.keyboard.press("Tab");
      const field = page.getByLabel("Export label");
      assert(await field.evaluate(element => element === document.activeElement));
      await page.keyboard.type("a".repeat(21));
      await page.keyboard.insertText("紙");
      assert.match(await page.locator("#byte-count").innerText(), /^24 /);
      await page.keyboard.press("Enter");
      assert.match(await page.locator("[data-result]").innerText(), /紙/);
      assert.equal(await field.evaluate(element => new FormData(element.form).get("label")), "a".repeat(21) + "紙");
      await page.keyboard.insertText("🙂");
      assert.match(await page.locator("#byte-count").innerText(), /28 \/ 24 bytes · 4 over/);
      assert.equal(await field.getAttribute("aria-invalid"), "true");
      await page.keyboard.press("Enter");
      assert.equal(await page.locator("[data-result]").innerText(), "");
      const clear = page.getByRole("button", { name: "Clear" });
      await (mobile ? clear.tap() : clear.click());
      assert.equal(await field.inputValue(), "");
      assert(await field.evaluate(element => element === document.activeElement));
      assert.match(await page.locator("#byte-count").innerText(), /^0 /);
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
