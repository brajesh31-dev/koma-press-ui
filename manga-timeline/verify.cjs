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
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const url='http://127.0.0.1:'+server.address().port;
   await page.goto(url+'/#tl-proof');
   await page.evaluate(()=>customElements.whenDefined('koma-manga-timeline'));
   const host=page.locator('koma-manga-timeline');
   const selected=()=>host.evaluate(e=>e.selected);
   assert.deepEqual(await selected(),{id:'tl-proof',date:'2027-02-25'});
   await host.evaluate(node=>{
    const parent=node.parentNode,track=node.querySelector('ol');
    node.remove();track.append(...[...track.children].reverse());parent.append(node);
    node.events=[];node.addEventListener('koma-timeline',e=>node.events.push(e.detail));
   });
   const all=await host.locator('ol time').evaluateAll(nodes=>nodes.map(n=>n.dateTime));
   assert.deepEqual(all,['2027-01-08','2027-01-24','2027-02-06','2027-02-25','2027-03-07','2027-03-19']);
   const period=page.getByRole('combobox',{name:'Production period'});
   const visibleTimes=()=>host.locator('ol li:not([hidden]) time').evaluateAll(nodes=>nodes.map(n=>n.dateTime));
   await period.selectOption('2027-02');
   assert.deepEqual(await visibleTimes(),['2027-02-06','2027-02-25']);
   assert.equal(await host.locator('[data-count]').textContent(),'2 milestones');
   assert.equal((await selected()).id,'tl-proof');
   const ink=page.getByRole('link',{name:'Inks delivered'});
   if(width<500)await ink.tap();else {await ink.focus();await ink.press('Enter');}
   await page.waitForURL('**/#tl-ink');
   assert.equal((await selected()).id,'tl-ink');
   assert(await page.locator('#tl-ink').isVisible());
   assert.equal(await ink.getAttribute('aria-current'),'location');
   assert.equal(await host.locator('article:not([hidden])').count(),1);
   await period.selectOption('2027-01');
   assert.deepEqual(await visibleTimes(),['2027-01-08','2027-01-24']);
   assert.equal((await selected()).id,'tl-script');
   assert.equal(new URL(page.url()).hash,'');
   await period.selectOption('2027-04');
   assert.deepEqual(await visibleTimes(),[]);
   assert.equal(await selected(),null);
   assert(await host.locator('[data-empty]').isVisible());
   await page.evaluate(()=>location.hash='#tl-shelf');
   await page.waitForFunction(()=>document.querySelector('koma-manga-timeline').selected?.id==='tl-shelf');
   assert.equal(await period.inputValue(),'all');
   assert.equal((await visibleTimes()).length,6);
   assert(await host.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.every(i=>i.naturalWidth===512);}));
   assert.equal(await host.evaluate(e=>e.events.length),4);
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await host.locator('a[aria-current]').evaluate(e=>getComputedStyle(e,'::before').transitionDuration),'0s');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.TIMELINE_SCREENSHOT)await page.screenshot({path:process.env.TIMELINE_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Manga Timeline passed: chronological reordering, date filtering, empty and selected states, keyboard/touch links, anchors, art, reduced motion and 930/390/320 layout.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
