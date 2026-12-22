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
      const carbon = page.getByRole("radio", { name: "Carbon" });
      const vermilion = page.getByRole("radio", { name: "Vermilion" });
      const ochre = page.getByRole("radio", { name: "Ochre" });
      const form = page.locator("form");
      const value = () => form.evaluate(element => new FormData(element).get("ink"));
      const sample = () => page.locator("[data-sample]").evaluate(element => getComputedStyle(element).backgroundColor);
      assert(await carbon.evaluate(element => element === document.activeElement));
      assert.equal(await value(), "#24201D");
      await page.keyboard.press("ArrowRight");
      assert(await vermilion.isChecked());
      assert.equal(await value(), "#B43224");
      assert.equal(await sample(), "rgb(180, 50, 36)");
      await activate(ochre);
      assert.equal(await value(), "#B77C28");
      assert.equal(await sample(), "rgb(183, 124, 40)");
      assert(await page.getByRole("radio", { name: /Moss/ }).isDisabled());
      await page.keyboard.press("ArrowRight");
      assert(await carbon.isChecked());
      await activate(page.getByRole("button", { name: "Clear selection" }));
      assert.equal(await value(), null);
      assert.equal(await sample(), "rgba(0, 0, 0, 0)");
      await activate(page.getByRole("button", { name: "Reset palette" }));
      await page.waitForFunction(() => document.querySelector("[data-sample]").style.getPropertyValue("--swatch") === "#24201D");
      assert.equal(await value(), "#24201D");
      assert.equal(await sample(), "rgb(36, 32, 29)");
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
