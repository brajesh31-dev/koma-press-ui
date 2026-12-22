const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {spawnSync}=require('node:child_process');
const pkg=require('./package.json');
const runtime=['index.html','dispatch-time-zone.js','dispatch-time-zone.css','midnight-dispatch.webp'];

async function verify(page,base,width,art=true){
 const errors=[];const listen=e=>errors.push(e.message);page.on('pageerror',listen);
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base+'/dispatch-time-zone/index.html');
 await page.evaluate(async()=>{await import('./dispatch-time-zone.js');});
 const origin=page.getByRole('combobox',{name:'From'}),target=page.getByRole('combobox',{name:'To'});
 const date=page.getByLabel('Date',{exact:true}),clock=page.getByLabel('Local time',{exact:true});
 const answers=page.locator('[data-result]');
 const occurrence=page.locator('.dt-dupe');
 async function result(text,iso,rollover,offset){
  assert.equal(await answers.isVisible(),true);
  assert.equal(await answers.locator('time').textContent(),text);
  assert.equal(await answers.locator('time').getAttribute('datetime'),iso);
  assert.equal(await answers.locator('[data-day]').textContent(),rollover);
  assert.equal(await answers.locator('[data-offset]').textContent(),offset);
 }
 await result('2026-01-02 · 13:30','2026-01-02T04:30:00.000Z','Next day','UTC+09:00');
 await origin.focus();await origin.press('ArrowDown');
 assert.equal(await origin.inputValue(),'Europe/London');
 assert.equal(await origin.evaluate(e=>e===document.activeElement),true);
 await result('2026-01-02 · 08:30','2026-01-01T23:30:00.000Z','Next day','UTC+09:00');
 await origin.selectOption('Asia/Tokyo');await target.selectOption('America/New_York');await clock.fill('00:15');
 await result('2025-12-31 · 10:15','2025-12-31T15:15:00.000Z','Previous day','UTC−05:00');
 await origin.selectOption('America/New_York');await target.selectOption('UTC');
 await date.fill('2026-03-08');await clock.fill('02:30');
 assert.equal(await answers.isVisible(),false);
 assert.match(await page.getByRole('status').textContent(),/does not exist/);
 assert.equal(await occurrence.isVisible(),false);
 await date.fill('2026-11-01');await clock.fill('01:30');
 assert.equal(await occurrence.isVisible(),true);
 assert.equal(await answers.isVisible(),false);
 assert.match(await page.getByRole('status').textContent(),/Two real times/);
 const earlier=page.getByRole('radio',{name:'Earlier (UTC−04:00)'});
 const later=page.getByRole('radio',{name:'Later (UTC−05:00)'});
 if(width<500)await earlier.tap();else {await earlier.focus();await earlier.press('Space');}
 await result('2026-11-01 · 05:30','2026-11-01T05:30:00.000Z','Same day','UTC+00:00');
 await earlier.press('ArrowRight');
 assert(await later.isChecked());
 await result('2026-11-01 · 06:30','2026-11-01T06:30:00.000Z','Same day','UTC+00:00');
 await target.selectOption('Asia/Kathmandu');
 assert.equal(await answers.isVisible(),false); // A new conversion requires a fresh occurrence choice.
 await later.click();
 await result('2026-11-01 · 12:15','2026-11-01T06:30:00.000Z','Same day','UTC+05:45');
 const reset=page.getByRole('button',{name:'Reset clocks'});
 if(width<500)await reset.tap();else {await reset.focus();await reset.press('Enter');}
 await page.waitForFunction(()=>document.querySelector('[data-time]').textContent.startsWith('2026-01-02'));
 await result('2026-01-02 · 13:30','2026-01-02T04:30:00.000Z','Next day','UTC+09:00');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await answers.locator('time').evaluate(e=>getComputedStyle(e).animationName),'none');
 if(art)assert.ok(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
 assert.deepEqual(errors,[]);page.off('pageerror',listen);
}
module.exports=verify;

async function run(){
 const partial=process.argv.includes('--source-only');
 if(!partial)assert(fs.existsSync(path.join(__dirname,'midnight-dispatch.webp')),'Original midnight-dispatch.webp is required for full verification.');
 const {convertLocalTime}=await import('./dispatch-time-zone.js');
 const half=convertLocalTime({date:'2026-04-05',clock:'01:45',origin:'Australia/Lord_Howe',destination:'UTC'});
 assert.equal(half.length,2);
 assert.equal(Date.parse(half[1].instant)-Date.parse(half[0].instant),30*60000);
 assert.throws(()=>convertLocalTime({date:'2026-02-30',clock:'02:01',origin:'UTC',destination:'UTC'}),RangeError);
 assert.throws(()=>convertLocalTime({date:'2026-05-01',clock:'25:00',origin:'UTC',destination:'UTC'}),RangeError);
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
   const context=await browser.newContext({viewport:{width,height:800},hasTouch:width<500,isMobile:width<500});
   const page=await context.newPage();
   await verify(page,base,width,!partial);
   console.log('Dispatch Time Zone',width,partial?'source-only checks passed':'passed');
   await context.close();
  }
 }finally{await browser.close();server.close();}
 if(process.argv.includes('--pack')&&!partial){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-dispatch-pack-'));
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
   console.log('Dispatch Time Zone offline install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
