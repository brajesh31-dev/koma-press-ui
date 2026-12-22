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
      const input = page.getByLabel("Choose a file");
      const status = page.locator("[role=status]");
      const digest = page.locator("[data-hash]");
      const requests = [];
      page.on("request", request => requests.push(request.url()));
      assert(await input.evaluate(element => element === document.activeElement));
      const [chooser] = await Promise.all([
        page.waitForEvent("filechooser"),
        mobile ? input.tap() : page.keyboard.press("Space")
      ]);
      await chooser.setFiles({name:"abc.txt", mimeType:"text/plain", buffer:Buffer.from("abc")});
      const abc = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";
      await page.waitForFunction(expected => document.querySelector("[data-hash]").textContent === expected, abc);
      assert.equal(await page.locator("[data-name]").innerText(), "abc.txt");
      assert.equal(await page.locator("[data-size]").innerText(), "3 bytes");
      await input.dispatchEvent("cancel");
      assert.equal(await digest.innerText(), abc);
      await input.setInputFiles({name:"empty.txt",mimeType:"text/plain",buffer:Buffer.alloc(0)});
      const empty = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
      await page.waitForFunction(expected => document.querySelector("[data-hash]").textContent === expected, empty);
      assert.equal(await page.locator("[data-size]").innerText(), "0 bytes");
      await activate(page.getByRole("button", { name: "Reset file" }));
      assert.equal(await input.inputValue(), "");
      assert.equal(await status.innerText(), "No file selected.");
      assert(await page.locator("[data-result]").isHidden());
      assert.deepEqual(requests, []);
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
