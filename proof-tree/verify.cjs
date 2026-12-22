const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const functionalOnly = process.argv.includes('--functional-only');

const slug = 'proof-tree';
const files = ['index.html', slug + '.css', slug + '.js', 'stacked-proofs.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
if (!functionalOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'stacked-proofs.webp'));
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
  const types={'/index.html':'text/html','/proof-tree.js':'text/javascript','/proof-tree.css':'text/css','/stacked-proofs.webp':'image/webp'};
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
      const page=await browser.newPage({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500});
      const errors=[];page.on('pageerror',error=>errors.push(error.message));
      await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');
      if(!functionalOnly) assert(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth>0;}));
      const comp=page.locator('koma-proof-tree'), tree=page.getByRole('tree',{name:'Issue archive'});
      const item=key=>tree.locator(`[role=treeitem][data-key="${key}"]`);
      const pathText=()=>page.locator('[data-tree-path]').textContent();
      const focused=()=>page.evaluate(()=>document.activeElement.dataset.key);
      const value=()=>comp.evaluate(el=>el.value);
      await comp.evaluate(el=>{el.changes=[];el.addEventListener('koma-proof-tree',e=>el.changes.push(e.detail));});
      assert.equal(await tree.getByRole('treeitem').count(),5);
      assert.equal(await tree.locator('[tabindex="0"]').count(),1);
      assert.equal(await tree.locator('[aria-selected=true]').count(),1);
      assert.equal(await value(),'draft');
      assert.equal(await pathText(),'Cover proofs / Draft 01');
      await page.keyboard.press('Tab');
      assert.equal(await focused(),'draft');
      await item('draft').press('ArrowDown');
      assert.equal(await focused(),'approved');
      assert.equal(await value(),'draft');
      await item('approved').press('ArrowDown');
      assert.equal(await focused(),'story');
      await item('story').press('ArrowRight');
      assert.equal(await item('story').getAttribute('aria-expanded'),'true');
      assert.equal(await focused(),'story');
      await item('story').press('ArrowRight');
      assert.equal(await focused(),'opening');
      await item('opening').press('ArrowDown');
      assert.equal(await focused(),'finale');
      await item('finale').press('ArrowRight');
      assert.equal(await item('finale').getAttribute('aria-expanded'),'true');
      await item('finale').press('ArrowRight');
      assert.equal(await focused(),'foldout');
      await item('foldout').press('Space');
      assert.equal(await value(),'foldout');
      assert.deepEqual(await comp.evaluate(el=>el.path),['Story folios','Finale','Night foldout']);
      assert.equal(await pathText(),'Story folios / Finale / Night foldout');
      await item('foldout').press('ArrowLeft');
      assert.equal(await focused(),'finale');
      await item('finale').press('ArrowLeft');
      assert.equal(await item('finale').getAttribute('aria-expanded'),'false');
      assert.equal(await value(),'finale');
      assert.equal(await pathText(),'Story folios / Finale');
      assert.equal(await tree.locator('[aria-selected=true]').count(),1);
      await item('finale').press('End');
      assert.equal(await focused(),'colophon');
      await item('colophon').press('Home');
      assert.equal(await focused(),'cover');
      const expander=item('cover').locator(':scope > [data-tree-line] [data-tree-toggle]');
      if(width<500) await expander.tap();else await expander.click();
      assert.equal(await item('cover').getAttribute('aria-expanded'),'false');
      assert.equal(await value(),'finale');
      assert.equal(await item('draft').isVisible(),false);
      const title=item('colophon').locator(':scope > [data-tree-line] [data-tree-label]');
      if(width<500) await title.tap();else await title.click();
      assert.equal(await value(),'colophon');
      assert.equal(await pathText(),'Colophon');
      assert.equal(await tree.locator('[tabindex="0"]').count(),1);
      assert.deepEqual(await comp.evaluate(el=>el.changes),[
        {key:'foldout',path:['Story folios','Finale','Night foldout']},
        {key:'finale',path:['Story folios','Finale']},
        {key:'colophon',path:['Colophon']}
      ]);
      assert.equal(await comp.evaluate(el=>el.select('draft')),false);
      assert.equal(await comp.evaluate(el=>el.select('cover')),true);
      assert.equal(await value(),'cover');
      assert.equal(await comp.evaluate(el=>el.changes.length),3);
      assert.equal(await tree.locator('button,a,input,[tabindex="1"]').count(),0);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await expander.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(`Proof Tree browser behavior passed at ${width}px.`);
    }
  }finally{await browser?.close();server.close();}
}

if(!functionalOnly){checkPackage();console.log(slug+': source, artwork and offline pack/install passed');}
else console.log(slug+': source-only run (artwork and pack gates intentionally NOT verified)');
if(functionalOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE){
  checkBrowser().catch(error=>{console.error(error);process.exitCode=1;});
}
