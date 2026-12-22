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
      const form = page.locator("form");
      const morning = page.getByRole("checkbox", { name: /Morning Edition/ });
      const workshop = page.getByRole("checkbox", { name: /Workshop Notes/ });
      const dispatch = page.getByRole("checkbox", { name: /Special Dispatch/ });
      const values = () => form.evaluate(element => Object.fromEntries(new FormData(element)));
      assert(await morning.evaluate(element => element === document.activeElement));
      assert.deepEqual(await values(), { "morning-edition": "daily" });
      await page.keyboard.press("Space");
      assert.deepEqual(await values(), {});
      await activate(workshop);
      await activate(dispatch);
      assert.deepEqual(await values(), { "workshop-notes": "weekly", "special-dispatch": "occasional" });
      assert.match(await page.locator("[role=status]").innerText(), /^2 of 3/);
      await activate(workshop);
      assert.deepEqual(await values(), { "special-dispatch": "occasional" });
      await activate(page.getByRole("button", { name: "Reset preferences" }));
      await page.waitForFunction(() => document.querySelector("[role=status]").textContent.startsWith("1 of 3"));
      assert.deepEqual(await values(), { "morning-edition": "daily" });
      assert(await morning.isChecked());
      assert(!(await dispatch.isChecked()));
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
