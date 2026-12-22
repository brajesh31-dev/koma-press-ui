const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const files=['index.html','frame-carousel.js','frame-carousel.css','causeway.webp','window.webp','horizon.webp','README.md','LICENSE','NOTICE.md','package.json'];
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
     const ctx=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:true,reducedMotion});
     const page=await ctx.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     const root=page.locator('[data-frame-carousel]'),viewport=page.locator('[data-viewport]'),prev=page.locator('[data-prev]'),next=page.locator('[data-next]'),buttons=page.locator('[data-page]');
     await root.evaluate(el=>{el.changes=[];el.addEventListener('koma-frame-change',ev=>el.changes.push(ev.detail));});
     const status=page.locator('[data-status]');
     const state=async index=>{
       assert.equal(await buttons.nth(index).getAttribute('aria-current'),'true');
       assert.equal(await page.locator('[data-page][aria-current=true]').count(),1);
       assert.match(await status.textContent(),new RegExp('^'+(index+1)+' / 3'));
       assert.equal(await page.locator('figure:not([inert])').count(),1);
       assert.equal(await page.locator('figure').nth(index).getAttribute('aria-hidden'),'false');
       await page.waitForFunction(i=>{
         const v=document.querySelector('[data-viewport]');
         return Math.abs(v.scrollLeft-v.clientWidth*i)<2;
       },index);
     };
     await state(0);assert.equal(await prev.getAttribute('aria-disabled'),'true');
     if(width<500)await next.tap();else await next.click();
     await state(1);
     await next.press('End');await state(2);assert.equal(await next.getAttribute('aria-disabled'),'true');
     await next.evaluate(el=>el.click());await state(2);
     await next.press('Home');await state(0);
     await buttons.nth(2).click();await buttons.nth(1).click();await state(1);
     const cdp=await ctx.newCDPSession(page);
     const {x,y,width:w,height:h}=await viewport.boundingBox();
     const xx=Math.round(x+w/2),yy=Math.round(y+h/2);
     for(const [travel,target] of [[-95,2],[95,1],[-18,1]]){
       await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:xx,y:yy}]});
       for(let i=1;i<=4;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:xx+travel*i/4,y:yy}]});
       await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await state(target);
     }
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:xx,y:yy}]});
     await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:xx-48,y:yy}]});
     await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await state(1);
     await viewport.press('ArrowLeft');await state(0);
     assert.deepEqual(await root.evaluate(el=>el.changes.map(x=>x.index)),[1,2,0,2,1,2,1,0]);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.deepEqual(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(img=>img.decode()));return imgs.map(img=>img.naturalWidth);}),[1080,1080,1080]);
     assert.deepEqual(errors,[]);
     if(width===930&&reducedMotion==='no-preference'&&process.env.FRAME_SCREENSHOT)await page.screenshot({path:process.env.FRAME_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Frame Carousel passed real touch drag/reversal/cancel, bounded navigation, keyboard, rapid pagination, status/events, art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-frame-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of files)assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-frame-carousel',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Frame Carousel clean offline package install: all 10 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
