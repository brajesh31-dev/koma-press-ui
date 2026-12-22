const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const sourceOnly=process.argv.includes('--source-only'),pack=process.argv.includes('--pack');
const png=Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x01]);
const jpeg=Buffer.from([0xff,0xd8,0xff,0x03]);
const pdf=Buffer.from('%PDF-1.5\n% proof metadata');
const file=(name,mimeType,buffer)=>({name,mimeType,buffer});

(async()=>{
 if(sourceOnly&&pack)throw Error('Source-only checks cannot verify --pack.');
 if(!sourceOnly)assert.equal(fs.readFileSync(join(__dirname,'incoming-proofs.webp')).toString('ascii',8,12),'WEBP');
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
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
   await page.goto(url);
   await page.evaluate(()=>customElements.whenDefined('koma-press-file-intake'));
   const host=page.locator('koma-press-file-intake'),input=page.locator('input[type=file]'),status=page.getByRole('status');
   const names=()=>host.evaluate(e=>e.files.map(f=>f.name));
   const settle=()=>page.waitForFunction(()=>!document.querySelector('[data-status]').textContent.includes('Checking'));
   const expectedReasons=()=>host.locator('[data-rejected] li').evaluateAll(items=>Object.fromEntries(items.map(item=>[item.querySelector('strong').textContent,item.querySelector('span').textContent])));
   const drop=async(items)=>{
    const data=await page.evaluateHandle(items=>{
     const dt=new DataTransfer();
     for(const {name,type,bytes} of items)dt.items.add(new File([Uint8Array.from(bytes)],name,{type}));
     return dt;
    },items.map(f=>({name:f.name,type:f.mimeType,bytes:[...f.buffer]})));
    const zone=page.locator('[data-drop]');
    await zone.dispatchEvent('dragenter',{dataTransfer:data});
    assert(await zone.evaluate(e=>e.hasAttribute('data-over')));
    await zone.dispatchEvent('dragover',{dataTransfer:data});
    await zone.dispatchEvent('drop',{dataTransfer:data});
    assert(!(await zone.evaluate(e=>e.hasAttribute('data-over'))));
    await data.dispose();
    await settle();
   };
   await page.keyboard.press('Tab');assert(await input.evaluate(e=>e===document.activeElement));
   await input.setInputFiles([
    file('spread.png','image/png',png),file('stamp.jpg','image/jpeg',jpeg),
    file('oversize.pdf','application/pdf',Buffer.alloc(2*1024*1024+1)),
    file('empty.pdf','application/pdf',Buffer.alloc(0)),
    file('fake.pdf','application/pdf',Buffer.from('outside type')),
    file('unsupported.zip','application/zip',Buffer.from('zip')),
    file('probe.constructor','',Buffer.from('bad'))
   ]);
   await settle();assert.deepEqual(await names(),['spread.png','stamp.jpg']);
   assert.deepEqual(await expectedReasons(),{
    'oversize.pdf':'Exceeds 2 MiB.','empty.pdf':'This file is empty.','fake.pdf':'File header does not match its type.',
    'unsupported.zip':'Choose a PDF, PNG, or JPEG.','probe.constructor':'Choose a PDF, PNG, or JPEG.'
   });
   await drop([file('copy name.png','image/png',png),file('proof.pdf','application/pdf',pdf),file('over-count.jpg','image/jpeg',Buffer.from([0xff,0xd8,0xff,0x77]))]);
   assert.deepEqual(await names(),['spread.png','stamp.jpg','proof.pdf']);
   assert.equal((await expectedReasons())['copy name.png'],'These exact bytes are already in the draft.');
   assert.equal((await expectedReasons())['over-count.jpg'],'The draft already has three files.');
   const serialized=await host.locator('form').evaluate(async f=>Promise.all(new FormData(f).getAll('proof').map(async f=>({name:f.name,type:f.type,bytes:[...new Uint8Array(await f.arrayBuffer())]}))));
   assert.deepEqual(serialized,[
    {name:'spread.png',type:'image/png',bytes:[...png]},{name:'stamp.jpg',type:'image/jpeg',bytes:[...jpeg]},{name:'proof.pdf',type:'application/pdf',bytes:[...pdf]}
   ]);
   assert.match(await status.textContent(),/^3 of 3 proofs kept locally/);
   const press=async button=>width<500?button.tap():button.press('Enter');
   await press(page.getByRole('button',{name:'Remove stamp.jpg'}));
   assert.deepEqual(await names(),['spread.png','proof.pdf']);
   assert(await page.getByRole('button',{name:'Remove proof.pdf'}).evaluate(e=>e===document.activeElement));
   await drop([file('new-stamp.jpg','image/jpeg',jpeg)]);
   assert.deepEqual(await names(),['spread.png','proof.pdf','new-stamp.jpg']);
   const reset=page.getByRole('button',{name:'Clear draft'});
   await press(reset);await page.waitForFunction(()=>document.querySelector('[data-status]').textContent.startsWith('Draft cleared.'));
   assert.deepEqual(await names(),[]);assert.deepEqual(await expectedReasons(),{});
   assert.equal(await host.locator('form').evaluate(f=>new FormData(f).getAll('proof').length),0);
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await host.locator('[data-drop]').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
   if(!sourceOnly)assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1024&&e.naturalHeight===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert(requests.every(u=>[url,url+'press-file-intake.js',url+'press-file-intake.css',url+'incoming-proofs.webp',url+'favicon.ico'].includes(u)));
   assert.deepEqual(errors,[]);
   if(!sourceOnly&&width===930&&process.env.INTAKE_SCREENSHOT)await page.screenshot({path:process.env.INTAKE_SCREENSHOT,fullPage:true});
   await context.close();
  }
  console.log('Press File Intake passed: native multi-picker/drop, per-file type/signature/size, exact duplicates, total cap, accepted bytes/FormData, focus/removal/reset, no requests and reduced motion 930/390/320'+(sourceOnly?' (source only; artwork not verified).':'.'));
 }finally{await browser?.close();server.close();}
 if(pack){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-intake-'));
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
   for(const file of ['index.html','press-file-intake.js','press-file-intake.css','incoming-proofs.webp','README.md','LICENSE','NOTICE.md'])assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
