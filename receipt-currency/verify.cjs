const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');

(async()=>{
 const server=http.createServer((req,res)=>{
  const file=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(file)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,file),(error,body)=>{
   if(error)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(body);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   await context.grantPermissions(['clipboard-read','clipboard-write']);
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/');
   await page.evaluate(()=>customElements.whenDefined('koma-receipt-currency'));
   const component=page.locator('koma-receipt-currency'),locale=page.getByLabel('Locale'),currency=page.getByLabel('Currency label');
   const amount=page.locator('[data-value]'),status=page.locator('[data-status]'),copy=page.getByRole('button',{name:'Copy amount'}),reset=page.getByRole('button',{name:'Reset'});
   await component.evaluate(e=>{e.events=[];e.addEventListener('koma-receipt-format',ev=>e.events.push(ev.detail));});
   assert.equal(await amount.textContent(),'$123,456.78');
   await page.keyboard.press('Tab');
   assert(await locale.evaluate(e=>e===document.activeElement));
   await page.keyboard.press('ArrowDown');
   assert.equal(await locale.inputValue(),'de-DE');
   await currency.selectOption('EUR');
   assert.equal(await amount.textContent(),'123.456,78\u00a0€');
   await locale.selectOption('en-IN');await currency.selectOption('INR');
   assert.equal(await amount.textContent(),'₹1,23,456.78');
   await locale.selectOption('ja-JP');await currency.selectOption('JPY');
   assert.match(await amount.textContent(),/123,456\.78$/);
   await locale.selectOption('ar-EG');await currency.selectOption('EGP');
   const expected=new Intl.NumberFormat('ar-EG',{style:'currency',currency:'EGP',minimumFractionDigits:2,maximumFractionDigits:2}).formatToParts(123456.78).map(p=>p.value).join('');
   assert.equal(await amount.textContent(),expected);
   assert.match(expected,/١٢٣/);
   assert.equal(await amount.getAttribute('lang'),'ar-EG');
   assert.deepEqual(await component.evaluate(e=>e.events.at(-1)),{locale:'ar-EG',currency:'EGP',cents:12345678,formatted:expected});
   assert.deepEqual(await page.locator('form').evaluate(f=>Object.fromEntries(new FormData(f))),{locale:'ar-EG',currency:'EGP'});
   if(width<500)await copy.tap();else await copy.press('Enter');
   await page.waitForFunction(()=>document.querySelector('[data-status]').textContent==='Formatted amount copied.');
   assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),expected);
   await page.evaluate(()=>Object.defineProperty(navigator.clipboard,'writeText',{configurable:true,value:async()=>{throw Error('Denied');}}));
   if(width<500)await copy.tap();else await copy.click();
   await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.startsWith('Clipboard unavailable.'));
   assert.equal(await page.evaluate(()=>window.getSelection().toString()),expected);
   assert.match(await status.textContent(),/manually/);
   if(width<500)await reset.tap();else await reset.click();
   await page.waitForFunction(()=>document.querySelector('[data-value]').textContent==='$123,456.78');
   assert.equal(await locale.inputValue(),'en-US');assert.equal(await currency.inputValue(),'USD');
   assert.equal(await status.textContent(),'');
   await page.emulateMedia({reducedMotion:'reduce'});
   await currency.selectOption('EUR');
   assert.equal(await page.locator('output').evaluate(e=>getComputedStyle(e).animationName),'none');
   assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1024&&e.naturalHeight===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.CURRENCY_SCREENSHOT)await page.screenshot({path:process.env.CURRENCY_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Receipt Currency passed: expected Intl output, exact clipboard and denied fallback, fixed cents, user events, reset, keyboard/touch, art/layout and reduced motion at 930/390/320.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
