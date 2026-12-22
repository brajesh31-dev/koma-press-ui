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
   const context=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500,timezoneId:'America/Los_Angeles',reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
   await page.goto('http://127.0.0.1:'+server.address().port);
   await page.evaluate(()=>customElements.whenDefined('koma-calendar-ticket'));
   const picker=page.locator('koma-calendar-ticket'),start=page.getByLabel('First day'),end=page.getByLabel('Last day');
   const set=page.getByRole('button',{name:'Set draft'}), reset=page.getByRole('button',{name:'Reset dates'});
   const form=page.locator('form');
   await picker.evaluate(e=>{e.events=[];e.addEventListener('koma-visit-draft',event=>e.events.push(event.detail));});
   const range=()=>picker.evaluate(e=>e.range);
   assert.deepEqual(await range(),{start:'2027-01-23',end:'2027-01-25',days:3});
   await start.focus();
   await start.press('Tab');
   // A date widget can have several internal focus stops before advancing.
   for(let i=0;i<8 && !(await end.evaluate(e=>e===document.activeElement));i++)await page.keyboard.press('Tab');
   assert(await end.evaluate(e=>e===document.activeElement));
   await end.fill('2027-01-11');
   assert.equal(await range(),null);assert(await set.isDisabled());
   assert.match(await page.locator('.ticket-error').textContent(),/demo season/);
   await end.fill('2027-01-20');
   assert.equal(await range(),null);assert(await set.isDisabled());
   assert.match(await page.locator('.ticket-error').textContent(),/on or after/);
   assert.equal(await end.getAttribute('aria-invalid'),'true');
   assert.equal(await form.evaluate(f=>f.checkValidity()),false);
   await end.fill('');assert.equal(await range(),null);assert(await set.isDisabled());
   await end.fill('2027-01-23');
   assert.deepEqual(await range(),{start:'2027-01-23',end:'2027-01-23',days:1});
   assert.equal(await page.locator('.ticket-span').textContent(),'1 day');
   await start.fill("2027-01-12");await end.fill("2027-02-28");assert.equal((await range()).days,48);
   await start.fill('2027-01-30');await end.fill('2027-02-02');
   const expected={start:'2027-01-30',end:'2027-02-02',days:4};
   assert.deepEqual(await range(),expected);
   assert.deepEqual(await form.evaluate(f=>Object.fromEntries(new FormData(f))),{start:expected.start,end:expected.end});
   if(width<500)await set.tap();else await set.press('Enter');
   assert.equal(await picker.getAttribute('data-stamped'),'');
   assert(await set.isDisabled());
   assert.deepEqual(await picker.evaluate(e=>e.events),[expected]);
   await end.fill('2027-02-03');assert.equal(await picker.getAttribute('data-stamped'),null);
   await reset.click();
   await page.waitForFunction(()=>document.querySelector('.ticket-span').textContent==='3 days');
   assert.deepEqual(await range(),{start:'2027-01-23',end:'2027-01-25',days:3});
   assert.equal(await picker.getAttribute('data-stamped'),null);
   assert.deepEqual(await picker.evaluate(e=>e.events),[expected]);
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await page.locator('.ticket-state').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
   assert(await page.locator('.ticket img').evaluate(async e=>{await e.decode();return e.naturalWidth===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert(requests.every(url=>["/","/calendar-ticket.css","/calendar-ticket.js","/colophon-gallery.webp","/favicon.ico"].includes(new URL(url).pathname)));
   assert.equal(requests.filter(url=>new URL(url).pathname==="/").length,1);
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.TICKET_SCREENSHOT)await page.screenshot({path:process.env.TICKET_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Calendar Ticket passed: valid and reversed ranges, UTC dates, blank and boundary checks, actual FormData, keyboard/touch, reset, no request, reduced motion and art at 930/390/320.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
