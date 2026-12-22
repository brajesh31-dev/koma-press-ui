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
     await page.evaluate(()=>customElements.whenDefined('koma-editable-chip-list'));
     const root=page.locator('koma-editable-chip-list'), editor=page.getByRole('textbox',{name:'Label name'}), undo=page.getByRole('button',{name:'Undo',exact:true});
     const rows=()=>root.locator('[data-chip-id]');
     const state=async expected=>{
       assert.deepEqual(await root.evaluate(el=>el.labels),expected);
       assert.deepEqual(await page.locator('form').evaluate(form=>new FormData(form).getAll('labels')),expected);
     };
     await root.evaluate(el=>{
       el.events=[];el.original=el.querySelector('[data-chip-id="ink"]');
       el.addEventListener('koma-chips-change',event=>el.events.push(event.detail));
     });
     const edit=label=>page.getByRole('button',{name:'Edit '+label,exact:true});
     const remove=label=>page.getByRole('button',{name:'Remove '+label,exact:true});
     const initial=['Cover proof','Spot ink','Registration'];
     await state(initial);
     assert(await undo.isDisabled());
     if(width<500)await edit('Cover proof').tap();else await edit('Cover proof').press('Enter');
     assert.equal(await editor.evaluate(el=>[el===document.activeElement,el.selectionStart,el.selectionEnd].join(',')),'true,0,11');
     if(reducedMotion==='reduce')assert.equal(await root.locator('.chip-editor').evaluate(el=>getComputedStyle(el).animationName),'none');
     await editor.fill('would be discarded');await editor.press('Escape');
     await state(initial);assert.equal(await edit('Cover proof').evaluate(el=>document.activeElement===el),true);
     await edit('Cover proof').click();
     for(const [value,message] of [[' ','Enter a label name.'],['spot INK','This label already exists.'],['𐐀'.repeat(41),'Use 40 characters or fewer.']]){
       await editor.fill(value);await editor.press('Enter');
       assert.equal(await root.locator('[data-edit-error]').textContent(),message);
       assert.equal(await editor.getAttribute('aria-invalid'),'true');
       await state(initial);
     }
     await editor.fill('  A < B & C  ');
     await page.getByRole('button',{name:'Save',exact:true}).click();
     await state(['A < B & C','Spot ink','Registration']);
     assert.equal(await edit('A < B & C').evaluate(el=>document.activeElement===el),true);
     await edit('Registration').click();await editor.fill('draft');await page.getByRole('button',{name:'Cancel',exact:true}).click();
     await state(['A < B & C','Spot ink','Registration']);
     if(width<500)await remove('Spot ink').tap();else await remove('Spot ink').press('Space');
     await state(['A < B & C','Registration']);
     assert.equal(await edit('Registration').evaluate(el=>document.activeElement===el),true);
     await undo.press('Enter');await state(['A < B & C','Spot ink','Registration']);
     assert.equal(await root.evaluate(el=>el.original===el.querySelector('[data-chip-id="ink"]')),true);
     assert.equal(await edit('Spot ink').evaluate(el=>document.activeElement===el),true);
     await undo.click();await state(initial);assert(await undo.isDisabled());
     assert.deepEqual(await root.evaluate(el=>el.events.map(x=>[x.action,x.id,x.labels])),[
       ['rename','cover',['A < B & C','Spot ink','Registration']],['remove','ink',['A < B & C','Registration']],
       ['undo','ink',['A < B & C','Spot ink','Registration']],['undo','cover',initial]
     ]);
     for(const label of initial)await remove(label).click();
     await state([]);assert.equal(await rows().count(),0);
     assert(await root.locator('[data-empty]').isVisible());assert.equal(await undo.evaluate(el=>document.activeElement===el),true);
     await undo.click();await state(['Registration']);assert(!(await root.locator('[data-empty]').isVisible()));
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     if(!behaviorOnly)assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth}),1440);
     assert.deepEqual(errors,[]);
     if(!behaviorOnly&&width===930&&reducedMotion==='no-preference'&&process.env.CHIPS_SCREENSHOT)await page.screenshot({path:process.env.CHIPS_SCREENSHOT,fullPage:true});
     await ctx.close();
   }
   console.log('Editable Chip List passed inline edit, duplicates/blank/length, keyboard/touch, cancel/focus, ordered FormData and undo, events and reduced motion at 930/390/320.'+(behaviorOnly?' Artwork deliberately not verified.':' Artwork decoded.'));
 }finally{if(browser)await browser.close();server.close();}
 if(process.argv.includes('--pack')){
   assert(!behaviorOnly,'A complete package check requires original artwork');
   const temp=await fs.mkdtemp(path.join(os.tmpdir(),'koma-chip-list-pack-'));
   try{
     const opts={env:{...process.env,npm_config_cache:path.join(temp,'cache')},encoding:'utf8'};
     const archive=execFileSync('npm',['pack','--silent','--offline','--ignore-scripts','--pack-destination',temp],{...opts,cwd:__dirname}).trim();
     await fs.writeFile(path.join(temp,'package.json'),'{"private":true}');
     execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',path.join(temp,archive)],{...opts,cwd:temp});
     for(const name of ['index.html','editable-chip-list.js','editable-chip-list.css','label-press-blocks.webp','README.md','LICENSE','NOTICE.md','package.json'])assert.deepEqual(await fs.readFile(path.join(temp,'node_modules','@brajesh31-dev','koma-editable-chip-list',name)),await fs.readFile(path.join(__dirname,name)));
     console.log('Editable Chip List clean offline package install: all 8 payload files match.');
   }finally{await fs.rm(temp,{recursive:true,force:true});}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
