const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'reference-url';
const files = ['index.html', slug + '.css', slug + '.js', 'card-archive.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const artwork = fs.readFileSync(path.join(__dirname, 'card-archive.webp'));
assert.equal(artwork.toString('ascii', 0, 4), 'RIFF');
assert.equal(artwork.toString('ascii', 8, 12), 'WEBP');
execFileSync(process.execPath, ['--check', path.join(__dirname, slug + '.js')]);

function checkPackage() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'koma-' + slug + '-'));
  const env = { ...process.env, npm_config_cache: path.join(temp, 'cache') };
  try {
    const [packed] = JSON.parse(execFileSync('npm', ['pack', '--offline', '--ignore-scripts', '--json', '--pack-destination', temp], { cwd: __dirname, env }));
    assert.deepEqual(packed.files.map(file => file.path).sort(), files.slice().sort());
    execFileSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-save', '--no-package-lock', './' + packed.filename], { cwd: temp, env });
    for (const file of files) {
      assert.deepEqual(
        fs.readFileSync(path.join(temp, 'node_modules', manifest.name, file)),
        fs.readFileSync(path.join(__dirname, file))
      );
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

async function checkBrowser() {
  const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_BIN || process.env.CHROMIUM_DIR || undefined });
  try {
    for (const width of [930, 390, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 820 }, hasTouch: true, reducedMotion: 'reduce', offline: true });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
      await page.waitForFunction(() => document.querySelector('img').naturalWidth > 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
      const input = page.getByRole('textbox', { name: 'Reference URL' });
      const save = page.getByRole('button', { name: 'Save reference' });
      const preview = page.getByRole('region', { name: 'Link preview' });
      const requests = [];
      page.on('request', request => { if (/^https?:/i.test(request.url())) requests.push(request.url()); });
      assert.equal(await input.getAttribute('type'), 'url');
      await input.press('Enter');
      assert.equal(await page.locator('#error').textContent(), 'Enter a reference URL.');
      for (const invalid of ['ftp://example.org/s', 'javascript:alert(1)', 'example.org/s', 'https:/example.org', 'http://[broken']) {
        await input.fill(invalid);
        await input.press('Enter');
        assert.equal(await input.getAttribute('aria-invalid'), 'true');
        assert(await preview.isHidden());
      }
      const exact = 'HTTPS://EXAMPLE.org:443/Proof/%e3%81%82?view=Ink%20Red#Koma';
      await input.fill(exact);
      await save.tap();
      assert.equal(await input.inputValue(), exact);
      assert.equal(await page.locator('#address').textContent(), exact);
      assert.equal(await page.locator('#host').textContent(), 'example.org');
      assert(await preview.isVisible());
      await input.fill('http://example.org:8080/local');
      await input.press('Enter');
      assert.equal(await page.locator('#host').textContent(), 'example.org:8080');
      await page.getByRole('button', { name: 'Clear' }).tap();
      assert(await preview.isHidden());
      assert.equal(await input.inputValue(), '');
      assert(await input.evaluate(el => document.activeElement === el));
      assert.deepEqual(requests, []);
      assert.equal(context.pages().length, 1);
      assert.deepEqual(errors, []);
      await context.close();
      console.log(`${slug}: browser passed at ${width}px`);
    }
  } finally {
    await browser.close();
  }
}

checkPackage();
console.log(slug + ': source and offline pack/install passed');
if (process.argv.includes('--browser')) {
  checkBrowser().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
