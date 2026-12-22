const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const functionalOnly = process.argv.includes('--functional-only');

const slug = 'text-direction';
const files = ['index.html', slug + '.css', slug + '.js', 'ribbon-letter.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
if (!functionalOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'ribbon-letter.webp'));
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
  const chromiumPath = process.env.CHROMIUM_DIR || process.env.CHROMIUM_BIN;
  const types = {'/index.html':'text/html', '/text-direction.js':'text/javascript', '/text-direction.css':'text/css', '/ribbon-letter.webp':'image/webp'};
  const server = http.createServer((req,res)=>{
    if (!Object.hasOwn(types,req.url)) {res.writeHead(404).end();return;}
    fs.readFile(path.join(__dirname,req.url),(err,data)=>{
      if(err) {res.writeHead(404).end();return;}
      res.writeHead(200,{'Content-Type':types[req.url]}).end(data);
    });
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await chromium.launch({executablePath:chromiumPath || undefined,args:chromiumPath?['--no-sandbox','--disable-dev-shm-usage']:[]});
    for (const width of [930, 390, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 820 }, hasTouch: true, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
      if (!functionalOnly) await page.waitForFunction(() => document.querySelector('img').naturalWidth > 0);
      const component = page.locator('koma-text-direction');
      await component.evaluate(el=>{el.edits=[];el.addEventListener('koma-direction',e=>el.edits.push(e.detail));});
      assert.equal(await page.getByRole('button',{name:'Reset direction'}).evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
      const ltr = page.getByRole('radio', { name: 'Left to right' });
      const rtl = page.getByRole('radio', { name: 'Right to left' });
      const auto = page.getByRole('radio', { name: 'Auto' });
      const readForm = () => page.locator('form').evaluate(form => new FormData(form).get('direction'));
      const readSamples = () => page.locator('.sample').evaluateAll(samples => samples.map(sample => {
        const style = getComputedStyle(sample);
        const inner = document.createRange();
        inner.selectNodeContents(sample);
        const text = inner.getBoundingClientRect();
        const block = sample.getBoundingClientRect();
        const leading = text.left - block.left - parseFloat(style.paddingLeft);
        const trailing = block.right - text.right - parseFloat(style.paddingRight);
        return { dir: sample.dir, computed: style.direction, align: style.textAlign, leading, trailing };
      }));
      async function check(selected, directions) {
        assert.equal(await readForm(), selected);
        const samples = await readSamples();
        for (const [index, sample] of samples.entries()) {
          assert.equal(sample.dir, selected);
          assert.equal(sample.computed, directions[index]);
          assert.equal(sample.align, 'start');
          assert((sample.computed === 'ltr' ? sample.leading : sample.trailing) < 5);
        }
      }
      await check('auto', ['ltr', 'rtl']);
      await ltr.press('Space');
      await check('ltr', ['ltr', 'ltr']);
      await ltr.press('ArrowRight');
      assert(await rtl.isChecked());
      await check('rtl', ['rtl', 'rtl']);
      await page.locator('label').filter({ has: auto }).tap();
      await check('auto', ['ltr', 'rtl']);
      await page.locator('label').filter({ has: rtl }).tap();
      await page.getByRole('button', { name: 'Reset direction' }).tap();
      await page.waitForFunction(()=>document.querySelector('koma-text-direction').direction==='auto');
      await check('auto', ['ltr', 'rtl']);
      assert.equal(await page.locator('.sample[lang="ar"]').textContent(), 'عند الفجر، وجدت ميرا رسالة مربوطة بشريط أحمر.');
      assert.deepEqual(await component.evaluate(el=>el.edits),[
        {direction:'ltr',previous:'auto'}, {direction:'rtl',previous:'ltr'},
        {direction:'auto',previous:'rtl'}, {direction:'rtl',previous:'auto'}, {direction:'auto',previous:'rtl'}
      ]);
      assert.equal(await component.evaluate(el=>el.setDirection('invalid')),false);
      assert.equal(await component.evaluate(el=>el.setDirection('rtl')),true);
      await check('rtl',['rtl','rtl']);
      assert.equal(await component.evaluate(el=>el.edits.length),5);
      assert.equal(await component.evaluate(el=>el.direction),'rtl');
      assert.match(await page.getByRole('status').textContent(),/start on the right/);
      assert.deepEqual(errors, []);
      await context.close();
      console.log(`${slug}: browser passed at ${width}px`);
    }
  } finally {
    await browser?.close();
    server.close();
  }
}

if (!functionalOnly) {
  checkPackage();
  console.log(slug + ': source, artwork and offline pack/install passed');
} else console.log(slug + ': source-only run (artwork and pack gates intentionally NOT verified)');
if (functionalOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE) {
  checkBrowser().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
