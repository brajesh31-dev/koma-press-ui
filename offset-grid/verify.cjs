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
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/');
   await page.evaluate(()=>customElements.whenDefined('koma-offset-grid'));
   const grid=page.locator('.offset-grid'),host=page.locator('koma-offset-grid');
   const option=n=>page.getByRole('radio',{name:new RegExp('^'+n+' column')});
   const reset=page.getByRole('button',{name:'Reset layout'});
   await host.evaluate(e=>{e.events=[];e.addEventListener('koma-grid',event=>e.events.push(event.detail));});
   const check=async(expected,max)=>{
    await page.waitForFunction(({expected,max})=>{const e=document.querySelector('koma-offset-grid');return e.columns===expected&&e.availableColumns===max&&Number(e.querySelector('input:checked')?.value)===expected;},{expected,max});
    assert.equal(await grid.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),expected);
    const row=await grid.locator('li').evaluateAll(items=>items.filter(item=>item.offsetTop===items[0].offsetTop).length);
    assert.equal(row,expected);
    assert(await option(expected).isChecked());
    assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('columns')),String(expected));
    for(let i=1;i<=4;i++)assert.equal(await option(i).isDisabled(),i>max);
   };
   const maximum=width===930?4:width===390?2:1;
   const preferred=Math.min(3,maximum);
   await check(preferred,maximum);
   assert.deepEqual(await grid.locator('figcaption').allTextContents(),['01 Footbridge','02 The leaf','03 Bookshop','04 Last train']);
   if(width===930){
    await page.keyboard.press('Tab');
    assert(await option(3).evaluate(e=>e===document.activeElement));
    await option(3).press('ArrowRight');await check(4,4);
    assert.deepEqual(await host.evaluate(e=>e.events.at(-1)),{columns:4,maxColumns:4,requested:4,reason:'selection'});
    // Measure the component, not the viewport: squeeze its parent then restore it.
    await host.evaluate(e=>e.style.width='280px');await check(1,1);
    assert(await option(1).evaluate(e=>e===document.activeElement));
    assert.match(await page.locator('#offset-status').textContent(),/4 restored/);
    await host.evaluate(e=>e.style.width='');await check(4,4);
    assert.equal(await host.evaluate(e=>e.events.at(-1).reason),'resize');
   } else if(width===390){
    await page.locator('label').filter({has:option(1)}).tap();await check(1,2);
    await option(1).focus();await option(1).press('ArrowRight');await check(2,2);
    await option(2).press('ArrowRight');await check(1,2);
   } else {
    await page.locator('label').filter({has:option(1)}).tap();await check(1,1);
    await page.locator('label').filter({has:option(3)}).tap({force:true});await check(1,1);
   }
   if(width<500)await reset.tap();else await reset.click();
   await check(preferred,maximum);
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await grid.locator('figure').first().evaluate(e=>getComputedStyle(e).animationName),'none');
   assert(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.every(i=>i.naturalWidth===768&&i.naturalHeight===512);}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.GRID_SCREENSHOT)await page.screenshot({path:process.env.GRID_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Offset Grid passed: physical CSS columns, container resizing and restore, disabled choices, native FormData, reset, keyboard/touch, art/no overflow and reduced motion at 930/390/320.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
