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
     await page.evaluate(()=>customElements.whenDefined('koma-press-compression'));
     const root=page.locator('koma-press-compression'), field=page.getByLabel('Source image'), quality=page.getByRole('slider',{name:/Quality/}), format=page.getByLabel('Output format'), link=page.getByRole('link',{name:'Download image'}), status=root.locator('[data-status]');
     const raster=await page.evaluate(()=>{
       const canvas=document.createElement('canvas');canvas.width=180;canvas.height=119;
       const ctx=canvas.getContext('2d'), pixels=ctx.createImageData(canvas.width,canvas.height);
       let seed=488323;
       for(let i=0;i<pixels.data.length;i+=4){
         seed=(Math.imul(seed,1664525)+1013904223)>>>0;
         pixels.data[i]=seed&255;pixels.data[i+1]=(seed>>>8)&255;pixels.data[i+2]=(seed>>>16)&255;
         pixels.data[i+3]=i%20===0?90:255;
       }
       ctx.putImageData(pixels,0,0);return canvas.toDataURL('image/png').split(',')[1];
     });
     const png=Buffer.from(raster,'base64');
     await root.evaluate(el=>{el.events=[];el.addEventListener('koma-compression-result',event=>el.events.push(event.detail));});
     const blob=()=>link.evaluate(async el=>{
       const response=await fetch(el.href),b=await response.blob();
       return {type:b.type,bytes:b.size,header:[...new Uint8Array(await b.slice(0,12).arrayBuffer())],base64:await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(b);})};
     });
     const file=()=>field.setInputFiles({name:'Manga proof.png',mimeType:'image/png',buffer:png});
     assert(!(await link.isVisible()));
     await file();await link.waitFor({state:'visible'});
     const webp=await blob();
     assert.equal(webp.type,'image/webp');
     assert.equal(Buffer.from(webp.header).subarray(8,12).toString(),'WEBP');
     assert.deepEqual(await root.evaluate(el=>el.events.at(-1)),{type:'image/webp',quality:76,sourceBytes:png.length,outputBytes:webp.bytes,width:180,height:119});
     assert.equal(await root.locator('[data-before]').textContent(),new Intl.NumberFormat('en-US').format(png.length)+' B');
     assert.equal(await root.locator('[data-after]').textContent(),new Intl.NumberFormat('en-US').format(webp.bytes)+' B');
     const firstUrl=await link.getAttribute('href');
     await format.selectOption('image/jpeg');await link.waitFor({state:'visible'});
     const jpeg=await blob();
     assert.equal(jpeg.type,'image/jpeg');assert.deepEqual(jpeg.header.slice(0,3),[255,216,255]);
     assert.equal(await page.evaluate(url=>fetch(url).then(()=>false,()=>true),firstUrl),true);
     await quality.press('Home');await link.waitFor({state:'visible'});const low=await blob();
     await quality.press('End');await link.waitFor({state:'visible'});const high=await blob();
     assert(high.bytes>low.bytes);
     assert.equal(await link.getAttribute('download'),'Manga_proof-q100.jpg');
     if(reducedMotion==='reduce')assert.equal(await root.locator('[data-encoded]').evaluate(el=>getComputedStyle(el).animationName),'none');
     const saved=page.waitForEvent('download');
     if(width<500)await link.tap();else await link.press('Enter');
     const download=await saved;
     assert.equal(download.suggestedFilename(),'Manga_proof-q100.jpg');
     assert.deepEqual(await fs.readFile(await download.path()),Buffer.from(high.base64,'base64'));
     await page.evaluate(()=>{
       window.originalEncode=HTMLCanvasElement.prototype.toBlob;window.held=[];
       HTMLCanvasElement.prototype.toBlob=function(callback,type,q){
         const delayed=q<.55;
         return window.originalEncode.call(this,blob=>{
           if(delayed)window.held.push(()=>callback(blob));else callback(blob);
         },type,q);
       };
     });
     await quality.press('Home');await page.waitForFunction(()=>window.held.length===1);
     assert(!(await link.isVisible()));
     await quality.press('End');await link.waitFor({state:'visible'});
     const latest=await link.getAttribute('href'), events=await root.evaluate(el=>el.events.length);
     await page.evaluate(()=>window.held.shift()());
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
     assert.equal(await link.getAttribute('href'),latest);
     assert.equal(await root.evaluate(el=>el.events.length),events);
     await page.evaluate(()=>{
       HTMLCanvasElement.prototype.toBlob=function(callback){return window.originalEncode.call(this,callback,'image/png');};
     });
     await format.selectOption('image/webp');
     await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.includes('could not encode WebP'));
     assert(!(await link.isVisible()));
     await page.evaluate(()=>{HTMLCanvasElement.prototype.toBlob=window.originalEncode;});
     await field.setInputFiles({name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('no image')});
     assert.match(await status.textContent(),/Choose a PNG/);
     assert(!(await link.isVisible()));
     await field.setInputFiles({name:'corrupt.png',mimeType:'image/png',buffer:Buffer.from('no image')});
     await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.includes('could not be decoded'));
     assert(!(await link.isVisible()));
     await file();await link.waitFor({state:'visible'});
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('.compress-art img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.PRESS_COMPRESSION_SCREENSHOT)await page.screenshot({path:process.env.PRESS_COMPRESSION_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Press Compression passed actual JPEG/WebP encoding and quality, measured bytes, matching downloaded bytes, cancellation race, fallback detection, file validation, keyboard/touch and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-compress-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','press-compression.js','press-compression.css','plate-compression.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-press-compression',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Press Compression clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
