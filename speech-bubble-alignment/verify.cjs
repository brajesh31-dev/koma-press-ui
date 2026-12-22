const COMPONENT = 'koma-speech-bubble-alignment';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp' };
const server = http.createServer(async (request, response) => {
  const file = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  if (!/^(?:assets\/)?[\w.-]+\.(?:html|css|js|webp)$/.test(file)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const bytes = await fs.readFile(path.join(__dirname, file));
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] }).end(bytes);
  } catch {
    response.writeHead(404).end();
  }
});

async function verify(page, activate) {
  const form = page.locator('form');
  const formValues = () => form.evaluate(element => Object.fromEntries(new FormData(element)));
  const component = page.locator('koma-speech-bubble-alignment');
  const choices = page.getByRole('radio');
  const center = page.locator('label').filter({ hasText: 'Center' });
  const reset = page.getByRole('button', { name: 'Reset' });
  const check = async (value) => {
    assert.deepEqual(await formValues(), { alignment: value });
    assert.equal(await component.evaluate(element => element.value), value);
    assert.deepEqual(await page.locator('[data-preview] p').evaluateAll(paragraphs =>
      paragraphs.map(paragraph => getComputedStyle(paragraph).textAlign)), [value, value]);
  };
  assert.equal(await choices.count(), 3);
  await check('left');
  await page.keyboard.press('Tab');
  assert.equal(await choices.first().evaluate(element => document.activeElement === element), true);
  await page.keyboard.press('ArrowRight');
  await check('center');
  await page.keyboard.press('ArrowRight');
  await check('right');
  await page.keyboard.press('ArrowLeft');
  await check('center');
  await activate(page.locator('label').filter({ hasText: 'Right' }));
  await check('right');
  await activate(center);
  await check('center');
  await activate(reset);
  await page.waitForFunction(() => document.querySelector('[data-preview]').dataset.alignment === 'left');
  await check('left');
  await activate(center);
  await check('center');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await center.locator('span').evaluate(element => getComputedStyle(element).transitionDuration), '0s');
}

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CHROMIUM_DIR || undefined,
      args: process.env.CHROMIUM_DIR ? ['--no-sandbox'] : [],
    });
    for (const width of [930, 390, 320]) {
      const context = await browser.newContext({
        viewport: { width, height: 850 },
        hasTouch: width < 500,
        isMobile: width < 500,
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const url = 'http://127.0.0.1:' + server.address().port + '/';
      await page.goto(url);
      await page.evaluate(name => customElements.whenDefined(name), COMPONENT);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.locator('img').evaluate(image => image.decode());
      await verify(page, (control, options) => width < 500 ? control.tap(options) : control.click(options));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.equal(page.url(), url);
      assert.deepEqual(errors, []);
      if (process.env.SCREENSHOT_DIR) {
        await page.screenshot({ path: path.join(process.env.SCREENSHOT_DIR, COMPONENT.slice(5) + '-' + width + '.png'), fullPage: true });
      }
      await context.close();
      console.log(COMPONENT + ' passed at ' + width + 'px');
    }
  } finally {
    await browser?.close();
    server.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
