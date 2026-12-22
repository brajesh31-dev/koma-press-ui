const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceOnly=process.argv.includes('--source-only'),pack=process.argv.includes('--pack');

(async()=>{
 if(sourceOnly&&pack)throw Error('Source-only checks cannot verify --pack.');
 if(!sourceOnly)assert.equal(fs.readFileSync(join(__dirname,'weekday-collage.webp')).toString('ascii',8,12),'WEBP');
 const server=http.createServer((req,res)=>{
  const name=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(name)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,name),(err,data)=>{
   if(err)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(data);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,timezoneId:'America/Los_Angeles',reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
   await page.goto(url);
   await page.evaluate(()=>customElements.whenDefined('koma-press-weekdays'));
   const host=page.locator('koma-press-weekdays'),form=page.locator('form'),first=page.getByLabel('First date'),last=page.getByLabel('Last date');
   const mon=page.getByRole('checkbox',{name:'Monday'}),wed=page.getByRole('checkbox',{name:'Wednesday'}),sun=page.getByRole('checkbox',{name:'Sunday'});
   const set=page.getByRole('button',{name:'Set local rule'}),cancel=page.getByRole('button',{name:'Cancel changes'}),reset=page.getByRole('button',{name:'Reset defaults'});
   const rule=()=>host.evaluate(e=>e.rule);
   const dates=()=>host.locator('time').evaluateAll(nodes=>nodes.map(e=>e.dateTime));
   const values=()=>form.evaluate(f=>[...new FormData(f)]);
   const choose=async box=>{
    if(width<500)await page.locator('label').filter({has:box}).tap();
    else{await box.focus();await box.press('Space');}
   };
   const activate=async button=>width<500?button.tap():button.press('Enter');
   const defaults=['2027-02-01','2027-02-03','2027-02-08','2027-02-10'];
   await host.evaluate(e=>{e.events=[];e.addEventListener('koma-press-rule',ev=>e.events.push(ev.detail));});
   assert.deepEqual(await dates(),defaults);
   assert.deepEqual((await rule()).weekdays,[1,3]);
   await choose(sun);
   assert.deepEqual(await dates(),['2027-02-01','2027-02-03','2027-02-07','2027-02-08','2027-02-10','2027-02-14']);
   assert.deepEqual(await values(),[['start','2027-02-01'],['end','2027-02-14'],['weekday','1'],['weekday','3'],['weekday','0']]);
   await activate(cancel);assert.deepEqual(await dates(),defaults);
   assert(await first.evaluate(e=>e===document.activeElement));
   await choose(sun);
   const applied=await rule();
   await activate(set);
   assert(await host.evaluate(e=>e.hasAttribute('data-applied')));
   assert.deepEqual(await host.evaluate(e=>e.events),[applied]);
   await choose(mon);assert(!(await host.evaluate(e=>e.hasAttribute('data-applied'))));
   await activate(cancel);
   assert.deepEqual(await rule(),applied);
   assert(await host.evaluate(e=>e.hasAttribute('data-applied')));
   await first.fill('2027-02-18');
   assert.equal(await rule(),null);assert(await set.isDisabled());
   assert.match(await page.getByRole('status').textContent(),/must not precede/);
   await last.fill('2027-03-22');assert.equal(await rule(),null);
   assert.match(await page.getByRole('status').textContent(),/31 days/);
   await last.fill('2027-04-01');assert.equal(await rule(),null);
   assert.match(await page.getByRole('status').textContent(),/January–March/);
   await first.fill('2027-03-01');await last.fill('2027-03-31');
   assert((await rule()).dates.includes('2027-03-31'));
   await first.fill('2027-03-02');await last.fill('2027-03-02');
   assert.deepEqual(await dates(),[]);assert(await set.isDisabled());
   assert.match(await page.getByRole('status').textContent(),/No chosen weekdays/);
   await choose(mon);await choose(wed);await choose(sun);
   assert.deepEqual((await rule()).weekdays,[]);assert(await set.isDisabled());
   await activate(reset);
   await page.waitForFunction(()=>document.querySelectorAll('[data-occurrences] time').length===4);
   assert.deepEqual(await dates(),defaults);assert(!(await host.evaluate(e=>e.hasAttribute('data-applied'))));
   assert.deepEqual(await host.evaluate(e=>e.events),[applied]);
   await page.emulateMedia({reducedMotion:'reduce'});
   await activate(set);
   assert.equal(await page.locator('[data-schedule-state]').evaluate(e=>getComputedStyle(e).animationName),'none');
   if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1536&&e.naturalHeight===1024;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.equal(requests.filter(u=>u===url).length,1);
   assert.deepEqual(errors,[]);
   if(!sourceOnly&&width===930&&process.env.WEEK_SCREENSHOT)await page.screenshot({path:process.env.WEEK_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Press Weekdays passed: exact inclusive dates/weekday order, no occurrence, validation/limit, keyboard/touch, local apply/cancel/reset, FormData, no booking and reduced motion at 930/390/320'+(sourceOnly?' (source only; artwork not verified).':'.'));
 }finally{await browser?.close();server.close();}
 if(pack){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-week-'));
  const config=JSON.parse(fs.readFileSync(join(root,'package.json'),'utf8'));
  const npm=(cwd,...args)=>{
   const result=spawnSync('npm',[...args,'--offline','--ignore-scripts','--cache',join(temp,'cache')],{cwd,encoding:'utf8'});
   assert.equal(result.status,0,result.stderr);
   return result.stdout.trim();
  };
  try{
   const archive=npm(root,'pack','--silent','--pack-destination',temp);
   fs.writeFileSync(join(temp,'package.json'),'{"private":true}');
   npm(temp,'install','--no-audit','--no-fund',join(temp,archive));
   for(const file of ['index.html','press-weekdays.js','press-weekdays.css','weekday-collage.webp','README.md','LICENSE','NOTICE.md'])assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
