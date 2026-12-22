const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');const dir=__dirname,sourceOnly=process.argv.includes('--source-only');
(async()=>{
 if(!sourceOnly)assert(fs.existsSync(path.join(dir,'proof-magnifier.webp')),'Original artwork is required before release');
 const server=http.createServer((req,res)=>{const p=path.resolve(dir,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(dir+'/')){res.writeHead(403);res.end();return}fs.readFile(p,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(p)]||'application/octet-stream'});res.end(b)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
 try{for(const width of [930,390,320]){
  const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.evaluate(()=>customElements.whenDefined('koma-proof-row-details'));const c=page.locator('koma-proof-row-details');
  const expanded=async arr=>{assert.deepEqual(await c.evaluate(e=>e.expanded),arr);assert.equal(await c.locator('.pd-detail:visible').count(),arr.length)};
  await c.evaluate(e=>{e.events=[];e.addEventListener('koma-proof-details-change',ev=>e.events.push(ev.detail))});await expanded([]);
  const a=c.locator('button[data-toggle="KP-01"]'),b=c.locator('button[data-toggle="KP-02"]'),z=c.locator('button[data-toggle="KP-03"]');
  assert.deepEqual(await c.locator('tbody tr[data-job="KP-01"]:not(.pd-detail) td').allTextContents(),['2','1','Open details']);
  if(width<500)await a.tap();else await a.press('Enter');await expanded(['KP-01']);assert.equal(await a.getAttribute('aria-expanded'),'true');
  await b.press('Space');await expanded(['KP-01','KP-02']);await a.click();await expanded(['KP-02']);
  await z.click();await expanded(['KP-02','KP-03']);assert(await c.locator('.pd-detail[data-job="KP-03"]').getByText('Unreported',{exact:true}).isVisible());
  await c.getByRole('button',{name:'Expand all'}).click();await expanded(['KP-01','KP-02','KP-03']);
  await c.getByRole('button',{name:'Collapse all'}).click();await expanded([]);
  await b.click();await expanded(['KP-02']);assert.equal(await c.evaluate(e=>e.events.length),7);
  await c.evaluate(e=>{e.jobs=[{id:'KP-02',title:'Updated <proof &>',checks:[{label:'Fold',status:'unknown',note:'No measurement'}]},{id:'KP-04',title:'New job',checks:[]}]});
  await expanded(['KP-02']);assert(await c.getByText('Updated <proof &>',{exact:true}).isVisible());assert.equal(await b.evaluate(e=>e===document.activeElement),true);assert.equal(await c.evaluate(e=>e.events.length),7);
  assert.equal(await c.evaluate(e=>{try{e.jobs=[{id:'x',checks:[]},{id:'x',checks:[]}];return false}catch{return e.expanded.join()==='KP-02'}}),true);
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await c.locator('.pd-detail:visible').evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await c.evaluate(e=>{e.jobs=[]});await expanded([]);assert(await c.getByRole('button',{name:'Expand all'}).isDisabled());assert(await c.getByText('No proof jobs supplied.').isVisible());
  if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px verified');
 }}finally{await browser.close();server.close()}
 console.log(sourceOnly?'Source behavior verified; original WebP pending.':'Original art and interaction passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
