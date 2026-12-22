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
      const range = page.getByRole("slider");
      const proof = page.locator("[data-proof]");
      const fontSize = () => proof.evaluate(element => parseFloat(getComputedStyle(element).fontSize));
      const baseline = await fontSize();
      assert(await range.evaluate(element => element === document.activeElement));
      await page.keyboard.press("End");
      assert.equal(await range.getAttribute("aria-valuetext"), "160 percent");
      assert(Math.abs(await fontSize() - baseline * 1.6) < 0.1);
      assert(await fits());
      await page.keyboard.press("Home");
      assert.equal(await range.inputValue(), "80");
      const bounds = await range.boundingBox();
      const input = mobile ? page.touchscreen : page.mouse;
      await input[mobile ? "tap" : "click"](bounds.x + bounds.width * .75, bounds.y + bounds.height / 2);
      assert(Number(await range.inputValue()) > 100);
      const reset = page.getByRole("button", { name: "Reset size" });
      await (mobile ? reset.tap() : reset.click());
      assert.equal(await range.inputValue(), "100");
      await page.waitForFunction(() => document.querySelector("[data-proof]").style.getPropertyValue("--proof-scale") === "1");
      assert.equal(await fontSize(), baseline);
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
