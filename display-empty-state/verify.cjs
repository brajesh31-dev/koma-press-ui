const COMPONENT = 'koma-display-empty-state';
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
  const archive = page.locator('koma-display-empty-state');
  const shelf = page.getByLabel('Shelf', { exact: true });
  const view = page.getByLabel('Show', { exact: true });
  const search = page.getByRole('searchbox');
  const results = page.getByRole('list', { name: 'Proofs' }).getByRole('listitem');
  const title = page.locator('[data-heading]');
  const state = async (key, heading) => {
    assert.equal(await archive.getAttribute('data-state'), key);
    assert.equal(await title.textContent(), heading);
    assert.equal(await results.count(), 0);
  };
  const names = () => results.locator('strong').allTextContents();
  const focused = locator => locator.evaluate(element => document.activeElement === element);

  await state('empty', 'No proofs in this view');
  await page.keyboard.press('Tab');
  assert.equal(await focused(shelf), true);
  await page.keyboard.press('Tab');
  assert.equal(await focused(view), true);
  await page.keyboard.press('Tab');
  assert.equal(await focused(search), true);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.equal(await focused(view), true);
  assert.deepEqual(await names(), ['After the last train', 'Red paper moon']);

  await search.fill('   MoOn   ');
  assert.deepEqual(await names(), ['Red paper moon']);
  await search.fill('snow');
  await state('no-match', 'No titles match');
  await activate(page.getByRole('button', { name: 'Clear search' }));
  assert.equal(await focused(search), true);
  assert.deepEqual(await names(), ['After the last train', 'Red paper moon']);
  await shelf.selectOption('spare');
  await state('no-data', 'This shelf is empty');
  await activate(page.getByRole('button', { name: 'Create local draft' }));
  assert.equal(await archive.getAttribute('data-state'), 'populated');
  assert.equal(await view.inputValue(), 'draft');
  assert.equal(await focused(results.first()), true);
  assert.deepEqual(await names(), ['Untitled draft 1']);
  assert.equal(await page.getByRole('status').textContent(), 'Created Untitled draft 1 locally. 1 proof shown.');
  await shelf.selectOption('active');
  await state('empty', 'No proofs in this view');
  await activate(page.getByRole('button', { name: 'Create local draft' }));
  assert.deepEqual(await names(), ['Untitled draft 2']);
  await view.selectOption('all');
  assert.deepEqual(await names(), ['After the last train', 'Red paper moon', 'Untitled draft 2']);
  await shelf.selectOption('spare');
  assert.deepEqual(await names(), ['Untitled draft 1']);

  const url = page.url();
  await page.reload();
  await page.waitForFunction(() => document.querySelector('koma-display-empty-state').dataset.state === 'empty');
  await view.selectOption('all');
  assert.deepEqual(await names(), ['After the last train', 'Red paper moon']);
  await search.fill('not-a-match');
  await state('no-match', 'No titles match');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.getByRole('button', { name: 'Clear search' }).evaluate(element => getComputedStyle(element).transitionDuration), '0s');
  assert.equal(page.url(), url);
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
