const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http');
const fs=require('node:fs');
const {join,extname,basename}=require('node:path');

(async()=>{
 const srv=http.createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const file=basename(path)||'index.html';
  const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[extname(file)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,file),(err,data)=>{if(err)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(data);});
 });
 await new Promise(resolve=>srv.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage();
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   await page.goto('http://127.0.0.1:'+srv.address().port);
   await page.evaluate(()=>customElements.whenDefined('koma-ink-compare'));
   const component=page.locator('koma-ink-compare');
   const range=page.getByRole('slider',{name:'Screentone reveal'});
   const stage=page.locator('[data-compare-stage]');
   await component.evaluate(e=>{e.events=[];e.addEventListener('koma-compare',ev=>e.events.push(ev.detail));});
   const value=()=>range.evaluate(e=>e.valueAsNumber);
   const check=async expected=>{
    assert.equal(await value(),expected);
    assert.equal(await range.getAttribute('aria-valuetext'),`${expected} percent screentone, ${100-expected} percent line art`);
    assert.equal(await component.locator('output b').textContent(),expected+'%');
    const actual=await component.evaluate(e=>parseFloat(getComputedStyle(e).getPropertyValue('--ink-split')));
    assert.equal(actual,expected);
   };
   await check(54);
   await range.focus();
   assert(await stage.evaluate(e=>e.matches(':focus-within')));
   await range.press('Home');await check(0);
   await range.press('End');await check(100);
   await range.press('ArrowLeft');await check(99);
   await range.press('ArrowRight');await check(100);
   const box=await stage.boundingBox();
   const move=async target=>{
    const x=box.x+box.width*target, y=box.y+box.height*0.5;
    if(width<500) await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    assert(Math.abs(await value()-target*100)<=2);
   };
   await move(.25);await move(.76);
   if(width===930){
    const start=await value();
    await page.mouse.move(box.x+box.width*start/100,box.y+box.height*.5);
    await page.mouse.down();
    await page.mouse.move(box.x+box.width*.33,box.y+box.height*.5,{steps:12});
    assert(Math.abs(await value()-33)<=2);
    await page.mouse.move(box.x+box.width*.65,box.y+box.height*.5,{steps:12});
    assert(Math.abs(await value()-65)<=2);
    await page.mouse.up();
   }else{
    const cdp=await context.newCDPSession(page);
    const touch=(type,ratio)=>cdp.send("Input.dispatchTouchEvent",{type,touchPoints:ratio===undefined?[]:[{x:box.x+box.width*ratio,y:box.y+box.height*.5}]});
    const start=await value();
    await touch("touchStart",start/100);
    for(const r of [.70,.60,.50,.40])await touch("touchMove",r);
    assert(Math.abs(await value()-40)<=2);
    for(const r of [.48,.56,.64])await touch("touchMove",r);
    assert(Math.abs(await value()-64)<=2);
    await touch("touchEnd");
   }
   const midpoint=page.getByRole('button',{name:'Split 50 / 50'});
   await midpoint.click();await check(50);
   let events=await component.evaluate(e=>e.events);
   assert.deepEqual(events.at(-1),{tone:50,line:50});
   assert(events.some(e=>e.tone===0&&e.line===100));
   assert(events.every(e=>e.tone+e.line===100));
   await midpoint.click();assert.equal(await component.evaluate(e=>e.events.length),events.length);
   await component.evaluate(e=>e.value=-200);await check(0);
   await component.evaluate(e=>e.value=200);await check(100);
   await component.evaluate(e=>e.value=54);await check(54);
   assert.equal(await component.evaluate(e=>e.events.length),events.length);
   assert(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>img.decode()));return imgs.every(img=>img.naturalWidth===1536&&img.naturalHeight===1024);}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.COMPARE_SCREENSHOT)await page.screenshot({path:process.env.COMPARE_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Ink Compare: pointer drag and reversal, mobile drag and tap, keyboard limits, focus, values/events, aligned images and no overflow at 930/390/320 passed.');
 }finally{await browser?.close();srv.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
