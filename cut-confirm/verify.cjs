const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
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
 try{
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
   for(const width of [930,390,320]){
     const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     await page.evaluate(()=>customElements.whenDefined('koma-cut-confirm'));
     const cmp=page.locator('koma-cut-confirm'),dialog=page.getByRole('dialog'),cancel=page.getByRole('button',{name:'Cancel',exact:true}),ok=page.getByRole('button',{name:'Remove draft',exact:true}),undo=page.locator('[data-undo]'),row=id=>page.locator(`[data-draft="${id}"]`),btn=id=>row(id).locator('button'),active=locator=>locator.evaluate(el=>document.activeElement===el);
     const focus=selector=>page.waitForFunction(s=>document.activeElement.matches(s),selector);
     await cmp.evaluate(el=>{el.events=[];el.original=el.querySelector('[data-draft="02"]');el.addEventListener('koma-draft-change',ev=>el.events.push(ev.detail));});
     const state=async ids=>assert.deepEqual(await cmp.evaluate(el=>el.draftIds),ids);
     const open=async id=>{if(width<500)await btn(id).tap();else await btn(id).press('Enter');await dialog.waitFor({state:'visible'});assert(await active(cancel));};
     await open('02');assert.match(await dialog.getAttribute('aria-describedby'),/^cut-dialog-detail$/);
     assert.equal(await dialog.locator('[data-confirm-title]').textContent(),'First snowfall');
     assert.equal(await dialog.evaluate(el=>el.matches(':modal')),true);
     await btn('01').evaluate(el=>el.focus());
     assert(await active(cancel));await cancel.press('Tab');assert(await active(ok));await ok.press('Shift+Tab');assert(await active(cancel));
     await page.keyboard.press('Escape');await focus('[data-draft="02"] button');assert(!(await dialog.isVisible()));await state(['01','02','03']);
     await open('02');await cancel.click();await focus('[data-draft="02"] button');await state(['01','02','03']);
     await cmp.evaluate(e=>{const trigger=e.querySelector('[data-draft="02"] button');trigger.click();e.querySelector('[data-cancel]').click();trigger.click();});
     await dialog.waitFor({state:'visible'});assert(await active(cancel));await cancel.click();await focus('[data-draft="02"] button');
     assert.deepEqual(await cmp.evaluate(el=>el.events),[]);
     await page.emulateMedia({reducedMotion:'reduce'});
     await open('02');
     assert.equal(await dialog.locator('.cut-line').evaluate(el=>getComputedStyle(el).animationName),'none');
     if(width===930&&process.env.CUT_SCREENSHOT)await page.screenshot({path:process.env.CUT_SCREENSHOT,fullPage:true});
     if(width<500)await ok.tap();else await ok.press('Space');
     await focus('[data-draft="03"] button');await state(['01','03']);
     assert.equal(await page.locator('[data-count]').textContent(),'2 drafts');
     await open('01');await ok.click();await focus('[data-draft="03"] button');await state(['03']);
     await open('03');await ok.click();await focus('[data-undo]');await state([]);
     assert(await page.locator('[data-empty]').isVisible());
     await undo.press('Enter');await focus('[data-draft="03"] button');await state(['03']);
     await undo.click();await focus('[data-draft="01"] button');await state(['01','03']);
     await undo.click();await focus('[data-draft="02"] button');await state(['01','02','03']);
     assert(!(await undo.isVisible()));
     assert.equal(await cmp.evaluate(el=>el.querySelector('[data-draft="02"]')===el.original),true);
     assert.deepEqual(await cmp.evaluate(el=>el.events.map(e=>[e.action,e.id,e.index])),[
       ['remove','02',1],['remove','01',0],['remove','03',0],['restore','03',0],['restore','01',0],['restore','02',1]
     ]);
     assert.equal(await page.locator('.cut-scene img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1280);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.deepEqual(errors,[]);
     await ctx.close();
   }
   console.log('Cut Confirm passed native modal, focus trap, Escape/Cancel, keyboard/touch, real deletion, exact-node/index multiple undo, responsive artwork and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
