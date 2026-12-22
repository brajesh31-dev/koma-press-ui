const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const functionalOnly = process.argv.includes('--functional-only');

const slug = 'notation-pairs';
const files = ['index.html', slug + '.css', slug + '.js', 'margin-drawers.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
if (!functionalOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'margin-drawers.webp'));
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
  const types={'/index.html':'text/html','/notation-pairs.js':'text/javascript','/notation-pairs.css':'text/css','/margin-drawers.webp':'image/webp'};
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
      const page=await browser.newPage({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const errors=[],requests=[];page.on('pageerror',error=>errors.push(error.message));page.on('request',r=>requests.push(r.url()));
      await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
      if(!functionalOnly) assert(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0;}));
      const comp=page.locator('koma-notation-pairs'), form=page.locator('form');
      const term=index=>page.getByRole('textbox',{name:`Term for pair ${index}`,exact:true});
      const definition=index=>page.getByRole('textbox',{name:`Definition for pair ${index}`,exact:true});
      const button=name=>page.getByRole('button',{name,exact:true});
      const add=button('+ Add pair'),undo=button('Undo removal'),submit=button('Check form data'),reset=button('Reset');
      const demoStatus=page.locator('.notation-demo-status');
      const entries=()=>form.evaluate(e=>[...new FormData(e).entries()]);
      const expected=[
        ['pairs[0][term]','Gutter'],['pairs[0][definition]','The space between neighboring panels.'],
        ['pairs[1][term]','Bleed'],['pairs[1][definition]','Artwork beyond the intended trim edge.']
      ];
      assert.deepEqual(await entries(),expected);
      assert(await undo.isDisabled());
      await add.press('Enter');
      assert(await term(3).evaluate(el=>document.activeElement===el));
      await term(3).fill('  ＧＵＴＴＥＲ  ');
      await definition(3).fill('A new test definition.');
      assert.equal(await term(3).evaluate(el=>el.validationMessage),'This term already appears.');
      assert.equal(await term(1).getAttribute('aria-invalid'),'true');
      await submit.click();
      assert.equal(await demoStatus.textContent(),'');
      await term(3).fill('Ink lift');
      await definition(3).fill('a'.repeat(141));
      assert.equal(await definition(3).evaluate(el=>el.validationMessage),'Use at most 140 characters.');
      await term(3).fill('x'.repeat(33));
      assert.equal(await term(3).evaluate(el=>el.validationMessage),'Use at most 32 characters.');
      await term(3).fill('Ink lift');
      const literal='Ink <paper> & water';
      await definition(3).fill(literal);
      assert.equal(await form.evaluate(el=>el.checkValidity()),true);
      assert.deepEqual(await entries(),[...expected,['pairs[2][term]','Ink lift'],['pairs[2][definition]',literal]]);
      const stableID=await term(2).getAttribute('id');
      if(width<500) await button('Remove pair 2').tap();else await button('Remove pair 2').press('Space');
      assert(await term(2).evaluate(el=>document.activeElement===el));
      assert.deepEqual(await entries(),[...expected.slice(0,2),['pairs[1][term]','Ink lift'],['pairs[1][definition]',literal]]);
      await undo.press('Enter');
      assert(await term(2).evaluate(el=>document.activeElement===el));
      assert.equal(await term(2).getAttribute('id'),stableID);
      assert(await undo.isDisabled());
      assert.deepEqual(await entries(),[...expected,['pairs[2][term]','Ink lift'],['pairs[2][definition]',literal]]);
      await submit.press('Enter');
      assert.equal(await demoStatus.textContent(),'Local form contains 3 complete pairs.');
      if(width<500) await reset.tap();else await reset.press('Space');
      await page.waitForFunction(()=>document.querySelector('koma-notation-pairs').pairs.length===2);
      assert.deepEqual(await entries(),expected);
      assert.equal(await demoStatus.textContent(),'');
      assert.deepEqual(await comp.evaluate(el=>el.pairs),[
        {term:'Gutter',definition:'The space between neighboring panels.'},
        {term:'Bleed',definition:'Artwork beyond the intended trim edge.'}
      ]);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await term(1).evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert(!requests.some(url=>url.includes('?')));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(`Notation Pairs browser behavior passed at ${width}px.`);
    }
  }finally{await browser?.close();server.close();}
}

if(!functionalOnly){checkPackage();console.log(slug+': source, artwork and offline pack/install passed');}
else console.log(slug+': source-only run (artwork and pack gates intentionally NOT verified)');
if(functionalOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE){
  checkBrowser().catch(error=>{console.error(error);process.exitCode=1;});
}
