const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
 const server=http.createServer(async(req,res)=>{
   const name=new URL(req.url,'http://127.0.0.1').pathname.slice(1)||'index.html';
   if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(404).end();return;}
   try{const data=await fs.readFile(path.join(__dirname,name));res.writeHead(200,{'Content-Type':types[path.extname(name)]});res.end(data);}catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
   browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
   for(const width of [930,390,320])for(const reducedMotion of ['no-preference','reduce']){
     const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500,reducedMotion});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     const pane=page.locator('[data-reading-pane]'),jump=page.locator('[data-back]');
     const position=async top=>{await pane.evaluate((el,v)=>el.scrollTop=v,top);await page.waitForFunction(v=>document.querySelector('[data-reading-pane]').scrollTop===v,top);};
     assert(!(await jump.isVisible()));
     await position(160);await jump.waitFor({state:'hidden'});
     await position(161);await jump.waitFor({state:'visible'});
     await jump.focus();await position(100);assert(await jump.isVisible());
     await pane.focus();await jump.waitFor({state:'hidden'});
     await position(0);
     if(width===930){
       await pane.hover();await page.mouse.wheel(0,430);
     }else{
       const cdp=await ctx.newCDPSession(page);
       const b=await pane.boundingBox(),x=Math.round(b.x+b.width/2),y=Math.round(b.y+b.height*.65);
       await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
       for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*42}]});
       await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     }
     await jump.waitFor({state:'visible'});
     await pane.evaluate(el=>new Promise(resolve=>{
       let before=el.scrollTop, settled=0;
       function sample(){
         const next=el.scrollTop;
         if(next===before)settled++;else settled=0;
         before=next;
         if(settled>=8)resolve();else requestAnimationFrame(sample);
       }
       requestAnimationFrame(sample);
     }));
     await jump.focus();
     if(width===930&&reducedMotion==='no-preference'&&process.env.ROOFTOPS_SCREENSHOT)await page.screenshot({path:process.env.ROOFTOPS_SCREENSHOT,fullPage:true});
     const before=await page.evaluate(()=>scrollY);
     if(width<500)await jump.tap();else await jump.press('Enter');
     assert.equal(await pane.evaluate(el=>document.activeElement===el),true);
     if(reducedMotion==='reduce')assert.equal(await pane.evaluate(el=>el.scrollTop),0);
     await page.waitForFunction(()=>document.querySelector('[data-reading-pane]').scrollTop===0);
     await jump.waitFor({state:'hidden'});
     assert.equal(await page.evaluate(()=>scrollY),before);
     await position(450);await jump.waitFor({state:'visible'});
     await jump.press('Space');
     await page.waitForFunction(()=>document.querySelector('[data-reading-pane]').scrollTop===0);
     await jump.waitFor({state:'hidden'});
     assert.equal(await pane.evaluate(el=>document.activeElement===el),true);
     assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1280);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.deepEqual(errors,[]);
     console.log(width,reducedMotion,'passed');
     await ctx.close();
   }
   console.log('Manga Back-to-Top passed 160/161px threshold, focused control preservation, real wheel/touch scroll, keyboard/touch activation, focus/window isolation, art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-rooftop-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','manga-back-to-top.js','manga-back-to-top.css','rooftops.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-manga-back-to-top',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Manga Back-to-Top clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
