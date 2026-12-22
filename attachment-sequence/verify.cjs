const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const dir=__dirname,sourceOnly=process.argv.includes('--source-only');
(async()=>{
 if(!sourceOnly)assert(fs.existsSync(path.join(dir,'binding-tray.webp')),'Original artwork is required before release');
 const server=http.createServer((req,res)=>{const p=path.resolve(dir,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(dir+'/')){res.writeHead(403);res.end();return}fs.readFile(p,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(p)]||'application/octet-stream'});res.end(b)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
 try{for(const width of [930,390,320]){
  const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.evaluate(()=>customElements.whenDefined('koma-attachment-sequence'));const c=page.locator('koma-attachment-sequence'),picker=c.locator('input'),undo=c.getByRole('button',{name:'Undo change'});
  await page.evaluate(()=>{const e=document.createElement('input');e.name='other';e.defaultValue='preserve';document.querySelector('form').append(e)});
  await c.evaluate(e=>{e.events=[];e.addEventListener('koma-attachments-change',ev=>e.events.push(ev.detail.source))});
  const fixture=(name,content)=>({name,mimeType:'text/plain',buffer:Buffer.from(content)});
  const order=async expected=>{
   const result=await page.locator('form').evaluate(async f=>{const data=new FormData(f);return {files:await Promise.all(data.getAll('pages').map(async v=>[v.name,await v.text()])),other:data.get('other')}});
   assert.deepEqual(result,{files:expected,other:'preserve'});assert.deepEqual(await c.evaluate(e=>e.files.map(f=>f.name)),expected.map(x=>x[0]));
  };
  await order([]);await picker.setInputFiles([fixture('chapter A.txt','AAA'),fixture('chapter B.txt','BBB'),fixture('chapter C.txt','CCC')]);await order([['chapter A.txt','AAA'],['chapter B.txt','BBB'],['chapter C.txt','CCC']]);
  assert(await c.getByRole('button',{name:'Move up chapter A.txt from position 1'}).isDisabled());
  const up=c.getByRole('button',{name:'Move up chapter C.txt from position 3'});if(width<500)await up.tap();else await up.press('Enter');
  await order([['chapter A.txt','AAA'],['chapter C.txt','CCC'],['chapter B.txt','BBB']]);assert(await c.getByRole('button',{name:'Move up chapter C.txt from position 2'}).evaluate(e=>e===document.activeElement));
  await c.getByRole('button',{name:'Move down chapter A.txt from position 1'}).press('Space');await order([['chapter C.txt','CCC'],['chapter A.txt','AAA'],['chapter B.txt','BBB']]);await undo.click();await order([['chapter A.txt','AAA'],['chapter C.txt','CCC'],['chapter B.txt','BBB']]);
  await c.getByRole('button',{name:'Remove chapter C.txt from position 2'}).click();await order([['chapter A.txt','AAA'],['chapter B.txt','BBB']]);await undo.click();await order([['chapter A.txt','AAA'],['chapter C.txt','CCC'],['chapter B.txt','BBB']]);
  await picker.setInputFiles([fixture('D.txt','D'),fixture('E.txt','E'),fixture('F.txt','F'),fixture('G.txt','G')]);assert.equal(await c.locator('li').count(),6);assert.match(await c.locator('.as-status').textContent(),/1 exceed/);
  await picker.setInputFiles([fixture('H.txt','H')]);assert.match(await c.locator('.as-status').textContent(),/limit reached/i);assert.equal(await c.locator('li').count(),6);
  await page.getByRole('button',{name:'Review order'}).click();assert.equal(await page.locator('#review').textContent(),'chapter A.txt → chapter C.txt → chapter B.txt → D.txt → E.txt → F.txt');
  assert.deepEqual(await c.evaluate(e=>e.events),['add','up','down','undo','remove','undo','add']);
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await c.locator('li').first().evaluate(e=>getComputedStyle(e).animationName),'none');
  await page.getByRole('button',{name:'Reset all'}).click();await order([]);assert(await undo.isDisabled());assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px verified');
 }}finally{await browser.close();server.close()}
 console.log(sourceOnly?'Source behavior verified; original WebP pending.':'Original art and interaction passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
