const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'inline-edit';
const files = ['index.html', slug + '.css', slug + '.js', 'galley.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const artwork = fs.readFileSync(path.join(__dirname, 'galley.webp'));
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
      const edit = page.getByRole('button', { name: 'Edit title' });
      const value = page.locator('#value');
      const input = page.getByRole('textbox', { name: 'Title' });
      const initial = await value.textContent();
      const focused = locator => locator.evaluate(el => document.activeElement === el);
      await edit.press('Enter');
      assert(await focused(input));
      assert.equal(await input.inputValue(), initial);
      await input.fill('    ');
      await input.press('Enter');
      assert.equal(await input.getAttribute('aria-invalid'), 'true');
      assert.equal(await page.locator('#error').textContent(), 'Enter a title.');
      assert(await focused(input));
      await input.fill('界'.repeat(81));
      await input.press('Enter');
      assert.equal(await page.locator('#error').textContent(), 'Use 80 characters or fewer.');
      const exact = '  海  <ink> & proof  ';
      await input.fill(exact);
      await page.getByRole('button', { name: 'Save' }).tap();
      assert.equal(await value.textContent(), exact);
      assert.equal(await value.locator('ink').count(), 0);
      assert(await focused(edit));
      await edit.tap();
      assert.equal(await input.inputValue(), exact);
      await input.fill('Discard with Escape');
      await input.press('Escape');
      assert.equal(await value.textContent(), exact);
      assert(await focused(edit));
      await edit.tap();
      await input.fill('Discard with Cancel');
      await page.getByRole('button', { name: 'Cancel' }).tap();
      assert.equal(await value.textContent(), exact);
      assert(await focused(edit));
      await page.getByRole('button', { name: 'Undo last save' }).tap();
      assert.equal(await value.textContent(), initial);
      assert(await focused(edit));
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
