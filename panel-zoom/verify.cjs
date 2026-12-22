const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'panel-zoom';
const files = ['index.html', slug + '.css', slug + '.js', 'headland.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const artwork = fs.readFileSync(path.join(__dirname, 'headland.webp'));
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
      const cdp = await context.newCDPSession(page);
      async function touchDrag(x, y, distance) {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + distance, y }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }
      const range = page.getByRole('slider');
      const viewport = page.getByRole('region', { name: 'Artwork viewport' });
      const img = page.locator('img');
      const transform = () => img.evaluate(el => {
        const matrix = new DOMMatrix(getComputedStyle(el).transform);
        return [matrix.a, matrix.e, matrix.f];
      });
      assert(await page.getByRole('button', { name: 'Zoom out' }).isDisabled());
      await page.getByRole('button', { name: 'Zoom in' }).click();
      assert.equal(await range.inputValue(), '125');
      await range.press('End');
      assert.equal(await range.inputValue(), '300');
      assert(await page.getByRole('button', { name: 'Zoom in' }).isDisabled());
      assert.deepEqual(await transform(), [3, 0, 0]);
      await viewport.press('ArrowRight');
      assert((await transform())[1] < 0);
      const box = await viewport.boundingBox();
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      const before = (await transform())[1];
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + 58, y);
      await page.mouse.up();
      assert((await transform())[1] > before + 20);
      const afterMouse = (await transform())[1];
      await touchDrag(x, y, -70);
      assert((await transform())[1] < afterMouse - 20);
      for (let i = 0; i < 55; i++) await viewport.press('ArrowRight');
      const imgBounds = await img.boundingBox();
      assert(Math.abs(imgBounds.x + imgBounds.width - box.x - box.width) < 2);
      await page.getByRole('button', { name: 'Reset' }).click();
      assert.deepEqual(await transform(), [1, 0, 0]);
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
