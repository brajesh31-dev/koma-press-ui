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
     await page.evaluate(()=>customElements.whenDefined('koma-proof-cell-edit'));
     const root=page.locator('koma-proof-cell-edit'),field=root.getByRole('spinbutton'),undo=root.getByRole('button',{name:'Undo quantity'}),preview=root.getByRole('button',{name:'Preview order'}),error=root.locator('[data-error]');
     const edit=(name, qty)=>root.getByRole('button',{name:`Edit ${name} quantity, ${qty}`,exact:true});
     const initial=[['cover',3,2625],['ink',5,6250],['binding',2,9050]];
     const assertState=async (records,cents)=>{
       assert.deepEqual(await root.evaluate(el=>el.lines.map(x=>[x.id,x.quantity,x.subtotalCents])),records);
       assert.equal(await root.evaluate(el=>el.totalCents),cents);
       assert.deepEqual(await page.locator('form').evaluate(form=>Array.from(new FormData(form).entries())),records.map(([id,qty])=>[`qty[${id}]`,String(qty)]));
       const fmt=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
       assert.equal(await root.locator('[data-total]').textContent(),fmt.format(cents/100));
       assert.deepEqual(await root.locator('[data-subtotal]').allTextContents(),records.map(([, ,amount])=>fmt.format(amount/100)));
     };
     await root.evaluate(el=>{el.events=[];el.addEventListener('koma-proof-lines',ev=>el.events.push(ev.detail));});
     await assertState(initial,17925);
     assert(await undo.isDisabled());
     if(width<500)await edit('Cover proof',3).tap();else await edit('Cover proof',3).press('Enter');
     assert.equal(await field.evaluate(el=>document.activeElement===el),true);
     if(reducedMotion==='reduce')assert.equal(await root.locator('.cell-editor').evaluate(el=>getComputedStyle(el).animationName),'none');
     for(const invalid of ['0','100','1.5','']){
       await field.fill(invalid);await field.press('Enter');
       assert(await error.isVisible());
       assert.equal(await field.getAttribute('aria-invalid'),'true');
       await assertState(initial,17925);
     }
     await field.fill('4');
     await assertState(initial,17925);
     await field.press('Tab');
     await assertState([['cover',4,3500],...initial.slice(1)],18800);
     assert.equal(await edit('Spot-ink pages',5).evaluate(el=>document.activeElement===el),true);
     await edit('Spot-ink pages',5).press('Enter');
     await field.fill('7');await field.press('Escape');
     await assertState([['cover',4,3500],...initial.slice(1)],18800);
     assert.equal(await edit('Spot-ink pages',5).evaluate(el=>document.activeElement===el),true);
     await edit('Spot-ink pages',5).click();await field.fill('101');await field.press('Tab');
     assert.equal(await edit('Binding dummy',2).evaluate(el=>document.activeElement===el),true);
     assert.match(await root.locator('[data-status]').textContent(),/Invalid edit discarded/);
     await edit('Binding dummy',2).click();await field.fill('6');await field.press('Shift+Tab');
     assert.equal(await edit('Spot-ink pages',5).evaluate(el=>document.activeElement===el),true);
     await assertState([['cover',4,3500],initial[1],['binding',6,27150]],36900);
     await edit('Spot-ink pages',5).click();await field.fill('9');
     const save=root.getByRole('button',{name:'Save',exact:true});
     if(width<500)await save.tap();else await save.press('Enter');
     await assertState([['cover',4,3500],['ink',9,11250],['binding',6,27150]],41900);
     await preview.click();
     assert.equal(await page.locator('[data-result]').textContent(),'Order preview: 4 / 9 / 6 copies by row. No order sent.');
     await undo.press('Space');
     await assertState([['cover',4,3500],initial[1],['binding',6,27150]],36900);
     assert.equal(await edit('Spot-ink pages',5).evaluate(el=>document.activeElement===el),true);
     await undo.click();await undo.click();
     await assertState(initial,17925);
     assert(await undo.isDisabled());
     assert.deepEqual(await root.evaluate(el=>el.events.map(e=>[e.action,e.id,e.totalCents])),[
       ['save','cover',18800],['save','binding',36900],['save','ink',41900],
       ['undo','ink',36900],['undo','binding',18800],['undo','cover',17925]
     ]);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.CELL_SCREENSHOT)await page.screenshot({path:process.env.CELL_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Proof Cell Edit passed row identity, integer bounds, exact cent totals/FormData, Enter/Tab/Escape/touch, invalid discard, LIFO undo, focus and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-proof-cell-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','proof-cell-edit.js','proof-cell-edit.css','proof-invoice.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-proof-cell-edit',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Proof Cell Edit clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
