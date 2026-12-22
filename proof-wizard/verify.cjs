const COMPONENT = 'koma-proof-wizard';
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
  const next = page.getByRole('button', { name: 'Next' });
  const back = page.getByRole('button', { name: 'Back' });
  const title = page.getByLabel('Edition title');
  const stock = page.getByLabel('Paper stock');
  const copies = page.getByLabel('Proof copies');
  const heading = () => page.locator('[data-step]:not([hidden]) h2');
  const step = async name => {
    assert.equal(await heading().textContent(), name);
    assert.equal(await page.locator('[aria-current="step"]').count(), 1);
  };
  const focused = control => control.evaluate(element => element === document.activeElement);

  await activate(next);
  await step('Name the edition');
  assert.equal(await focused(title), true);
  await title.fill('   ');
  await title.press('Enter');
  await step('Name the edition');
  await title.fill('Ink & <paper>  ');
  await title.press('Enter');
  await step('Set the print specs');
  assert.equal(await focused(heading()), true);
  await activate(next);
  assert.equal(await focused(stock), true);
  await stock.selectOption('newsprint');
  await activate(next);
  assert.equal(await focused(copies), true);
  for (const invalid of ['0', '21', '1.5']) {
    await copies.fill(invalid);
    await activate(next);
    await step('Set the print specs');
  }
  await copies.fill('04');
  await activate(next);
  await step('Review the proof ticket');
  assert.deepEqual(await formValues(), { title: 'Ink & <paper>  ', stock: 'newsprint', copies: '04' });
  assert.equal(await page.locator('[data-review=title]').textContent(), 'Ink & <paper>  ');
  assert.equal(await page.locator('[data-review=stock]').textContent(), 'Warm newsprint');
  assert.equal(await page.locator('[data-review=copies]').textContent(), '04');
  assert.equal(await page.locator('[data-review=title] *').count(), 0);
  assert.equal(await next.isVisible(), false);
  assert.equal(await form.evaluate(element => element.dispatchEvent(new Event('submit', { cancelable: true }))), false);

  await activate(back);
  await step('Set the print specs');
  assert.equal(await copies.inputValue(), '04');
  await activate(back);
  assert.equal(await title.inputValue(), 'Ink & <paper>  ');
  await title.fill('Night edition');
  await activate(next);
  assert.equal(await stock.inputValue(), 'newsprint');
  await stock.selectOption('vellum');
  await copies.fill('2');
  await activate(next);
  assert.deepEqual(await formValues(), { title: 'Night edition', stock: 'vellum', copies: '2' });
  assert.equal(await page.locator('[data-review=title]').textContent(), 'Night edition');
  assert.equal(await page.locator('[data-review=stock]').textContent(), 'Translucent vellum');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await back.evaluate(element => getComputedStyle(element).transitionDuration), '0s');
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
      await verify(page, control => width < 500 ? control.tap() : control.click());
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
