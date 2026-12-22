const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const behaviorOnly=process.argv.includes('--behavior-only');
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
     await page.evaluate(()=>customElements.whenDefined('koma-chapter-snap'));
     const root=page.locator('koma-chapter-snap'),strip=root.locator('[data-strip]'),cards=root.locator('[data-chapter]'),prev=root.getByRole('button',{name:'Previous chapter'}),next=root.getByRole('button',{name:'Next chapter'}),status=root.locator('[data-status]');
     const details=[['fold','Before sunrise'],['bell','The brass bell'],['ink','A missed impression'],['crate','Under the crates'],['noon','The last copy']];
     const state=async index=>{
       await page.waitForFunction(i=>document.querySelector('koma-chapter-snap').index===i,index);
       await page.waitForFunction(i=>{
         const strip=document.querySelector('[data-strip]'),card=strip.querySelectorAll('[data-chapter]')[i];
         return Math.abs(card.getBoundingClientRect().left-strip.getBoundingClientRect().left-strip.clientLeft)<2;
       },index);
       assert.equal(await cards.nth(index).getAttribute('aria-current'),'location');
       assert.equal(await root.locator('[aria-current=location]').count(),1);
       assert.equal(await status.textContent(),`${index+1} / 5 · ${details[index][1]}`);
     };
     await root.evaluate(el=>{el.events=[];el.addEventListener('koma-chapter-position',e=>el.events.push(e.detail));});
     await state(0);assert.equal(await prev.getAttribute('aria-disabled'),'true');
     assert.equal(await strip.evaluate(el=>Array.from(el.querySelectorAll('article')).filter(card=>card.getBoundingClientRect().left<el.getBoundingClientRect().right&&card.getBoundingClientRect().right>el.getBoundingClientRect().left).length>=2),true);
     assert.equal(await cards.nth(1).getAttribute('aria-hidden'),null);
     if(width<500)await next.tap();else await next.press('Enter');
     await state(1);assert.equal(await next.evaluate(el=>document.activeElement===el),true);
     await strip.press('ArrowRight');await state(2);assert.equal(await strip.evaluate(el=>document.activeElement===el),true);
     await strip.press('End');await state(4);assert.equal(await next.getAttribute('aria-disabled'),'true');
     await next.evaluate(el=>el.click());await state(4);
     await strip.press('Home');await state(0);
     if(width===930){
       await strip.hover();await page.mouse.wheel(470,0);
     }else{
       const cdp=await ctx.newCDPSession(page),b=await strip.boundingBox(),x=Math.round(b.x+b.width*.82),y=Math.round(b.y+b.height*.53);
       await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
       for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-i*32,y}]});
       await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     }
     await page.waitForFunction(()=>document.querySelector('koma-chapter-snap').index>0);
     const settled=await root.evaluate(el=>el.index);
     await state(settled);
     await page.setViewportSize({width:width-38,height:850});
     await state(settled);
     assert.equal(await root.evaluate(el=>el.index),settled);
     const events=await root.evaluate(el=>el.events);
     assert.deepEqual(events.slice(0,4),[
       {index:1,id:'bell',title:'The brass bell'},
       {index:2,id:'ink',title:'A missed impression'},
       {index:4,id:'noon',title:'The last copy'},
       {index:0,id:'fold',title:'Before sunrise'}
     ]);
     assert.equal(events.at(-1).index,settled);
     assert.equal(await cards.count(),5);
     if(reducedMotion==='reduce')assert.equal(await cards.first().evaluate(el=>getComputedStyle(el,'::after').transitionDuration),'0s');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.SNAP_SCREENSHOT)await page.screenshot({path:process.env.SNAP_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Chapter Snap passed multi-visible native scroll, real touch/wheel, settled current chapter events, bounds, keyboard/focus, resize and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-chapter-snap-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','chapter-snap.js','chapter-snap.css','market-serial.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-chapter-snap',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Chapter Snap clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
