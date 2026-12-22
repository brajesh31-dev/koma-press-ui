const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+r8jcAAAAASUVORK5CYII=','base64');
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
   for(const width of [930,390,320]){
     const ctxt=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500});
     const page=await ctxt.newPage(),errors=[];
     page.on('pageerror',error=>errors.push(error.message));
     await page.goto('http://127.0.0.1:'+server.address().port);
     await page.evaluate(()=>customElements.whenDefined('koma-drop-proof'));
     const cmp=page.locator('koma-drop-proof'),pick=page.getByRole('button',{name:'Choose images'}),rack=page.locator('[data-previews]'),tray=page.locator('[data-drop-target]');
     await cmp.evaluate(el=>{el.events=[];el.addEventListener('koma-proofs-change',e=>el.events.push(e.detail.files.map(f=>f.name)));});
     const waitRack=async n=>page.waitForFunction(expected=>document.querySelector('[data-count]').textContent===expected+' / 4',n);
     const choose=async f=>{
       const chooser=page.waitForEvent('filechooser');
       if(width<500)await pick.tap();else await pick.press('Enter');
       await (await chooser).setFiles(f);
     };
     const dt=async specs=>page.evaluateHandle(({specs,png})=>{
       const t=new DataTransfer();
       for(const [name,type,kind] of specs)t.items.add(new File([kind==='image'?Uint8Array.from(png):new Uint8Array(kind==='oversize'?5*1024*1024+1:19)],name,{type,lastModified:44}));
       return t;
     },{specs,png:[...png]});
     const drop=async specs=>tray.dispatchEvent('drop',{dataTransfer:await dt(specs)});
     await choose({name:'Proof A.png',mimeType:'image/png',buffer:png});
     await waitRack(1);
     assert.equal(await rack.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1);
     const blob=await rack.locator('img').getAttribute('src');
     const drag=await dt([['B.png','image/png','image']]);
     await tray.dispatchEvent('dragenter',{dataTransfer:drag});
     assert.equal(await cmp.getAttribute('data-dragging'),'');
     await tray.dispatchEvent('dragleave',{dataTransfer:drag});
     assert.equal(await cmp.getAttribute('data-dragging'),null);
     await tray.dispatchEvent('drop',{dataTransfer:drag});
     await waitRack(2);
     await drop([['B.png','image/png','image'],['notes.txt','text/plain','bad'],['oversize.png','image/png','oversize'],['renamed.png','image/png','wrong']]);
     await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.includes('renamed.png: image could not be read'));
     const diagnostic=await page.getByRole('status').textContent();
     assert.match(diagnostic,/B.png: already on the rack/);
     assert.match(diagnostic,/notes.txt: use PNG, JPEG or WebP/);
     assert.match(diagnostic,/oversize.png: image must be 1 byte to 5 MiB/);
     await page.getByRole('button',{name:'Remove Proof A.png'}).press('Space');
     await waitRack(1);
     assert.equal(await page.getByRole('button',{name:'Remove B.png'}).evaluate(el=>document.activeElement===el),true);
     assert.equal(await page.evaluate(url=>fetch(url).then(()=>false,()=>true),blob),true);
     await choose({name:'Proof A.png',mimeType:'image/png',buffer:png});await waitRack(2);
     await drop([['C.png','image/png','image'],['D.png','image/png','image'],['E.png','image/png','image']]);await waitRack(4);
     assert.match(await page.getByRole('status').textContent(),/rack is full/);
     assert.deepEqual(await cmp.evaluate(el=>el.events),[['Proof A.png'],['Proof A.png','B.png'],['B.png'],['B.png','Proof A.png'],['B.png','Proof A.png','C.png','D.png']]);
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     assert.equal(await page.locator('.proof-cabinet').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     await page.emulateMedia({reducedMotion:'reduce'});
     assert.equal(await page.locator('.intake-sheet').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
     assert.deepEqual(errors,[]);
     if(width===930&&process.env.DROP_SCREENSHOT)await page.screenshot({path:process.env.DROP_SCREENSHOT,fullPage:true});
     await ctxt.close();
   }
   console.log('Drop Proof passed chooser, drop/leave reversal, MIME/size/corrupt/duplicate/full rejection, preview/revocation, remove/re-add/focus, exact events, responsive art and reduced motion at 930/390/320.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
