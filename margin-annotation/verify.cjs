const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const dir=__dirname,sourceOnly=process.argv.includes('--source-only');
(async()=>{
 if(!sourceOnly)assert(fs.existsSync(path.join(dir,'margin-annotation-desk.webp')),'Original artwork is required');
 const server=http.createServer((req,res)=>{const p=path.resolve(dir,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(dir+'/')){res.writeHead(403);res.end();return}fs.readFile(p,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(p)]||'application/octet-stream'});res.end(b)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();
 try{for(const width of [930,390,320]){
  const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.evaluate(()=>customElements.whenDefined('koma-margin-annotation'));
  const c=page.locator('koma-margin-annotation'),editor=c.locator('textarea'),save=c.getByRole('button',{name:'Save note'}),undo=c.getByRole('button',{name:'Undo removal'});
  await c.evaluate(e=>{e.events=[];e.addEventListener('koma-annotations-change',ev=>e.events.push(ev.detail.source));});
  const state=async expected=>{assert.deepEqual(await c.evaluate(e=>e.annotations.map(n=>[n.id,n.note])),expected);assert.deepEqual(await c.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('annotations')).map(n=>[n.id,n.note])),expected);assert.equal(await c.locator('.passage.noted').count(),expected.length)};
  await state([]);await editor.fill('  ');await save.click();await state([]);assert(await editor.evaluate(e=>!e.validity.valid));
  await editor.fill('Fix <type & spacing>');await save.click();await state([['p1','Fix <type & spacing>']]);assert(await c.locator('.notes').getByText('Fix <type & spacing>',{exact:true}).isVisible());
  const p3=c.locator('input[value=p3]');if(width<500)await p3.tap();else await p3.press('Space');assert(await p3.isChecked());assert.equal(await editor.inputValue(),'');
  await editor.fill('Check trim');await save.press('Enter');await state([['p1','Fix <type & spacing>'],['p3','Check trim']]);
  await c.getByRole('button',{name:'Edit note p1'}).click();assert.equal(await editor.inputValue(),'Fix <type & spacing>');assert(await editor.evaluate(e=>e===document.activeElement));await editor.fill('New note');await save.click();await state([['p1','New note'],['p3','Check trim']]);
  await c.getByRole('button',{name:'Remove note p1'}).click();await state([['p3','Check trim']]);assert(await undo.evaluate(e=>e===document.activeElement));await undo.click();await state([['p1','New note'],['p3','Check trim']]);assert(await undo.isDisabled());
  await c.getByRole('button',{name:'Remove note p1'}).click();await editor.fill('More recent');await save.click();await undo.click();await state([['p1','More recent'],['p3','Check trim']]);assert(await c.getByRole('status').getByText(/newer note exists/i).isVisible());
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await c.locator('.passage.noted .sentence').first().evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await c.getByRole('button',{name:'Reset all'}).click();await state([]);assert(await c.locator('input[value=p1]').isChecked());assert.equal(await editor.inputValue(),'');assert.deepEqual(await c.evaluate(e=>e.events),['save','save','save','remove','undo','remove','save','reset']);
  if(!sourceOnly)assert(await c.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px verified');
 }}finally{await browser.close();server.close()}
 console.log(sourceOnly?'Source behavior verified; original WebP pending.':'Original artwork and behavior passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
