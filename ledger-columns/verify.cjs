const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'ledger-columns';
const files = ['index.html', slug + '.css', slug + '.js', 'bindery.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const artwork = fs.readFileSync(path.join(__dirname, 'bindery.webp'));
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
      const title = page.getByRole('checkbox', { name: 'Title required' });
      const component = page.getByRole('checkbox', { name: 'Component' });
      const file = page.getByRole('checkbox', { name: 'Source file' });
      const format = page.getByRole('checkbox', { name: 'Format' });
      const headers = () => page.getByRole('columnheader').allTextContents();
      assert(await title.isChecked() && await title.isDisabled());
      assert.deepEqual(await headers(), ['Title', 'Component', 'Source file']);
      await component.press('Space');
      assert.deepEqual(await headers(), ['Title', 'Source file']);
      assert.equal(await page.getByRole('cell', { name: 'Panel Cut' }).count(), 0);
      await file.press('Space');
      assert.deepEqual(await headers(), ['Title']);
      assert.equal(await page.getByRole('rowheader').count(), 4);
      await page.locator('label').filter({ has: format }).tap();
      assert.deepEqual(await headers(), ['Title', 'Format']);
      assert.equal(await page.getByRole('cell', { name: 'WebP', exact: true }).count(), 4);
      const reset = page.getByRole('button', { name: 'Reset columns' });
      await reset.tap();
      assert.deepEqual(await headers(), ['Title', 'Component', 'Source file']);
      assert.equal(await page.getByRole('cell', { name: 'arrival.webp' }).count(), 1);
      assert.equal(await page.getByRole('cell', { name: 'WebP', exact: true }).count(), 0);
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
