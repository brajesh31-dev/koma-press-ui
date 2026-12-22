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
      const field = page.getByRole("textbox", { name: "Print reference" });
      const form = page.locator("form");
      const value = () => form.evaluate(element => new FormData(element).get("reference"));
      const status = page.locator("[role=status]");
      assert(await field.evaluate(element => element === document.activeElement));
      await page.keyboard.type("00");
      await page.keyboard.press("Enter");
      assert.equal(await field.getAttribute("aria-invalid"), "true");
      assert.equal(await status.innerText(), "");
      await field.press("Control+a");
      await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.evaluate(() => navigator.clipboard.writeText("001 (002) 0034"));
      await field.press("Control+v");
      await page.waitForFunction(() => document.querySelector("[type=tel]").value === "001-002-0034");
      assert.equal(await value(), "0010020034");
      await field.evaluate(element => element.setSelectionRange(4, 7));
      await page.keyboard.type("009");
      assert.equal(await field.inputValue(), "001-009-0034");
      assert.equal(await value(), "0010090034");
      await activate(page.getByRole("button", { name: "Use reference" }));
      assert.equal(await status.innerText(), "Reference 0010090034 accepted.");
      await field.focus();
      await field.evaluate(element => element.setSelectionRange(4, 4));
      await page.keyboard.press("Backspace");
      assert.equal(await field.inputValue(), "000-090-034");
      await field.press("End");
      await page.keyboard.type("12");
      assert.equal(await field.getAttribute("aria-invalid"), "true");
      await activate(page.getByRole("button", { name: "Reset reference" }));
      assert.equal(await field.inputValue(), "");
      assert.equal(await value(), "");
      assert.equal(await field.getAttribute("aria-invalid"), null);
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
