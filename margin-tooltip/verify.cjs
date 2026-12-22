const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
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
   const reduced=width===320;
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:reduced?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/');
   const screen=page.getByRole('button',{name:/Screen tone/}),dot=page.getByRole('button',{name:/Dot gain/});
   const tip=page.locator('#screen-note'),dotTip=page.locator('#gain-note');
   assert.equal(await screen.getAttribute('aria-describedby'),'screen-note');
   assert.equal(await tip.getAttribute('role'),'tooltip');
   assert.equal(await tip.textContent(),'A pattern of small dots that prints as a shade of gray.');
   const start=performance.now();
   await page.keyboard.press('Tab');
   assert(await screen.evaluate(e=>e===document.activeElement));
   await page.waitForTimeout(100);
   assert(await tip.isHidden(),'focus opens with a delay');
   await tip.waitFor({state:'visible'});
   assert(performance.now()-start>=300,'delayed tooltip did not open early');
   await page.keyboard.press('Escape');
   assert(await tip.isHidden());
   assert(await screen.evaluate(e=>e===document.activeElement));
   await page.keyboard.press('Tab');
   await dotTip.waitFor({state:'visible'});
   await page.keyboard.press('Escape');
   assert(await dotTip.isHidden());
   await page.reload();
   await screen.hover();
   await page.mouse.move(1,1);
   await page.waitForTimeout(400);
   assert(await tip.isHidden(),'leave cancels pending tooltip');
   await screen.hover();
   await tip.waitFor({state:'visible'});
   await tip.hover();
   assert(await tip.isVisible(),'definition itself can be hovered');
   await page.mouse.move(1,1);
   assert(await tip.isHidden());
   await page.keyboard.press('Tab');
   await page.keyboard.press('Escape');
   await page.keyboard.press('Enter');
   await tip.waitFor({state:'visible'});
   await page.keyboard.press('Enter');
   assert(await tip.isHidden(),'native keyboard button activation toggles');
   const press=target=>width<500?target.tap():target.click();
   await press(screen);
   await tip.waitFor({state:'visible'});
   await press(screen);
   assert(await tip.isHidden());
   await press(dot);
   await dotTip.waitFor({state:'visible'});
   assert(await screen.getAttribute('aria-describedby')==='screen-note');
   const bounds=await dotTip.boundingBox();
   assert(bounds.x>=0&&bounds.x+bounds.width<=width);
   assert(bounds.y>=0&&bounds.y+bounds.height<=820);
   if(reduced)assert.equal(await dotTip.locator('span').evaluate(e=>getComputedStyle(e).animationName),'none');
   if(width===930&&process.env.TOOLTIP_SCREENSHOT)await page.screenshot({path:process.env.TOOLTIP_SCREENSHOT,fullPage:true});
   if(width<500)await page.touchscreen.tap(1,1);else await page.mouse.click(1,1);
   assert(await dotTip.isHidden(),'outside click closes');
   assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   await context.close();
  }
  console.log('Margin Tooltip passed: 350 ms delay/cancellation, focus, hover/bridge, activation, Escape, touch, position, artwork and reduced motion at 930/390/320.');
 }finally{await browser?.close();server.close();}
 if(process.argv.includes('--pack')){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-margin-'));
  const config=JSON.parse(fs.readFileSync(join(root,'package.json'),'utf8'));
  const npm=(cwd,...args)=>{
   const result=spawnSync('npm',[...args,'--offline','--ignore-scripts','--cache',join(temp,'cache')],{cwd,encoding:'utf8'});
   assert.equal(result.status,0,result.stderr);
   return result.stdout.trim();
  };
  try {
   const archive=npm(root,'pack','--silent','--pack-destination',temp);
   fs.writeFileSync(join(temp,'package.json'),'{"private":true}');
   npm(temp,'install','--no-audit','--no-fund',join(temp,archive));
   const files=['index.html','margin-tooltip.css','margin-tooltip.js','moth-proof.webp','README.md','LICENSE','NOTICE.md','verify.cjs'];
   for(const file of files)assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
