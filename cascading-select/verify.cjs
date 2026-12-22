const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceOnly=process.argv.includes('--source-only'),pack=process.argv.includes('--pack');
(async()=>{
 if(sourceOnly&&pack)throw Error('Source-only verification cannot be used with --pack.');
 if(!sourceOnly){
  const art=fs.readFileSync(join(__dirname,'imprint-bookshop.webp'));
  assert.equal(art.toString('ascii',8,12),'WEBP');
 }
 const server=http.createServer((req,res)=>{
  const file=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(file)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,file),(error,body)=>{
   if(error)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(body);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url);
   await page.evaluate(()=>customElements.whenDefined('koma-cascading-select'));
   const host=page.locator('koma-cascading-select'),parent=page.getByLabel('Imprint'),child=page.getByLabel('Series'),form=page.locator('form'),status=page.getByRole('status');
   const values=()=>form.evaluate(f=>Object.fromEntries(new FormData(f)));
   const childOptions=()=>child.locator('option').evaluateAll(choices=>choices.map(o=>o.value));
   assert(await child.isDisabled());
   assert.deepEqual(await values(),{imprint:''});
   await page.keyboard.press('Tab');
   assert(await parent.evaluate(e=>e===document.activeElement));
   await parent.press('ArrowDown');
   assert.equal(await parent.inputValue(),'paper-lantern');
   assert(!(await child.isDisabled()));
   assert.deepEqual(await childOptions(),['','the-roof-garden','paper-birds-at-dawn']);
   assert.equal(await status.textContent(),'2 series available.');
   assert.deepEqual(await values(),{imprint:'paper-lantern',series:''});
   assert.equal(await form.evaluate(f=>f.checkValidity()),false);
   await page.keyboard.press('Tab');
   assert(await child.evaluate(e=>e===document.activeElement));
   await child.press('ArrowDown');
   assert.equal(await child.inputValue(),'the-roof-garden');
   assert.deepEqual(await values(),{imprint:'paper-lantern',series:'the-roof-garden'});
   assert.equal(await status.textContent(),'Selected: The Roof Garden.');
   assert(await host.evaluate(e=>e.hasAttribute('data-has-series')));
   assert.equal(await form.evaluate(f=>f.checkValidity()),true);
   await parent.selectOption('tidal-ink');
   assert.deepEqual(await childOptions(),['','the-salt-library','ferry-at-first-light']);
   assert.deepEqual(await values(),{imprint:'tidal-ink',series:''});
   assert(!(await host.evaluate(e=>e.hasAttribute('data-has-series'))));
   await child.selectOption('ferry-at-first-light');
   await parent.selectOption('night-platform');
   assert.deepEqual(await childOptions(),['','signal-after-midnight','window-seat']);
   await child.selectOption('signal-after-midnight');
   await parent.selectOption('paper-lantern');
   assert.deepEqual(await values(),{imprint:'paper-lantern',series:''});
   await child.selectOption('paper-birds-at-dawn');
   const clear=page.getByRole('button',{name:'Clear choices'});
   if(width<500)await clear.tap();else{await clear.focus();await clear.press('Enter');}
   await page.waitForFunction(()=>document.querySelector('[data-series]').disabled);
   assert.deepEqual(await values(),{imprint:''});
   assert.deepEqual(await childOptions(),['']);
   await parent.evaluate(e=>e.add(new Option('Empty imprint','empty')));
   await parent.selectOption('empty');
   assert(await child.isDisabled());assert.equal(await status.textContent(),'No series for this imprint.');
   await parent.selectOption('tidal-ink');await child.selectOption('the-salt-library');
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await host.locator('.imprint-ticket').evaluate(e=>getComputedStyle(e,'::before').transitionDuration),'0s');
   if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1024&&e.naturalHeight===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(!sourceOnly&&width===930&&process.env.CASCADING_SCREENSHOT)await page.screenshot({path:process.env.CASCADING_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Cascading Select: exact parent/child data, validation, reconstruction, keyboard/touch/reset and reduced motion at 930/390/320 passed'+(sourceOnly?' (source only; artwork not verified).':'; original art decoded.'));
 }finally{await browser?.close();server.close();}
 if(pack){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-cascading-'));
  const config=JSON.parse(fs.readFileSync(join(root,'package.json'),'utf8'));
  const npm=(cwd,...args)=>{
   const result=spawnSync('npm',[...args,'--offline','--ignore-scripts','--cache',join(temp,'cache')],{cwd,encoding:'utf8'});
   assert.equal(result.status,0,result.stderr);
   return result.stdout.trim();
  };
  try{
   const archive=npm(root,'pack','--silent','--pack-destination',temp);
   fs.writeFileSync(join(temp,'package.json'),'{"private":true}');
   npm(temp,'install','--no-audit','--no-fund',join(temp,archive));
   for(const file of ['index.html','cascading-select.js','cascading-select.css','imprint-bookshop.webp','README.md','LICENSE','NOTICE.md'])assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
