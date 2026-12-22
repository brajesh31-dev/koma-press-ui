const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),http=require('node:http');
const {spawnSync}=require('node:child_process');
const {basename,extname,join}=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');

(async()=>{
 const {countDraft}=await import('./manga-character-counter.js');
 for(const intl of [true,false]){
  assert.deepEqual(countDraft('One panel. Two lines!',intl),{characters:21,words:4,sentences:2});
  assert.deepEqual(countDraft('!? ',intl),{characters:3,words:0,sentences:0});
  assert.deepEqual(countDraft('',intl),{characters:0,words:0,sentences:0});
 }
 const unicode='e\u0301 👩‍🎨。';
 assert.deepEqual(countDraft(unicode),{characters:4,words:1,sentences:1});
 assert.deepEqual(countDraft(unicode,false),{characters:7,words:1,sentences:1});
 assert.equal(countDraft('第一幕。次の幕！').sentences,2);
 assert.equal(countDraft("Don't stop",false).words,2);
 const server=http.createServer((req,res)=>{
  const file=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(file)];
  if(!mime){res.writeHead(404).end();return;}
  fs.readFile(join(__dirname,file),(error,body)=>{
   if(error)res.writeHead(404).end();else res.writeHead(200,{'Content-Type':mime}).end(body);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,reducedMotion:width===320?'reduce':'no-preference'});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url);
   const textarea=page.getByLabel('Manuscript draft'),output=page.locator('output');
   const check=async expected=>{await page.waitForFunction(expected=>document.querySelector('output').value===expected,expected);assert.equal(await output.textContent(),expected);};
   await check('0 characters · 0 words · 0 sentences');
   await page.keyboard.press('Tab');assert(await textarea.evaluate(e=>e===document.activeElement));
   await page.keyboard.type('A.');
   await check('2 characters · 1 word · 1 sentence');
   await textarea.fill(unicode);
   await check('4 characters · 1 word · 1 sentence');
   assert.equal(await page.locator('form').evaluate(form=>new FormData(form).get('draft')),unicode);
   await textarea.fill('One panel. Two lines!');
   await check('21 characters · 4 words · 2 sentences');
   if(width===930&&process.env.COUNTER_SCREENSHOT)await page.screenshot({path:process.env.COUNTER_SCREENSHOT,fullPage:true});
   const clear=page.getByRole('button',{name:'Clear draft'});
   if(width<500)await clear.tap();else{await clear.focus();await clear.press('Enter');}
   assert.equal(await textarea.inputValue(),'');
   await check('0 characters · 0 words · 0 sentences');
   assert(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth===1024&&e.naturalHeight===1536;}));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.emulateMedia({reducedMotion:'reduce'});
   assert.equal(await output.evaluate(e=>getComputedStyle(e).animationName),'none');
   await page.addInitScript(()=>{Intl.Segmenter=undefined;});
   await page.reload();
   await textarea.fill(unicode);
   await check('7 characters · 1 word · 1 sentence');
   assert.deepEqual(errors,[]);
   await context.close();
  }
  console.log('Manga Character Counter passed: real Unicode segmentation and feature-disabled fallback, textarea/FormData, reset, keyboard/touch, no overflow, artwork and reduced motion at 930/390/320.');
 }finally{await browser?.close();server.close();}
 if(process.argv.includes('--pack')){
  const root=__dirname,temp=fs.mkdtempSync(join(os.tmpdir(),'koma-counter-'));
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
   for(const file of config.files)assert.deepEqual(fs.readFileSync(join(root,file)),fs.readFileSync(join(temp,'node_modules',config.name,file)));
   console.log(config.name+' clean offline npm pack/install passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
})().catch(e=>{console.error(e);process.exitCode=1;});
