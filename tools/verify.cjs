const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'); const fs=require('node:fs');
const {resolve}=require('node:path');
(async()=>{
const root=resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!path.startsWith(root+'/')){res.writeHead(403);res.end();return;}
 const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[require('node:path').extname(path)]||'application/octet-stream';
 fs.readFile(path,(err,bytes)=>{if(err){res.writeHead(404);res.end();}else{res.writeHead(200,{'Content-Type':mime});res.end(bytes);}});
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
try {
 for(const width of [930,390,320]){
 const context=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/panel-cut/index.html');
 await page.evaluate(()=>customElements.whenDefined('koma-panel-tabs'));const component=page.locator('koma-panel-tabs'); await component.evaluate(e=>{e.events=[];e.addEventListener('koma-change',ev=>e.events.push(ev.detail.value))});
 assert.equal(await component.evaluate(e=>e.value),'turn');
 const chapter=key=>page.locator('#tab-'+key);
 const selected=async key=>{assert.equal(await component.getAttribute('value'),key);assert.equal(await chapter(key).getAttribute('aria-selected'),'true');assert(await page.locator('#'+key).isVisible());assert.equal(await page.locator('[role=tab][aria-selected=true]').count(),1);};
 if(width<500)await chapter('horizon').tap();else await chapter('horizon').click();
 await selected('horizon');assert(await page.getByRole('button',{name:'Next chapter'}).isDisabled());
 await chapter('arrival').click();await selected('arrival');
 assert.equal(await chapter('arrival').getAttribute('data-direction'),'back');
 assert(await page.getByRole('button',{name:'Previous chapter'}).isDisabled());
 await chapter('arrival').press('ArrowRight');await selected('turn');
 await chapter('turn').press('End');await selected('horizon');
 await chapter('horizon').press('ArrowRight');await selected('arrival');
 assert.deepEqual(await component.evaluate(e=>e.events),['horizon','arrival','turn','horizon','arrival']);
 assert.equal(await component.evaluate(e=>e.select('turn')),true);await selected('turn');
 assert.equal(await component.evaluate(e=>e.select('bogus')),false);
 assert.equal(await component.evaluate(e=>e.events.length),5);
 await page.emulateMedia({reducedMotion:'reduce'});await chapter('arrival').click();
 assert.equal(await chapter('arrival').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert(await page.locator('img').evaluateAll(async es=>{await Promise.all(es.map(e=>e.decode()));return es.every(e=>e.naturalWidth===724)}));
 assert.deepEqual(errors,[]);
 await page.goto(base+'/speech-note/index.html');await page.evaluate(()=>customElements.whenDefined('koma-speech-note'));
 const note=page.locator('koma-speech-note'), field=page.getByRole('textbox',{name:'Dialogue'}), set=page.getByRole('button',{name:'Set proof'});
 await note.evaluate(e=>{e.events=[];e.addEventListener('koma-note',ev=>e.events.push(ev.detail))});
 await field.fill('👨‍👩‍👧‍👦á');assert.equal(await page.locator('#count').textContent(),'2 / 140');
 await field.fill('x'.repeat(141));assert(await set.isDisabled());assert.equal(await field.getAttribute('aria-invalid'),'true');
 await field.fill('   ');assert(await set.isDisabled());
 const phrase='A < B & a new line.\nNext frame.';
 await field.fill(phrase);assert(!(await set.isDisabled()));
 await page.getByRole('button',{name:'Clear',exact:true}).click();assert.equal(await field.inputValue(),'');
 await page.getByRole('button',{name:'Undo clear'}).click();assert.equal(await field.inputValue(),phrase);
 assert.equal(await note.locator('form').evaluate(f=>new FormData(f).get('dialogue')),phrase);
 if(width<500)await set.tap();else await set.click();
 assert(await note.locator('.proof').isVisible());assert.equal(await note.locator('.proof p').textContent(),phrase);
 assert.equal(await note.evaluate(e=>e.proof),phrase);assert.equal(await note.evaluate(e=>e.events.length),1);
 assert.equal(await page.getByRole('button',{name:'Edit line'}).evaluate(e=>document.activeElement===e),true);
 await page.getByRole('button',{name:'Edit line'}).click();assert.equal(await field.inputValue(),phrase);
 assert.equal(await field.evaluate(e=>document.activeElement===e),true);
 await set.click();assert.equal(await note.evaluate(e=>e.events.length),1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('.studio').evaluate(async e=>{await e.decode();return e.naturalWidth}),1536);
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.stamp').evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.deepEqual(errors,[]);
 await require("../paper-bookmark/verify.cjs")(page,base,width);
 await require("../chapter-pagination/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await require("../ledger-sort/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await require("../receipt-reveal/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await require("../night-mode-switch/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await require("../draft-history/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await require("../ink-progress-steps/verify.cjs")(page,base,width);
 assert.deepEqual(errors,[]);
 await context.close();
 }
 await require("../station-nav/verify.cjs")(browser,base);
 const page=await browser.newPage({viewport:{width:1100,height:930}});
 await page.goto(base+'/index.html');
 assert.equal(await page.locator('iframe').count(),JSON.parse(fs.readFileSync(resolve(root,'package.json'))).files.filter(f=>fs.existsSync(resolve(root,f,'package.json'))).length);
 const total=await page.locator('article').count();
 const query=page.getByRole('searchbox',{name:'Search components'});
 await query.fill('paper layout');
 assert.equal(await page.locator('article:visible').count(),1);
 assert(await page.locator('#paper-layout').isVisible());
 assert.equal(await page.locator('#gallery-count').textContent(),'1 of '+total+' components');
 for (const [term,slug] of [['delete draft','cut-confirm'],['resize sidebar','press-split'],['show hide password','sealed-password']]) {
   await query.fill(term);
   assert(await page.locator('#'+slug).isVisible(),term+' must find '+slug);
   assert.equal(await page.locator('article:visible').count(),1,term+' should find the matching job');
 }
 await query.fill('no-such-koma-control');
 assert(await page.locator('#gallery-empty').isVisible());
 await page.getByRole('button',{name:'Clear filters'}).click();
 await page.waitForFunction(n=>document.querySelectorAll('article:not([hidden])').length===n,total);
 const typography=await page.locator('.eyebrow').evaluateAll(es=>es.filter(e=>e.textContent.trim()==='Volume 01 / Typography').length);
 await page.getByRole('combobox',{name:'Category'}).selectOption('Typography');
 assert.equal(await page.locator('article:visible').count(),typography);
 await page.getByRole('button',{name:'Clear filters'}).click();
 await page.waitForFunction(n=>document.querySelectorAll('article:not([hidden])').length===n,total);

 assert.equal(await page.frameLocator('iframe[src="panel-cut/index.html"]').locator('koma-panel-tabs').getAttribute('value'),'turn');
 await page.goto(base+'/speech-note/index.html');await page.evaluate(()=>customElements.whenDefined('koma-speech-note'));await page.screenshot({path:process.env.SCREENSHOT||'/tmp/koma-press-preview.png',fullPage:true});
 console.log('Panel Cut and Speech Note: interaction, reverse, validation, Unicode count, focus, literal FormData, reduced motion, artwork and gallery checks passed at 930/390/320.');
}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
