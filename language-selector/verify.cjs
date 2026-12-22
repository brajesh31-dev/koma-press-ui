const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {spawnSync}=require('node:child_process');
const names=['index.html','language-selector.js','language-selector.css','lantern-ferry.webp'];
const pkg=require('./package.json');

async function check(page,base,width,verifyArt=true){
 await page.emulateMedia({reducedMotion:'reduce'});
 const errors=[];const listen=e=>errors.push(e.message);page.on('pageerror',listen);
 await page.goto(base+'/language-selector/index.html');
 await page.evaluate(async()=>{await import('./language-selector.js');});
 const language=page.getByRole('combobox',{name:'Dispatch language'});
 const edition=page.locator('.dispatch');
 const choices={
  en:['ltr','The lantern ferry','Harbor dispatch','Last sailing','23:40','A lantern-lit ferry at a stone harbor beneath a red moon'],
  ja:['ltr','灯りの渡し舟','港だより','最終便','23:40','赤い月の下、石造りの波止場に浮かぶ灯りのともった渡し舟'],
  ar:['rtl','عبّارة الفوانيس','أخبار المرفأ','الرحلة الأخيرة','٢٣:٤٠','عبّارة مضاءة بالفوانيس عند رصيف حجري تحت قمر أحمر']
 };
 async function match(code){
  const [direction,title,station,departure,time,alt]=choices[code];
  assert.equal(await edition.getAttribute('lang'),code);
  assert.equal(await edition.getAttribute('dir'),direction);
  assert.equal(await edition.evaluate(e=>getComputedStyle(e).direction),direction);
  assert.equal(await page.getByRole('heading',{name:title}).textContent(),title);
  assert.equal(await edition.locator('[data-message=station]').textContent(),station);
  assert.equal(await edition.locator('dt').textContent(),departure);
  assert.equal(await edition.locator('time').textContent(),time);
  assert.equal(await edition.locator('time').getAttribute('datetime'),'23:40');
  assert.equal(await edition.locator('time').getAttribute('dir'),'ltr');
  assert.equal(await edition.locator('img').getAttribute('alt'),alt);
  assert.equal(await language.evaluate(e=>new FormData(e.form).get('language')),code);
  assert.equal(await page.locator('html').getAttribute('lang'),'en');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 }
 await match('en');
 await language.focus();
 await language.press('ArrowDown');
 await match('ja');
 assert.equal(await language.evaluate(e=>e===document.activeElement),true);
 await language.selectOption('ar');
 await match('ar');
 if(width>620){
  const img=await edition.locator('figure').boundingBox(),copy=await edition.locator('.dispatch-copy').boundingBox();
  assert.ok(img.x<copy.x,'Arabic should mirror the desktop columns');
 }
 assert.equal(await edition.evaluate(e=>getComputedStyle(e).animationName),'none');
 if(verifyArt){
  assert.ok(await edition.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
 }
 const reset=page.getByRole('button',{name:'Reset'});
 if(width<500)await reset.tap();else {await reset.focus();await reset.press('Enter');}
 await match('en');
 assert.deepEqual(errors,[]);
 page.off('pageerror',listen);
}
module.exports=check;

async function run(){
 const browserLib=process.env.PLAYWRIGHT_MODULE||'playwright';
 const {chromium}=require(browserLib);
 const executablePath=process.env.CHROMIUM_DIR||process.env.CHROMIUM_PATH||process.env.CHROMIUM;
 const browser=await chromium.launch({headless:true,executablePath,args:executablePath?['--no-sandbox','--disable-dev-shm-usage']:[]});
 const server=http.createServer((req,res)=>{
  const name=path.basename(new URL(req.url,'http://localhost').pathname);
  if(!names.includes(name)||!fs.existsSync(path.join(__dirname,name))){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':{'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[path.extname(name)]});
  fs.createReadStream(path.join(__dirname,name)).pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 // A source-only diagnostic is deliberately not a full verification.
 const partial=process.argv.includes('--source-only');
 try{
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:800},hasTouch:width<500,isMobile:width<500});
   const page=await context.newPage();
   await check(page,base,width,!partial);
   console.log('Language Selector',width,partial?'source-only checks passed':'passed');
   const shots=process.argv.find(arg=>arg.startsWith('--shots='));
   if(shots)await page.screenshot({path:path.join(shots.slice(8),`language-selector-${width}.png`),animations:'disabled',fullPage:true});
   await context.close();
  }
 }finally{await browser.close();server.close();}
 if(process.argv.includes('--pack')&&!partial){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-lang-pack-'));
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
   for(const name of [...names,'README.md','LICENSE','NOTICE.md','verify.cjs']){
    assert.deepEqual(fs.readFileSync(path.join(temp,'node_modules',pkg.name,name)),fs.readFileSync(path.join(__dirname,name)));
   }
   console.log('Language Selector offline package install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
