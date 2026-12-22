const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const dir=__dirname,sourceOnly=process.argv.includes('--source-only');
(async()=>{
 if(!sourceOnly)assert(fs.existsSync(path.join(dir,'clockmaker.webp')),'Original artwork is required before release');
 const server=http.createServer((req,res)=>{const p=path.resolve(dir,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(dir+'/')){res.writeHead(403);res.end();return}fs.readFile(p,(err,b)=>{if(err){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}[path.extname(p)]||'application/octet-stream'});res.end(b)})});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
 try{for(const width of [930,390,320]){
  const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('http://127.0.0.1:'+server.address().port+'/index.html');await page.evaluate(()=>customElements.whenDefined('koma-press-clock'));
  const clock=page.locator('koma-press-clock'),field=clock.locator('input'),dial=clock.locator('.clock-face');
  const value=async s=>{assert.equal(await clock.evaluate(e=>e.value),s);assert.equal(await page.locator('form').evaluate(e=>new FormData(e).get('pressTime')),s);assert.equal(await clock.locator('.clock-exact').textContent(),s+' local time')};
  await clock.evaluate(e=>{e.events=[];e.addEventListener('koma-clock-change',ev=>e.events.push(ev.detail))});await value('09:30');
  await field.fill('23:59');await field.press('Tab');await value('23:59');
  const pm=clock.getByRole('button',{name:'AM',exact:true});if(width<500)await pm.tap();else await pm.click();await value('11:59');await pm.click();
  const drag=async (angles,cancel=false)=>{await dial.scrollIntoViewIfNeeded();const b=await dial.boundingBox(),cx=b.x+b.width/2,cy=b.y+b.height/2,r=b.width*.35,coords=a=>[cx+Math.sin(a*Math.PI/180)*r,cy-Math.cos(a*Math.PI/180)*r];await page.mouse.move(...coords(angles[0]));await page.mouse.down();for(const a of angles.slice(1))await page.mouse.move(...coords(a));if(cancel)await page.keyboard.press('Escape');await page.mouse.up()};
  await drag([30,90]);await value('03:59');await drag([90,30]);await value('01:59');
  await clock.getByRole('button',{name:'Minute',exact:true}).click();await drag([0,90]);await value('01:15');await drag([90,180],true);await value('01:15');
  assert.deepEqual(await clock.evaluate(e=>e.events),[{value:'23:59',source:'field'},{value:'11:59',source:'period'},{value:'03:59',source:'dial'},{value:'01:59',source:'dial'},{value:'01:15',source:'dial'}]);
  await page.getByRole('button',{name:'Review time'}).click();assert.equal(await page.locator('#review').textContent(),'01:15');
  await page.getByRole('button',{name:'Reset',exact:true}).click();await value('09:30');assert.equal(await clock.getByRole('button',{name:'Hour',exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await clock.evaluate(e=>{try{e.value='25:00';return false}catch{ return e.value==='09:30'}}),true);
  await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await clock.locator('.clock-minute').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
  assert.deepEqual(errors,[]);await ctx.close();console.log(width+'px verified');
 }}finally{await browser.close();server.close()}
 console.log(sourceOnly?'Source behavior passed; original WebP still required.':'Original art and interaction passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
