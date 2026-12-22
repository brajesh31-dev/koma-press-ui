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
     await page.evaluate(()=>customElements.whenDefined('koma-ink-address'));
     const cmp=page.locator('koma-ink-address'),field=page.getByRole('textbox',{name:'Pickup reference'}),preview=page.getByRole('button',{name:'Preview reference'}),reset=page.getByRole('button',{name:'Reset'}),hint=page.locator('[data-error]'),result=page.locator('[data-result]');
     const check=async(value,valid,marked)=>{
       assert.equal(await field.inputValue(),value);
       assert.deepEqual(await cmp.evaluate(el=>[el.value,el.valid]),[value,valid]);
       assert.equal(await cmp.locator('[data-inked]').count(),marked);
     };
     const paste=async text=>field.evaluate((el,text)=>{
       const clipboardData=new DataTransfer();clipboardData.setData('text/plain',text);
       return !el.dispatchEvent(new ClipboardEvent('paste',{clipboardData,bubbles:true,cancelable:true}));
     },text);
     if(width<500)await field.tap();else await field.focus();
     assert.equal(await field.evaluate(el=>document.activeElement===el),true);
     assert.equal(await field.getAttribute('inputmode'),'numeric');
     assert(!(await hint.isVisible()));
     await page.keyboard.type('0318');await check('0318',false,4);
     await field.press('Backspace');await check('031',false,3);
     await preview.click();assert(await hint.isVisible());assert.equal(await field.getAttribute('aria-invalid'),'true');
     assert.equal(await result.textContent(),'Demo only. Nothing is sent or saved.');
     await field.evaluate(el=>el.select());
     assert(await paste('０３１-８２６'));
     await check('031826',true,6);assert(!(await hint.isVisible()));
     assert.equal(await field.evaluate(el=>el.selectionStart),6);
     assert.equal(await page.locator('form').evaluate(el=>new FormData(el).get('pickup-reference')),'031826');
     await field.evaluate(el=>el.setSelectionRange(1,3));
     assert(await paste(' 55-'));
     await check('055826',true,6);
     assert.equal(await field.evaluate(el=>el.selectionStart),3);
     await field.press('End');await field.press('Backspace');await check('05582',false,5);
     assert(await hint.isVisible());
     await field.fill('0318267');await check('0318267',false,6);assert(await hint.isVisible());
     await field.fill('03182Q');await check('03182Q',false,5);
     await field.fill('031826');await check('031826',true,6);
     if(width<500)await preview.tap();else await preview.press('Enter');
     assert.equal(await result.textContent(),'Preview: 031826. No request sent.');
     if(process.env.INK_ADDRESS_SCREENSHOT&&width===930)await page.screenshot({path:process.env.INK_ADDRESS_SCREENSHOT,fullPage:true});
     await reset.click();await page.waitForFunction(()=>!document.querySelector('.ink-marks [data-inked]'));await check('',false,0);assert(!(await hint.isVisible()));
     assert.equal(await field.getAttribute('aria-invalid'),'false');
     assert.equal(await result.textContent(),'Demo only. Nothing is sent or saved.');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.equal(await page.locator('.counter-art img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1280);
     await page.emulateMedia({reducedMotion:'reduce'});
     assert.equal(await cmp.locator('.ink-marks i').first().evaluate(el=>getComputedStyle(el,'::after').transitionDuration),'0s');
     assert.deepEqual(errors,[]);
     await ctx.close();
   }
   console.log('Ink Address passed native focus, keyboard/touch, normalized paste, mid-string selection/caret, leading zeros, invalid/oversize, FormData/preview/reset, responsive art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
