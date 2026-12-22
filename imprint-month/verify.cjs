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
     await page.evaluate(()=>customElements.whenDefined('koma-imprint-month'));
     const root=page.locator('koma-imprint-month'),field=page.locator('#edition-month'),stamp=root.locator('[data-status]'),year=root.locator('[data-year]'),next=page.getByRole('button',{name:'Next year'}),prev=page.getByRole('button',{name:'Previous year'}),submit=page.getByRole('button',{name:'Preview edition'}),reset=page.getByRole('button',{name:'Reset'});
     const month=name=>root.getByRole('button',{name,exact:true});
     const state=async (value, shown, label)=>{
       assert.equal(await root.evaluate(el=>el.value),value);
       assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('edition-month')),value);
       assert.equal(await year.textContent(),shown);
       assert.equal(await stamp.textContent(),label+' selected.');
     };
     await root.evaluate(el=>{el.events=[];el.addEventListener('koma-imprint-change',e=>el.events.push(e.detail));});
     await state('2026-12','2026','December 2026');
     await month('December 2026').press('ArrowRight');
     await state('2027-01','2027','January 2027');
     assert.equal(await month('January 2027').evaluate(el=>document.activeElement===el),true);
     await month('January 2027').press('ArrowLeft');
     await state('2026-12','2026','December 2026');
     if(width<500)await next.tap();else await next.press('Enter');
     await state('2026-12','2027','December 2026');
     assert.equal(await root.locator('[data-month][aria-pressed=true]').count(),0);
     if(width<500)await month('March 2027').tap();else await month('March 2027').click();
     await state('2027-03','2027','March 2027');
     await prev.click();await prev.click();await prev.evaluate(el=>el.click());
     await state('2027-03','2025','March 2027');
     assert(await month('January 2025').isDisabled());assert(await month('February 2025').isDisabled());
     await month('March 2025').press('Home');await state('2025-03','2025','March 2025');
     await field.fill('2028-10');
     await state('2028-10','2028','October 2028');
     assert(await month('November 2028').isDisabled());assert(await month('December 2028').isDisabled());
     assert.equal(await next.getAttribute('aria-disabled'),'true');
     await field.fill('2028-11');
     await submit.click();
     assert.equal(await root.evaluate(el=>el.value),null);
     assert.equal(await field.evaluate(el=>el.validity.valid),false);
     assert.equal(await field.getAttribute('aria-invalid'),'true');
     assert(await root.locator('[data-error]').isVisible());
     assert.match(await page.locator('[data-result]').textContent(),/^Preview only/);
     await field.fill('2025-04');await field.evaluate(el=>el.dispatchEvent(new Event('change',{bubbles:true})));
     await state('2025-04','2025','April 2025');
     await submit.click();
     assert.equal(await page.locator('[data-result]').textContent(),'Edition preview: 2025-04. Nothing sent.');
     if(width<500)await reset.tap();else await reset.press('Space');
     await page.waitForFunction(()=>document.querySelector('[data-status]').textContent==='December 2026 selected.');
     await state('2026-12','2026','December 2026');
     assert(!(await root.locator('[data-error]').isVisible()));
     const events=await root.evaluate(el=>el.events);
     assert.deepEqual(events.filter(e=>e.source==='calendar').map(e=>e.value),['2027-01','2026-12','2027-03','2025-03']);
     assert.equal(events.at(-1).value,'2025-04');
     assert(events.every(e=>/^\d{4}-\d{2}$/.test(e.value)));
     if(reducedMotion==='reduce')assert.equal(await month('December 2026').evaluate(el=>getComputedStyle(el,'::after').transitionDuration),'0s');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1080);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.IMPRINT_SCREENSHOT)await page.screenshot({path:process.env.IMPRINT_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Imprint Month passed exact canonical FormData, validation, bounded year browsing, keyboard/touch rollover, reset, events and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-imprint-month-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','imprint-month.js','imprint-month.css','edition-spines.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-imprint-month',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Imprint Month clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
