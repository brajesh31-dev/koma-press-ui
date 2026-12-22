const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const dir=__dirname,sourceOnly=process.argv.includes('--source-only');
(async()=>{
 if(!sourceOnly)assert(fs.existsSync(path.join(dir,'press-schedule.webp')),'Original artwork is required before release');
 const server=http.createServer((req,res)=>{const p=path.resolve(dir,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(dir+'/')){res.writeHead(403);res.end();return}fs.readFile(p,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(p)]||'application/octet-stream'});res.end(b)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
 try{for(const width of [930,390,320]){
  const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.evaluate(()=>customElements.whenDefined('koma-press-slot-grid'));const c=page.locator('koma-press-slot-grid');
  await c.evaluate(e=>{e.events=[];e.addEventListener('koma-slot-change',ev=>e.events.push(ev.detail.value))});
  const get=k=>c.locator('button[data-key="'+k+'"]');const value=async s=>{assert.equal(await c.evaluate(e=>e.value),s);assert.equal(await page.locator('form').evaluate(e=>new FormData(e).get('slot')),s);assert.equal(await c.locator('button[aria-pressed=true]').count(),s?1:0)};
  await value('');assert.equal(await c.locator('td[data-status=unknown]').count(),3);assert.equal(await c.locator('td[data-status=full] button').count(),0);assert.equal(await c.locator('td[data-status=unknown] button').count(),0);assert.equal(await c.locator('td[data-status=closed] button').count(),0);
  let a=get('2027-01-19T09:00'),b=get('2027-01-21T09:00'),d=get('2027-01-21T14:00');
  if(width<500)await a.tap();else await a.click();await value('2027-01-19T09:00');await a.press('ArrowRight');assert(await b.evaluate(e=>e===document.activeElement));await b.press('Space');await value('2027-01-21T09:00');await b.press('ArrowDown');assert(await d.evaluate(e=>e===document.activeElement));await d.press('Enter');await value('2027-01-21T14:00');
  await d.click();assert.deepEqual(await c.evaluate(e=>e.events),['2027-01-19T09:00','2027-01-21T09:00','2027-01-21T14:00']);
  await page.getByRole('button',{name:'Review selection'}).click();assert.equal(await page.locator('#preview').textContent(),'2027-01-21T14:00');
  await page.getByRole('button',{name:'Clear',exact:true}).click();await value('');
  assert.equal(await c.evaluate(e=>{try{e.value='2027-01-20T09:00';return false}catch{return e.value===''}}),true);
  await c.evaluate(e=>{e.value='2027-01-21T14:00';e.schedule={days:['2027-01-21'],times:['14:00'],slots:[{date:'2027-01-21',time:'14:00',status:'full'}]}});await value('');assert.equal(await c.getByText('No slot selected.',{exact:true}).count(),1);
  assert.equal(await c.evaluate(e=>{try{e.schedule={days:['2027-02-30'],times:['14:00'],slots:[]};return false}catch{return e.querySelector('td').dataset.status==='full'}}),true);
  await c.evaluate(e=>{e.schedule={days:['2027-01-21'],times:['14:00'],slots:[{date:'2027-01-21',time:'14:00',status:'open',capacity:1}]}});
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await d.evaluate(e=>getComputedStyle(e).transitionDuration),'0s');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px verified');
 }}finally{await browser.close();server.close()}
 console.log(sourceOnly?'Source behavior verified; original WebP pending.':'Original art and interaction passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
