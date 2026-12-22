const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceOnly=process.argv.includes('--source-only'),pack=process.argv.includes('--pack');
(async()=>{
 if(sourceOnly&&pack)throw Error('Source-only checks cannot verify --pack.');
 if(!sourceOnly)assert.equal(fs.readFileSync(join(__dirname,'proof-stack.webp')).toString('ascii',8,12),'WEBP');
 const server=http.createServer((req,res)=>{
  const name=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(name)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,name),(err,data)=>{
   if(err)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(data);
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
   await page.evaluate(()=>customElements.whenDefined('koma-proof-row-select'));
   const host=page.locator('koma-proof-row-select'),form=page.locator('form'),filter=page.getByLabel('Filter proofs');
   const master=page.getByRole('checkbox',{name:'Select all visible available proofs'}),bridge=page.getByRole('checkbox',{name:'Footbridge artwork'});
   const status=page.getByRole('status');
   const selection=()=>host.evaluate(e=>e.selection);
   const formValues=()=>form.evaluate(e=>new FormData(e).getAll('proof'));
   const mixed=()=>master.evaluate(e=>e.indeterminate);
   const choose=async box=>{
    if(width<500)await page.locator('label').filter({has:box}).tap();
    else{await box.focus();await box.press('Space');}
   };
   await page.keyboard.press('Tab');
   assert(await filter.evaluate(e=>e===document.activeElement));
   await host.evaluate(e=>{e.events=[];e.addEventListener('koma-proof-selection',ev=>e.events.push(ev.detail.selected));});
   assert.deepEqual(await selection(),[]);
   assert.equal(await status.textContent(),'0 selected · 0 of 4 available shown.');
   await choose(bridge);
   assert(await mixed());assert(!(await master.isChecked()));
   assert.deepEqual(await formValues(),['bridge']);
   await filter.fill('BLACK');
   assert.equal(await page.locator('tbody tr:not([hidden])').count(),3);
   assert(await page.getByRole('checkbox',{name:'Binding sheet'}).isDisabled());
   assert(await mixed());
   await choose(master);
   assert(await master.isChecked());assert(!(await mixed()));
   assert.deepEqual(await formValues(),['bridge','station']);
   await filter.fill('red ready');
   assert.equal(await page.locator('tbody tr:not([hidden])').count(),2);
   assert(!(await master.isChecked()));assert(!(await mixed()));
   assert.match(await status.textContent(),/2 outside filter/);
   assert.deepEqual(await formValues(),['bridge','station']);
   await choose(master);
   assert.deepEqual(await selection(),['bridge','leaf','station','shop']);
   assert.deepEqual(await formValues(),['bridge','leaf','station','shop']);
   await choose(master);
   assert.deepEqual(await formValues(),['bridge','station']);
   assert(!(await master.isChecked()));
   await filter.fill('hold');
   assert(await master.isDisabled());
   assert.equal(await page.locator('tbody tr:not([hidden]) input:disabled').count(),2);
   assert.deepEqual(await formValues(),['bridge','station']);
   await filter.fill('not a proof');
   assert(await page.locator('[data-empty]').isVisible());assert(await master.isDisabled());assert(!(await mixed()));
   assert.deepEqual(await formValues(),['bridge','station']);
   const reset=page.getByRole('button',{name:'Reset selection'});
   if(width<500)await reset.tap();else await reset.press('Enter');
   await page.waitForFunction(()=>document.querySelectorAll('tbody tr:not([hidden])').length===6);
   assert.equal(await filter.inputValue(),'');assert.deepEqual(await selection(),[]);
   assert(!(await mixed()));assert(!(await master.isDisabled()));
   assert.deepEqual(await host.evaluate(e=>e.events),[
      ['bridge'],['bridge','station'],['bridge','leaf','station','shop'],['bridge','station']
   ]);
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await page.locator('tbody tr').first().evaluate(e=>getComputedStyle(e).animationName),'none');
   if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1536&&e.naturalHeight===1024;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(!sourceOnly&&width===930&&process.env.PROOF_SCREENSHOT)await page.screenshot({path:process.env.PROOF_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Proof Row Select passed: real filter/counts, native mixed state, visible-only master, disabled rows, exact hidden FormData, reset, keyboard/touch and 930/390/320 layout'+(sourceOnly?' (source only; artwork not verified).':'.'));
 }finally{await browser?.close();server.close();}
 if(pack){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-proof-row-'));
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
   for(const file of ['index.html','proof-row-select.js','proof-row-select.css','proof-stack.webp','README.md','LICENSE','NOTICE.md'])assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
