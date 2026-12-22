const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {spawnSync}=require('node:child_process');
const pkg=require('./package.json');
const runtime=['index.html','proof-lanes.js','proof-lanes.css','proof-routing.webp'];

async function verify(page,base,width,art=true){
 const errors=[];const capture=e=>errors.push(e.message);page.on('pageerror',capture);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base+'/proof-lanes/index.html');
 await page.evaluate(()=>customElements.whenDefined('koma-proof-lanes'));
 const host=page.locator('koma-proof-lanes');
 const button=title=>page.getByRole('button',{name:'Move '+title,exact:true});
 const destination=page.getByRole('combobox',{name:'Destination'}),position=page.getByRole('combobox',{name:'Position'});
 const apply=page.getByRole('button',{name:'Apply move'}),undo=page.getByRole('button',{name:'Undo last change'});
 const get=()=>host.evaluate(e=>e.snapshot.map(lane=>lane.taskIds));
 const initial=[['bridge','night','shore'],['umbrellas','windows'],['counter']];
 await host.evaluate(e=>{e.events=[];e.addEventListener('koma-proof-lanes',event=>e.events.push(event.detail));});
 assert.deepEqual(await get(),initial);
 assert.equal(await undo.isDisabled(),true);
 async function activate(control){
  if(width<500)await control.tap();
  else {await control.focus();await control.press('Enter');}
 }
 await activate(button('Bridge Proof'));
 assert.equal(await destination.evaluate(e=>e===document.activeElement),true);
 await destination.selectOption('review');
 assert.equal(await apply.isDisabled(),true);
 assert.match(await page.getByRole('status').textContent(),/In review is full \(2\/2\)/);
 await host.locator('form').evaluate(form=>form.requestSubmit());
 assert.deepEqual(await get(),initial);
 await destination.press('Escape');
 assert.equal(await destination.isVisible(),false);
 assert.equal(await button('Bridge Proof').evaluate(e=>e===document.activeElement),true);
 assert.equal(await host.evaluate(e=>e.events.length),0);
 await activate(button('Umbrella Study'));
 await destination.selectOption('approved');await position.selectOption('0');await activate(apply);
 const first=[['bridge','night','shore'],['windows'],['umbrellas','counter']];
 assert.deepEqual(await get(),first);
 assert.equal(await button('Umbrella Study').evaluate(e=>e===document.activeElement),true);
 await activate(button('Bridge Proof'));
 await destination.selectOption('review');await position.selectOption('0');await activate(apply);
 const second=[['night','shore'],['bridge','windows'],['umbrellas','counter']];
 assert.deepEqual(await get(),second);
 await activate(button('Shoreline Map'));
 await position.selectOption('0');await activate(apply);
 const third=[['shore','night'],['bridge','windows'],['umbrellas','counter']];
 assert.deepEqual(await get(),third);
 await activate(undo);assert.deepEqual(await get(),second);
 await activate(undo);assert.deepEqual(await get(),first);
 await activate(undo);assert.deepEqual(await get(),initial);
 assert.equal(await undo.isDisabled(),true);
 const events=await host.evaluate(e=>e.events.map(({action,taskId,lanes})=>[action,taskId,lanes.map(l=>l.taskIds)]));
 assert.deepEqual(events,[
  ['move','umbrellas',first],['move','bridge',second],['move','shore',third],
  ['undo','shore',second],['undo','bridge',first],['undo','umbrellas',initial]
 ]);
 await page.getByText('Ordered status data').click();
 assert.deepEqual(JSON.parse(await host.locator('.pl-json').textContent()).map(l=>l.taskIds),initial);
 await activate(button('Bridge Proof'));
 await destination.selectOption('approved');
 await activate(page.getByRole('button',{name:'Cancel move'}));
 assert.equal(await destination.isVisible(),false);
 assert.deepEqual(await get(),initial);
 assert.equal(await host.evaluate(e=>e.events.length),6);
 assert.equal(await host.evaluate(e=>{
  try{e.model={lanes:[{id:'one',capacity:1}],tasks:[{id:'a',lane:'one'},{id:'b',lane:'one'}]};return false;}
  catch(err){return err instanceof RangeError;}
 }),true);
 assert.deepEqual(await get(),initial);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await button('Bridge Proof').evaluate(e=>getComputedStyle(e).animationName),'none');
 if(art)assert(await page.locator('.pl-cover img').evaluate(async e=>{await e.decode();return e.naturalWidth>0;}));
 assert.deepEqual(errors,[]);page.off('pageerror',capture);
}
module.exports=verify;
async function run(){
 const partial=process.argv.includes('--source-only');
 if(!partial)assert(fs.existsSync(path.join(__dirname,'proof-routing.webp')),'Original proof-routing.webp is required for full verification.');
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
   console.log('Proof Lanes',width,partial?'source-only checks passed':'passed');
   await context.close();
  }
 }finally{await browser.close();server.close();}
 if(process.argv.includes('--pack')&&!partial){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-lanes-pack-'));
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
   console.log('Proof Lanes offline install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
