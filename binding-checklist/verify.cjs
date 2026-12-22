const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {spawnSync}=require('node:child_process');
const pkg=require('./package.json');
const runtime=['index.html','binding-checklist.js','binding-checklist.css','binding-desk.webp'];

async function verify(page,base,width,art=true){
 const errors=[];const capture=e=>errors.push(e.message);page.on('pageerror',capture);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base+'/binding-checklist/index.html');
 await page.evaluate(()=>customElements.whenDefined('koma-binding-checklist'));
 const host=page.locator('koma-binding-checklist'),box=name=>page.getByRole('checkbox',{name,exact:typeof name==='string'});
 const master=box('All editable entries'),gather=box('All in Gather signatures'),finish=box('All in Finish the spine');
 const tension=box('Set thread tension'),fixed=box(/Reference sheet attached/);
 const undo=page.getByRole('button',{name:'Undo',exact:true}),reset=page.getByRole('button',{name:'Reset checklist'});
 const mixed=input=>input.evaluate(e=>e.indeterminate);
 const payload=()=>host.evaluate(e=>new FormData(e.form).getAll('binding'));
 const all=['imposition','foliation','tension','trim'];
 await host.evaluate(e=>{e.events=[];e.addEventListener('koma-binding-checklist',event=>e.events.push(event.detail));});
 assert.deepEqual(await payload(),['imposition']);
 assert.equal(await mixed(gather),true);assert.equal(await mixed(master),true);
 assert.equal(await finish.isChecked(),false);assert.equal(await mixed(finish),false);
 assert(await fixed.isDisabled());assert(await fixed.isChecked());
 assert.equal(await undo.isDisabled(),true);
 async function activate(control,key='Space'){
  if(width<500)await control.tap();
  else {await control.focus();await control.press(key);}
 }
 await activate(gather);
 assert.deepEqual(await payload(),['imposition','foliation']);
 assert(await gather.isChecked());assert.equal(await mixed(gather),false);
 assert.equal(await finish.isChecked(),false);assert.equal(await mixed(master),true);
 await activate(finish);
 assert.deepEqual(await payload(),all);
 assert(await master.isChecked());assert.equal(await mixed(master),false);
 await activate(tension);
 assert.deepEqual(await payload(),['imposition','foliation','trim']);
 assert.equal(await mixed(finish),true);assert.equal(await mixed(master),true);
 await activate(master);
 assert.deepEqual(await payload(),all);
 await activate(undo,'Enter');
 assert.deepEqual(await payload(),['imposition','foliation','trim']);
 await activate(gather);
 assert.deepEqual(await payload(),['trim']);
 assert.equal(await gather.isChecked(),false);
 await activate(reset,'Enter');
 await page.waitForFunction(()=>document.querySelector('.bc-status').textContent.startsWith('1 of')&&document.querySelector('[value="imposition"]').checked&&document.querySelector('koma-binding-checklist').events.at(-1)?.action==='reset');
 assert.deepEqual(await payload(),['imposition']);assert(await fixed.isChecked());
 assert.equal(await mixed(gather),true);assert.equal(await mixed(master),true);
 await activate(undo,'Enter');assert.deepEqual(await payload(),['trim']);
 assert.deepEqual(await host.evaluate(e=>e.selected),await payload());
 assert.equal(await host.evaluate(e=>{try{e.branches=[{id:'x',leaves:[{id:'a'},{id:'a'}]}];return false;}catch(err){return err instanceof TypeError;} }),true);
 assert.deepEqual(await payload(),['trim']);
 assert.deepEqual(await host.evaluate(e=>e.events),[
  {action:'branch',selected:['imposition','foliation']},{action:'branch',selected:all},
  {action:'leaf',selected:['imposition','foliation','trim']},{action:'all',selected:all},
  {action:'undo',selected:['imposition','foliation','trim']},{action:'branch',selected:['trim']},
  {action:'reset',selected:['imposition']},{action:'undo',selected:['trim']}
 ]);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await master.evaluate(e=>getComputedStyle(e).animationName),'none');
 if(art)assert(await page.locator('.bc-cover img').evaluate(async e=>{await e.decode();return e.naturalWidth>0;}));
 assert.deepEqual(errors,[]);page.off('pageerror',capture);
}
module.exports=verify;
async function run(){
 const partial=process.argv.includes('--source-only');
 if(!partial)assert(fs.existsSync(path.join(__dirname,'binding-desk.webp')),'Original binding-desk.webp is required for full verification.');
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
 const executablePath=process.env.CHROMIUM_DIR||process.env.CHROMIUM_BIN;
 const browser=await chromium.launch({headless:true,executablePath,args:executablePath?['--no-sandbox','--disable-dev-shm-usage']:[]});
 const server=http.createServer((req,res)=>{
  const name=path.basename(new URL(req.url,'http://localhost').pathname);
  if(!runtime.includes(name)||!fs.existsSync(path.join(__dirname,name))){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':{'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[path.extname(name)]});
  fs.createReadStream(path.join(__dirname,name)).pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 try{
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500});
   const page=await context.newPage();
   await verify(page,base,width,!partial);
   console.log('Binding Checklist',width,partial?'source-only checks passed':'passed');
   await context.close();
  }
 }finally{await browser.close();server.close();}
 if(process.argv.includes('--pack')&&!partial){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-binding-pack-'));
  try{
   const runNpm=(args,cwd)=>{
    const r=spawnSync('npm',[...args,'--offline','--ignore-scripts','--cache',path.join(temp,'cache')],{cwd,encoding:'utf8'});
    if(r.error)throw r.error;
    assert.equal(r.status,0,r.stderr);
    return r.stdout.trim();
   };
   fs.writeFileSync(path.join(temp,'package.json'),'{"private":true}\n');
   const archive=runNpm(['pack','--pack-destination',temp,'--silent'],__dirname);
   runNpm(['install','--no-audit','--no-fund',path.join(temp,archive)],temp);
   for(const name of [...runtime,'README.md','LICENSE','NOTICE.md','verify.cjs']){
    assert.deepEqual(fs.readFileSync(path.join(temp,'node_modules',pkg.name,name)),fs.readFileSync(path.join(__dirname,name)));
   }
   console.log('Binding Checklist offline install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
