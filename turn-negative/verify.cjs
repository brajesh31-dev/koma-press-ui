const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceOnly=process.argv.includes('--source-only'),pack=process.argv.includes('--pack');
const colors={A:[255,0,0,255],B:[0,255,0,255],C:[0,0,255,255],D:[255,255,0,255],E:[255,0,255,255],F:[0,255,255,255]};
const vector=letters=>letters.split('').flatMap(c=>colors[c]);

(async()=>{
 if(sourceOnly&&pack)throw Error('Source-only checks cannot verify --pack.');
 if(!sourceOnly)assert.equal(fs.readFileSync(join(__dirname,'negative-desk.webp')).toString('ascii',8,12),'WEBP');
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
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,acceptDownloads:true,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
   await page.goto(url);
   await page.evaluate(()=>customElements.whenDefined('koma-turn-negative'));
   const host=page.locator('koma-turn-negative'),input=page.locator('input[type=file]');
   const button=name=>page.getByRole('button',{name,exact:true});
   const press=async control=>width<500? control.tap() : control.press('Enter');
   const exact=async(w,h,labels)=>{
    assert.deepEqual(await host.evaluate(e=>e.dimensions),{width:w,height:h});
    const pixels=await host.locator('canvas').evaluate(c=>[...c.getContext('2d').getImageData(0,0,c.width,c.height).data]);
    assert.deepEqual(pixels,vector(labels));
   };
   assert(await button('Rotate right').isDisabled());
   assert.equal(await host.evaluate(e=>e.dimensions),null);
   await page.keyboard.press('Tab');assert(await input.evaluate(e=>e===document.activeElement));
   // Test pixels are supplied through the actual native file input, never rendered as page artwork.
   const fixture=Buffer.from(await page.evaluate(async colors=>{
     const c=document.createElement('canvas');c.width=3;c.height=2;
     c.getContext('2d').putImageData(new ImageData(Uint8ClampedArray.from(colors),3,2),0,0);
     return c.toDataURL('image/png').split(',')[1];
   },vector('ABCDEF')),'base64');
   await input.setInputFiles({name:'browser-fixture.png',mimeType:'image/png',buffer:fixture});
   await page.waitForFunction(()=>document.querySelector('koma-turn-negative').dimensions?.width===3);
   await exact(3,2,'ABCDEF');
   await press(button('Rotate right'));await exact(2,3,'DAEBFC');
   await press(button('Flip horizontally'));await exact(2,3,'ADBECF');
   await press(button('Rotate left'));await exact(3,2,'DEFABC');
   await press(button('Undo'));await exact(2,3,'ADBECF');
   await press(button('Undo'));await exact(2,3,'DAEBFC');
   await press(button('Flip vertically'));await exact(2,3,'FCEBDA');
   const downloadPromise=page.waitForEvent('download');
   await press(button('Download PNG'));
   const download=await downloadPromise;
   assert.equal(download.suggestedFilename(),'turn-negative.png');
   const downloaded=fs.readFileSync(await download.path()).toString('base64');
   const result=await page.evaluate(async encoded=>{
    const binary=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    const source=await createImageBitmap(new Blob([binary],{type:'image/png'}));
    const canvas=document.createElement('canvas');canvas.width=source.width;canvas.height=source.height;
    canvas.getContext('2d').drawImage(source,0,0);
    return {width:canvas.width,height:canvas.height,rgba:[...canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data]};
   },downloaded);
   assert.deepEqual(result,{width:2,height:3,rgba:vector('FCEBDA')});
   await input.setInputFiles({name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('not a PNG')});
   await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.includes('could not be decoded'));
   await exact(2,3,'FCEBDA');
   await press(button('Cancel changes'));await exact(3,2,'ABCDEF');
   assert(await input.evaluate(e=>e===document.activeElement));
   assert(await button('Undo').isDisabled());
   await page.emulateMedia({reducedMotion:'reduce'});
   await press(button('Rotate left'));
   assert.equal(await host.locator('canvas').evaluate(c=>getComputedStyle(c).animationName),'none');
   if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1024&&e.naturalHeight===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert(requests.every(u=>u.startsWith('blob:')||u.startsWith(url)));
   assert.equal(requests.filter(u=>u===url).length,1);
   assert.deepEqual(errors,[]);
   if(!sourceOnly&&width===930&&process.env.NEGATIVE_SCREENSHOT)await page.screenshot({path:process.env.NEGATIVE_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Turn Negative passed: actual transformed pixels and exact exported PNG dimensions, both flips/rotations, Undo/Cancel, invalid image, keyboard/touch, no network and reduced motion at 930/390/320'+(sourceOnly?' (source only; original artwork not verified).':'.'));
 }finally{await browser?.close();server.close();}
 if(pack){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-negative-'));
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
   for(const file of ['index.html','turn-negative.js','turn-negative.css','negative-desk.webp','README.md','LICENSE','NOTICE.md'])assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
