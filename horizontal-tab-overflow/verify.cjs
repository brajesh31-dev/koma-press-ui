const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');

(async()=>{
 if(process.env.TABS_TEST_ART&&process.argv.includes('--pack'))throw Error('A visual fixture may not be used for release verification.');
 if(!process.env.TABS_TEST_ART)assert(fs.existsSync(join(__dirname,'coastal-press.webp')),'Original coastal-press.webp is required.');
 const server=http.createServer((req,res)=>{
  const file=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(file)];
  if(!mime){res.writeHead(404).end();return;}
  const path=file==='coastal-press.webp'&&process.env.TABS_TEST_ART?process.env.TABS_TEST_ART:join(__dirname,file);
  fs.readFile(path,(error,body)=>{
   if(error)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(body);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:790},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.addInitScript(()=>{
    const original=Element.prototype.scrollBy;
    window.scrollBehaviors=[];
    Element.prototype.scrollBy=function(options,...rest){
     if(this.id==='stations')window.scrollBehaviors.push(options?.behavior);
     return original.call(this,options,...rest);
    };
   });
   await page.goto(url);
   const strip=page.getByRole('tablist'),tabs=page.getByRole('tab');
   const left=page.getByRole('button',{name:'Scroll tabs left'}),right=page.getByRole('button',{name:'Scroll tabs right'});
   const press=locator=>width<500?locator.tap():locator.click();
   const check=async i=>{
    assert.equal(await tabs.nth(i).getAttribute('aria-selected'),'true');
    assert.equal(await tabs.nth(i).getAttribute('tabindex'),'0');
    assert.equal(await page.locator('[role=tab][aria-selected=true]').count(),1);
    const panel=page.getByRole('tabpanel');
    assert.equal(await panel.count(),1);
    assert.equal(await panel.getAttribute('aria-labelledby'),'tab-'+i);
    assert.equal(await panel.getAttribute('id'),'station-'+i);
   };
   await check(0);
   assert(await strip.evaluate(e=>e.scrollWidth>e.clientWidth));
   assert.equal(await left.getAttribute('aria-disabled'),'true');
   await press(right);
   await page.waitForFunction(()=>document.getElementById('stations').scrollLeft>1);
   assert.equal(await page.evaluate(()=>window.scrollBehaviors.at(-1)),width===320?'instant':'smooth');
   await check(0);
   await press(left);
   await page.waitForFunction(()=>document.getElementById('stations').scrollLeft<1&&document.querySelector('[data-left]').getAttribute('aria-disabled')==='true');
   assert.equal(await left.getAttribute('aria-disabled'),'true');
   await tabs.nth(0).focus();
   await page.keyboard.press('ArrowRight');await check(1);
   assert(await tabs.nth(1).evaluate(e=>e===document.activeElement));
   await page.keyboard.press('End');await check(7);
   assert(await tabs.nth(7).evaluate(e=>e===document.activeElement));
   assert.equal(await right.getAttribute('aria-disabled'),'true');
   const r=await strip.boundingBox(),t=await tabs.nth(7).boundingBox();
   assert(t.x>=r.x-1&&t.x+t.width<=r.x+r.width+1);
   await page.keyboard.press('ArrowRight');await check(0);
   await page.keyboard.press('ArrowLeft');await check(7);
   await page.keyboard.press('Home');await check(0);
   if(width<500){
    const cdp=await context.newCDPSession(page);
    const x=r.x+r.width-18,y=r.y+r.height/2;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let i=1;i<=8;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-i*(r.width-40)/8,y}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await page.waitForFunction(()=>document.getElementById('stations').scrollLeft>15);
    await check(0);
   }
   await tabs.nth(5).scrollIntoViewIfNeeded();
   await press(tabs.nth(5));await check(5);
   await tabs.nth(5).focus();
   await page.keyboard.press('Tab');
   assert(await right.evaluate(e=>e===document.activeElement));
   await page.keyboard.press('Tab');
   assert(await page.getByRole('tabpanel').evaluate(e=>e===document.activeElement));
   assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   if(width===930&&process.env.TABS_SCREENSHOT)await page.screenshot({path:process.env.TABS_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Horizontal Tab Overflow passed: intent-independent overflow buttons, native swipe, roving focus, activation/ARIA, wrap and reveal, reduced-motion and 930/390/320 layout.');
 }finally{await browser?.close();server.close();}
 if(process.argv.includes('--pack')){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-tabs-'));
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
   const files=['index.html','horizontal-tab-overflow.js','horizontal-tab-overflow.css','coastal-press.webp','README.md','LICENSE','NOTICE.md','verify.cjs'];
   for(const file of files)assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
