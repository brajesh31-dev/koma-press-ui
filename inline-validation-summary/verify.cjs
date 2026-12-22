const COMPONENT = 'koma-inline-validation-summary';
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
  const title = page.getByRole('textbox', { name: /Edition title/ });
  const email = page.getByRole('textbox', { name: /Contact email/ });
  const check = page.getByRole('button', { name: 'Check intake' });
  const reset = page.getByRole('button', { name: 'Reset' });
  const summary = page.locator('[data-summary]');
  const links = summary.getByRole('link');
  const focused = locator => locator.evaluate(element => document.activeElement === element);
  const titleError = 'Enter an edition title.';
  const missingEmail = 'Enter a contact email.';
  const invalidEmail = 'Enter a valid email address, such as editor@example.com.';
  assert.equal(await summary.isVisible(), false);
  assert.equal(await form.evaluate(element => element.checkValidity()), false);
  await activate(check);
  assert.equal(await focused(summary), true);
  assert.deepEqual(await links.allTextContents(), [titleError, missingEmail]);
  assert.equal(await title.getAttribute('aria-invalid'), 'true');
  assert.equal(await email.getAttribute('aria-describedby'), 'intake-email-error');
  assert.equal(await page.locator('#intake-title-error').textContent(), titleError);

  await page.keyboard.press('Tab');
  assert.equal(await focused(links.first()), true);
  await page.keyboard.press('Enter');
  assert.equal(await focused(title), true);
  await activate(links.nth(1));
  assert.equal(await focused(email), true);
  await email.fill('incorrect');
  assert.equal(await email.evaluate(element => element.validity.typeMismatch), true);
  assert.deepEqual(await links.allTextContents(), [titleError, invalidEmail]);
  assert.equal(await page.locator('#intake-email-error').textContent(), invalidEmail);
  await title.fill('   ');
  assert.deepEqual(await links.allTextContents(), [titleError, invalidEmail]);
  await title.fill('Paper & Ink');
  assert.deepEqual(await links.allTextContents(), [invalidEmail]);
  assert.equal(await title.getAttribute('aria-invalid'), null);
  await email.fill('editor@example.com');
  assert.equal(await summary.isVisible(), false);
  await email.press('Enter');
  assert.equal(await page.getByRole('status').textContent(), 'Intake is valid. Nothing was sent.');
  assert.equal(await form.evaluate(element => element.checkValidity()), true);
  assert.deepEqual(await form.evaluate(element => Object.fromEntries(new FormData(element))), {
    title: 'Paper & Ink', email: 'editor@example.com',
  });

  await activate(reset);
  await page.waitForFunction(() => document.querySelector('[data-status]').textContent === '');
  assert.equal(await title.inputValue(), '');
  assert.equal(await email.inputValue(), '');
  assert.equal(await summary.isVisible(), false);
  assert.equal(await email.getAttribute('aria-describedby'), null);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await title.evaluate(element => getComputedStyle(element).transitionDuration), '0s');
  await activate(check);
  assert.deepEqual(await links.allTextContents(), [titleError, missingEmail]);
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
