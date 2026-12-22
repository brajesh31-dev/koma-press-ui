const COMPONENT = 'koma-margin-meter';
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
  const component = page.locator('koma-margin-meter');
  const range = page.getByRole('slider', { name: 'Side margins' });
  const preview = page.locator('[data-preview]');
  const check = async (value) => {
    assert.deepEqual(await formValues(), { margin: String(value) });
    assert.equal(await component.evaluate(element => element.value), value);
    assert.equal(await page.locator('output').textContent(), value + ' px');
    assert.deepEqual(await preview.evaluate(element => {
      const css = getComputedStyle(element);
      const copy = element.firstElementChild.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      return [
        element.style.getPropertyValue('--writing-margin'),
        css.paddingInlineStart,
        css.paddingInlineEnd,
        copy.left - box.left - element.clientLeft,
      ];
    }), [value + 'px', value + 'px', value + 'px', value]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  };
  assert.deepEqual(await range.evaluate(element => [element.min, element.max, element.step]), ['0', '48', '1']);
  await check(24);
  await page.keyboard.press('Tab');
  assert.equal(await range.evaluate(element => document.activeElement === element), true);
  await page.keyboard.press('End');
  await check(48);
  await page.keyboard.press('ArrowRight');
  await check(48);
  await page.keyboard.press('Home');
  await check(0);
  await page.keyboard.press('ArrowLeft');
  await check(0);
  await page.keyboard.press('ArrowRight');
  await check(1);
  await page.keyboard.press('ArrowLeft');
  await check(0);
  const { width, height } = await range.boundingBox();
  await activate(range, { position: { x: Math.floor(width * 0.8), y: Math.floor(height / 2) } });
  const moved = Number(await range.inputValue());
  assert.ok(moved > 24 && moved < 48);
  await check(moved);
  await activate(page.getByRole('button', { name: 'Reset margins' }));
  await page.waitForFunction(() => {const preview=document.querySelector('[data-preview]');return document.querySelector('output').value === '24 px' && preview.style.getPropertyValue('--writing-margin')==='24px' && getComputedStyle(preview).paddingInlineStart==='24px';});
  await check(24);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await range.press('ArrowRight');
  await check(25);
  assert.equal(await preview.evaluate(element => getComputedStyle(element).transitionDuration), '0s');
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
