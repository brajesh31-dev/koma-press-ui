const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const slug = 'export-split-button';
const files = ['index.html', slug + '.css', slug + '.js', 'loose-leaves.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
const artwork = fs.readFileSync(path.join(__dirname, 'loose-leaves.webp'));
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
      const primary = page.getByRole('button', { name: 'Download text' });
      const formats = page.getByRole('button', { name: 'More export formats' });
      const json = page.getByRole('menuitem', { name: 'Download JSON' });
      const focused = locator => locator.evaluate(el => document.activeElement === el);
      await page.evaluate(() => {
        const make = URL.createObjectURL.bind(URL);
        const revoke = URL.revokeObjectURL.bind(URL);
        window.lifecycle = { created: [], revoked: [] };
        URL.createObjectURL = blob => {
          const url = make(blob);
          window.lifecycle.created.push([url, blob.type]);
          return url;
        };
        URL.revokeObjectURL = url => {
          window.lifecycle.revoked.push(url);
          revoke(url);
        };
      });
      async function capture(action, filename) {
        const [download] = await Promise.all([page.waitForEvent('download'), action()]);
        assert.equal(download.suggestedFilename(), filename);
        assert.equal(await download.failure(), null);
        const stream = await download.createReadStream();
        const chunks = [];
        for await (const chunk of stream) chunks.push(chunk);
        return Buffer.concat(chunks);
      }
      const title = 'The Lantern Errand';
      const notes = [
        'Follow the lantern through the rain before the bridge scene.',
        'Return to the quiet panel where the courier folds the map.'
      ];
      const plain = await capture(() => primary.press('Enter'), 'lantern-errand-notes.txt');
      assert.deepEqual(plain, Buffer.from([title, '', '1. ' + notes[0], '2. ' + notes[1], ''].join('\n')));
      await formats.press('ArrowDown');
      assert.equal(await formats.getAttribute('aria-expanded'), 'true');
      assert(await focused(json));
      await json.press('Escape');
      assert(await json.isHidden());
      assert(await focused(formats));
      await formats.press('ArrowUp');
      await json.press('Shift+Tab');
      assert(await json.isHidden());
      assert(await focused(primary));
      await formats.tap();
      assert(await focused(json));
      const structured = await capture(() => json.tap(), 'lantern-errand-notes.json');
      assert.deepEqual(structured, Buffer.from(JSON.stringify({ title, notes }, null, 2) + '\n'));
      assert(await json.isHidden());
      assert(await focused(formats));
      await formats.press('Space');
      assert(await focused(json));
      await page.locator('h2').tap();
      assert(await json.isHidden());
      await page.waitForFunction(() => window.lifecycle.revoked.length === 2);
      const lifecycle = await page.evaluate(() => window.lifecycle);
      assert.deepEqual(lifecycle.created.map(item => item[1]), ['text/plain;charset=utf-8', 'application/json']);
      assert.deepEqual(lifecycle.revoked, lifecycle.created.map(item => item[0]));
      assert.equal(await page.locator('a[download]').count(), 0);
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
