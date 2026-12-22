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
      await page.addInitScript(() => {
        const Audio = window.AudioContext;
        Object.assign(window, { audioProof: { contexts: 0, started: 0, stopped: 0 } });
        class ObservedContext extends Audio {
          constructor() { super(); window.audioProof.contexts++; }
          createGain() {
            const node = super.createGain();
            window.audioProof.node = node;
            return node;
          }
          createOscillator() {
            const node = super.createOscillator();
            const start = node.start.bind(node);
            const stop = node.stop.bind(node);
            node.start = (...args) => { start(...args); window.audioProof.started++; };
            node.stop = (...args) => { stop(...args); window.audioProof.stopped++; };
            return node;
          }
        }
        window.AudioContext = ObservedContext;
      });
      await page.goto(`http://127.0.0.1:${server.address().port}/`);
      assert(await page.locator("img").evaluate(img => img.complete && img.naturalWidth > 0));
      const fits = () => page.evaluate(() => document.documentElement.scrollWidth === innerWidth);
      assert(await fits());
      assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), mobile);
      await page.keyboard.press("Tab");
      const activate = locator => mobile ? locator.tap() : locator.click();
      const level = page.getByRole("slider");
      const play = page.getByRole("button", { name: "Play preview" });
      const mute = page.getByRole("button", { name: "Mute preview" });
      const gain = () => page.evaluate(() => window.audioProof.node.gain.value);
      assert.equal(await page.evaluate(() => window.audioProof.contexts), 0);
      assert(await level.evaluate(element => element === document.activeElement));
      await page.keyboard.press("End");
      assert.equal(await level.inputValue(), "100");
      await activate(play);
      await page.getByRole("button", { name: "Stop preview" }).waitFor();
      assert.equal(await page.evaluate(() => window.audioProof.started), 1);
      assert(Math.abs(await gain() - .075) < .0001);
      await activate(mute);
      assert.equal(await mute.getAttribute("aria-pressed"), "true");
      assert.equal(await gain(), 0);
      await activate(mute);
      assert(Math.abs(await gain() - .075) < .0001);
      await level.press("Home");
      assert.equal(await gain(), 0);
      assert.match(await page.locator("p[role=status]").innerText(), /silent at zero/);
      const rect = await level.boundingBox();
      if (mobile) await page.touchscreen.tap(rect.x + rect.width / 2, rect.y + rect.height / 2);
      else await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
      assert(Math.abs(await gain() - .075 * Number(await level.inputValue()) / 100) < .0001);
      assert(await gain() > 0);
      await activate(page.getByRole("button", { name: "Stop preview" }));
      assert.equal(await page.evaluate(() => window.audioProof.stopped), 1);
      assert.match(await page.locator("p[role=status]").innerText(), /Preview off/);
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
