const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'gallery-density';
const files = ['index.html', slug + '.css', slug + '.js', 'last-train.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const sourceOnly = process.argv.includes('--source-only');
if (!sourceOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'last-train.webp'));
  assert.equal(artwork.toString('ascii', 0, 4), 'RIFF');
  assert.equal(artwork.toString('ascii', 8, 12), 'WEBP');
}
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
  const executablePath = process.env.CHROMIUM_DIR || process.env.CHROMIUM_BIN;
  const browser = await chromium.launch({ executablePath, args: executablePath?['--no-sandbox','--disable-dev-shm-usage']:[] });
  try {
    for (const width of [930, 390, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 820 }, hasTouch: true, reducedMotion: 'reduce', offline: true });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
      if (!sourceOnly) assert(await page.locator('img').evaluateAll(async images => { await Promise.all(images.map(img=>img.decode())); return images.every(img=>img.naturalWidth>0); }));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
      const comfortable = page.getByRole('radio', { name: 'Comfortable' });
      const compact = page.getByRole('radio', { name: 'Compact' });
      const cards = page.getByRole('list');
      const measure = () => cards.evaluate(list => {
        const [first, second] = list.querySelectorAll('li');
        const firstRect = first.getBoundingClientRect();
        const secondRect = second.getBoundingClientRect();
        return {
          gap: secondRect.top - firstRect.bottom,
          height: firstRect.height,
          padding: parseFloat(getComputedStyle(first).paddingTop),
          width: firstRect.width,
          aligned: firstRect.left === secondRect.left,
          font: getComputedStyle(first.querySelector('p')).fontSize,
          count: list.querySelectorAll('li').length
        };
      });
      const formValue = () => page.locator('form').evaluate(form => new FormData(form).get('density'));
      assert(await comfortable.isChecked());
      assert.equal(await page.getByRole('button',{name:'Reset spacing'}).evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      assert.equal(await formValue(), 'comfortable');
      const before = await measure();
      await comfortable.press('ArrowRight');
      assert(await compact.isChecked());
      assert.equal(await formValue(), 'compact');
      assert.equal(await cards.getAttribute('data-density'), 'compact');
      const after = await measure();
      assert(after.gap < before.gap);
      assert(after.padding < before.padding);
      assert(after.height < before.height);
      assert.equal(after.width, before.width);
      assert(after.aligned && before.aligned);
      assert.equal(after.font, before.font);
      assert.equal(after.count, 3);
      await page.locator('label').filter({ has: comfortable }).tap();
      assert.deepEqual(await measure(), before);
      await page.locator('label').filter({ has: compact }).tap();
      assert.deepEqual(await measure(), after);
      const extra=page.locator('form').evaluate(f=>{
        const input=document.createElement('input');input.type='hidden';input.name='another';input.defaultValue='original';input.value='changed';
        // Use a text control so value and defaultValue are independently resettable.
        input.type='text';input.hidden=true;input.defaultValue='original';input.value='changed';f.append(input);
      });
      await extra;
      await page.getByRole('button', { name: 'Reset spacing' }).tap();
      await page.waitForFunction(()=>document.querySelector('.cards').dataset.density==='comfortable');
      assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('another')),'original');
      assert.deepEqual(await measure(), before);
      assert.equal(await formValue(), 'comfortable');
      assert.deepEqual(errors, []);
      await context.close();
      console.log(`${slug}: ${sourceOnly?'source-only layout and controls':'browser'} passed at ${width}px`);
    }
  } finally {
    await browser.close();
  }
}

if (!sourceOnly) {
  checkPackage();
  console.log(slug + ': source and offline pack/install passed');
}
if (sourceOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE) {
  checkBrowser().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
