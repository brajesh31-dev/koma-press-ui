const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const behaviorOnly=process.argv.includes('--behavior-only');
(async()=>{
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
 const server=http.createServer(async(req,res)=>{
   const name=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'index.html';
   if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(404).end();return;}
   try{const data=await fs.readFile(path.join(__dirname,name));res.writeHead(200,{'Content-Type':types[path.extname(name)]});res.end(data);}catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
   for(const width of [930,390,320])for(const reducedMotion of ['no-preference','reduce']){
     const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500,reducedMotion});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     const root=page.locator('[data-page-case]'),field=page.getByRole('spinbutton',{name:'Jump to page'}),open=page.getByRole('button',{name:'Open'}),reset=page.getByRole('button',{name:'Reset'}),status=page.locator('[data-status]'),error=page.locator('[data-error]');
     const shown=async (pageNumber,title)=>{
       assert.equal(await status.textContent(),`Page ${pageNumber} of 6`);
       assert.equal(await page.locator('[data-title]').textContent(),title);
     };
     await root.evaluate(el=>{el.events=[];el.addEventListener('koma-page-jump',event=>el.events.push(event.detail));});
     await shown(1,'A letter for the archive');
     await field.fill('6');await field.press('Enter');
     await shown(6,'The endpapers');
     if(reducedMotion==='reduce')assert.equal(await page.locator('[data-result]').evaluate(el=>el.getAnimations().length),0);
     assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('page')),'6');
     await field.press('Enter');
     for(const invalid of ['0','7','2.5','']){
       await field.fill(invalid);await field.press('Enter');
       assert.equal(await field.evaluate(el=>el.validity.valid),false);
       assert.equal(await field.getAttribute('aria-invalid'),'true');
       assert(await error.isVisible());
       await shown(6,'The endpapers');
     }
     await field.fill('2');
     assert(!(await error.isVisible()));
     if(width<500)await open.tap();else await open.click();
     await shown(2,'Of ink and roots');
     if(width<500)await reset.tap();else await reset.press('Space');
     await page.waitForFunction(()=>document.querySelector('[data-status]').textContent==='Page 1 of 6');
     await shown(1,'A letter for the archive');
     assert.equal(await field.inputValue(),'1');
     assert.equal(await field.evaluate(el=>document.activeElement===el),true);
     assert.deepEqual(await root.evaluate(el=>el.events),[{page:6,title:'The endpapers'},{page:2,title:'Of ink and roots'}]);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1280);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.FERN_SCREENSHOT)await page.screenshot({path:process.env.FERN_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Jump to Page passed bounds, keyboard/touch, exact FormData, stable invalid state, reset/focus, event details and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-fern-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','jump-to-page.js','jump-to-page.css','fern-ledger.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-jump-to-page',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Jump to Page clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
