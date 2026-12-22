const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
(async()=>{
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
 const server=http.createServer(async(req,res)=>{
   const filename=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'index.html';
   if(!/^[a-zA-Z0-9.-]+$/.test(filename)){res.writeHead(404).end();return;}
   try{const data=await fs.readFile(path.join(__dirname,filename));res.writeHead(200,{'Content-Type':types[path.extname(filename)]});res.end(data);}catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try {
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
   for(const width of [930,390,320]){
     const ctx=await browser.newContext({viewport:{width,height:830},hasTouch:width<500,isMobile:width<500});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     await page.evaluate(()=>customElements.whenDefined('koma-print-count'));
     const block=page.locator('koma-print-count'),minus=page.getByRole('button',{name:'Remove one copy'}),plus=page.getByRole('button',{name:'Add one copy'}),quantity=page.getByRole('spinbutton',{name:'Copies'}),total=page.locator('[data-total]');
     const change=async(n,cents,formatted)=>{
       assert.deepEqual(await block.evaluate(el=>[el.value,el.subtotalCents]),[n,cents]);
       assert.equal(await total.textContent(),formatted);
     };
     await block.evaluate(el=>{el.events=[];el.addEventListener('koma-quantity-change',ev=>el.events.push(ev.detail));});
     await change(3,3750,'$37.50');
     if(width<500)await plus.tap();else await plus.click();
     await change(4,5000,'$50.00');
     await minus.press('Space');
     await change(3,3750,'$37.50');
     await quantity.press('ArrowUp');
     await change(4,5000,'$50.00');
     await quantity.fill('12');await quantity.press('Tab');
     await change(12,15000,'$150.00');
     assert.equal(await plus.getAttribute('aria-disabled'),'true');
     const eventCount=await block.evaluate(el=>el.events.length);
     await plus.evaluate(el=>el.click());
     assert.equal(await block.evaluate(el=>el.events.length),eventCount);
     assert.deepEqual(await block.evaluate(el=>el.events.slice(0,2)),[{quantity:4,subtotalCents:5000},{quantity:3,subtotalCents:3750}]);
     await quantity.fill('1');await quantity.press('Tab');
     assert.equal(await minus.getAttribute('aria-disabled'),'true');
     await minus.evaluate(el=>el.click());await change(1,1250,'$12.50');
     await quantity.fill('2.5');await quantity.press('Tab');
     await change(null,null,'—');assert.equal(await quantity.getAttribute('aria-invalid'),'true');
     await page.getByRole('button',{name:'Preview order'}).click();
     assert.equal(await page.locator('#print-result').textContent(),'Preview only. No order is sent.');
     await plus.click();await change(1,1250,'$12.50');
     await page.getByRole('button',{name:'Preview order'}).click();
     assert.equal(await page.locator('#print-result').textContent(),'Proof: 1 copy, $12.50. No order sent.');
     assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('quantity')),'1');
     await page.getByRole('button',{name:'Reset'}).click();await change(3,3750,'$37.50');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     const img=page.locator('.press-art img');
     assert.equal(await img.evaluate(async el=>{await el.decode();return el.naturalWidth}),880);
     await page.emulateMedia({reducedMotion:'reduce'});
     assert.equal(await page.locator('.press-paper').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
     assert.deepEqual(errors,[]);
     if(process.env.PRINT_SCREENSHOT&&width===930)await page.screenshot({path:process.env.PRINT_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Print Count passed pointer, touch, keyboard, exact cents/events, bounds, native validation/form/reset, art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
