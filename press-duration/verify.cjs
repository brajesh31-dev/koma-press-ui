const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const functionalOnly = process.argv.includes('--functional-only');

const slug = 'press-duration';
const files = ['index.html', slug + '.css', slug + '.js', 'shift-clock.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
if (!functionalOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'shift-clock.webp'));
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


async function checkBrowser(){
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
  const executablePath=process.env.CHROMIUM_DIR||process.env.CHROMIUM_BIN||undefined;
  const types={'/index.html':'text/html','/press-duration.js':'text/javascript','/press-duration.css':'text/css','/shift-clock.webp':'image/webp'};
  const server=http.createServer((req,res)=>{
    if(!Object.hasOwn(types,req.url)){res.writeHead(404).end();return;}
    fs.readFile(path.join(__dirname,req.url),(err,data)=>{
      if(err){res.writeHead(404).end();return;}
      res.writeHead(200,{'Content-Type':types[req.url]}).end(data);
    });
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({executablePath,args:executablePath?['--no-sandbox','--disable-dev-shm-usage']:[]});
    for(const width of [930,390,320]){
      const page=await browser.newPage({viewport:{width,height:810},hasTouch:width<500,isMobile:width<500});
      const errors=[],requests=[];page.on('pageerror',error=>errors.push(error.message));page.on('request',r=>requests.push(r.url()));
      await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
      if(!functionalOnly) assert(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0;}));
      const comp=page.locator('koma-press-duration'), form=page.locator('form');
      const hours=page.getByRole('spinbutton',{name:'Hours'}), minutes=page.getByRole('spinbutton',{name:'Minutes'});
      const submit=page.getByRole('button',{name:'Check form value'}), reset=page.getByRole('button',{name:'Reset'});
      const output=page.locator('[data-duration-output]'), result=page.locator('.duration-demo-status');
      const current=()=>comp.evaluate(el=>el.value);
      const entries=()=>form.evaluate(e=>[...new FormData(e).entries()]);
      await comp.evaluate(el=>{el.changes=[];el.addEventListener('koma-duration',e=>el.changes.push(e.detail));});
      assert.equal(await current(),105);
      assert.deepEqual(await entries(),[['pressMinutes','105']]);
      assert.equal(await output.textContent(),'105 total minutes');
      await hours.press('ArrowUp');
      assert.equal(await current(),165);
      await hours.press('ArrowDown');
      assert.equal(await current(),105);
      await minutes.press('Tab');
      assert(await submit.evaluate(el=>document.activeElement===el));
      if(width<500) await submit.tap();else await submit.press('Space');
      assert.match(await result.textContent(),/pressMinutes = 105/);
      await hours.fill('0');await minutes.fill('14');
      assert.equal(await current(),null);
      assert.deepEqual(await entries(),[]);
      assert.equal(await minutes.evaluate(el=>el.validity.customError),true);
      assert.equal(await result.textContent(),'');
      await submit.click();
      assert.equal(await result.textContent(),'');
      await minutes.fill('15');
      assert.equal(await current(),15);
      assert.deepEqual(await entries(),[['pressMinutes','15']]);
      await minutes.fill('60');
      assert.equal(await current(),null);
      assert.equal(await minutes.evaluate(el=>el.validity.rangeOverflow),true);
      await minutes.fill('15.5');
      assert.equal(await current(),null);
      assert.equal(await minutes.evaluate(el=>el.validity.stepMismatch),true);
      await minutes.fill('');
      assert.equal(await minutes.evaluate(el=>el.validity.valueMissing),true);
      assert.equal(await current(),null);
      assert.deepEqual(await entries(),[]);
      assert.equal(await comp.evaluate(el=>el.setMinutes(721)),false);
      assert.equal(await current(),null);
      assert.equal(await comp.evaluate(el=>el.setMinutes(720)),true);
      assert.equal(await hours.inputValue(),'12');
      assert.equal(await minutes.inputValue(),'0');
      assert.deepEqual(await entries(),[['pressMinutes','720']]);
      await minutes.press('ArrowUp');
      assert.equal(await current(),null);
      assert.equal(await minutes.evaluate(el=>el.validity.customError),true);
      if(width<500) await reset.tap();else await reset.press('Space');
      await page.waitForFunction(()=>document.querySelector('koma-press-duration').value===105);
      assert.equal(await hours.inputValue(),'1');
      assert.equal(await minutes.inputValue(),'45');
      assert.deepEqual(await entries(),[['pressMinutes','105']]);
      assert.deepEqual(await comp.evaluate(el=>el.changes),[
        {minutes:165,previous:105},{minutes:105,previous:165},{minutes:45,previous:105},
        {minutes:null,previous:45},{minutes:15,previous:null},{minutes:null,previous:15},
        {minutes:null,previous:720},{minutes:105,previous:null}
      ]);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await output.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert(!requests.some(url=>url.includes('?')));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(`Press Duration browser behavior passed at ${width}px.`);
    }
  }finally{await browser?.close();server.close();}
}

if(!functionalOnly){checkPackage();console.log(slug+': source, artwork and offline pack/install passed');}
else console.log(slug+': source-only run (artwork and pack gates intentionally NOT verified)');
if(functionalOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE){
  checkBrowser().catch(error=>{console.error(error);process.exitCode=1;});
}
