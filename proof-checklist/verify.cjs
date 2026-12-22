const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
 const server=http.createServer(async(req,res)=>{
   const name=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'index.html';
   if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(404).end();return;}
   try{const data=await fs.readFile(path.join(__dirname,name));res.writeHead(200,{'Content-Type':types[path.extname(name)]});res.end(data);}catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 const all=['trim','letters','registration','sequence'];
 try{
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
   for(const width of [930,390,320]){
     const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     await page.evaluate(()=>customElements.whenDefined('koma-proof-checklist'));
     const cmp=page.locator('koma-proof-checklist'),master=page.getByRole('checkbox',{name:'Mark all available'}),locked=page.getByRole('checkbox',{name:/Physical proof/}),count=page.locator('[data-count]');
     const state=async (values,mixed,checked)=>{
       assert.deepEqual(await cmp.evaluate(el=>el.values),values);
       assert.deepEqual(await page.locator('form').evaluate(el=>Array.from(new FormData(el).entries())),values.map(value=>['proof-task',value]));
       assert.equal(await count.textContent(),values.length+' / 4 complete');
       assert.deepEqual(await master.evaluate(el=>[el.indeterminate,el.checked]),[mixed,checked]);
       assert.equal(await locked.isDisabled(),true);
       assert.equal(await locked.isChecked(),false);
     };
     await cmp.evaluate(el=>{el.events=[];el.addEventListener('koma-proof-checks',e=>el.events.push(e.detail));});
     await state(['trim'],true,false);
     if(width<500)await master.tap();else await master.press('Space');
     await state(all,false,true);
     await master.press('Space');await state([],false,false);
     await page.getByRole('checkbox',{name:/Page order/}).press('Space');
     await page.getByRole('checkbox',{name:/Lettering/}).press('Space');
     await state(['letters','sequence'],true,false);
     await page.getByRole('button',{name:'Preview checks'}).click();
     assert.equal(await page.locator('[data-result]').textContent(),'Proof includes: letters, sequence. Nothing sent.');
     assert.deepEqual(await cmp.evaluate(el=>el.events.map(x=>[x.action,x.values,x.complete,x.total])),[
       ['all',all,4,4],['none',[],0,4],['single',['sequence'],1,4],['single',['letters','sequence'],2,4]
     ]);
     if(width===930&&process.env.PROOF_CHECK_SCREENSHOT)await page.screenshot({path:process.env.PROOF_CHECK_SCREENSHOT,fullPage:true});
     await page.getByRole('button',{name:'Reset'}).click();
     await page.waitForFunction(()=>document.querySelector('[data-count]').textContent==='1 / 4 complete');
     await state(['trim'],true,false);
     assert.equal(await cmp.evaluate(el=>el.events.length),4);
     await cmp.evaluate(el=>{el.querySelectorAll('[data-task]').forEach(task=>task.disabled=true);el.refresh();});
     assert.equal(await master.isDisabled(),true);assert.equal(await count.textContent(),'0 / 0 complete');
     await cmp.evaluate(el=>{el.querySelector('[value=trim]').disabled=false;el.refresh();});
     assert.equal(await master.isDisabled(),false);assert.equal(await count.textContent(),'1 / 1 complete');
     assert.equal(await page.locator('.check-art img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     await page.emulateMedia({reducedMotion:'reduce'});
     assert.equal(await master.evaluate(el=>getComputedStyle(el,'::after').transitionDuration),'0s');
     assert.deepEqual(errors,[]);
     await ctx.close();
   }
   console.log('Proof Checklist passed native mixed/all/none, keyboard/touch, disabled and zero available tasks, exact FormData order/events, reset, responsive art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-check-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','proof-checklist.js','proof-checklist.css','preflight-table.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-proof-checklist',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Proof Checklist clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
