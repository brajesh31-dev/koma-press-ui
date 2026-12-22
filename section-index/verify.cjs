const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const runtime=['index.html','section-index.js','section-index.css','observatory.webp'];

async function check(page,url,width,motion,screens){
 await page.emulateMedia({reducedMotion:motion});
 const errors=[];const capture=e=>errors.push(e.message);page.on('pageerror',capture);
 await page.goto(url);
 const links=page.getByRole('navigation',{name:'On this page'}).getByRole('link');
 const mark=async n=>{
  await links.nth(n).waitFor();
  await page.waitForFunction(index=>document.querySelectorAll('[data-section-index] a')[index].getAttribute('aria-current')==='location',n,{timeout:3500}).catch(async e=>{throw new Error('Expected index '+n+' at '+page.url()+'; body '+await page.evaluate(()=>JSON.stringify({scrollY,current:document.querySelector('[aria-current]')?.textContent,top:[...document.querySelectorAll('section')].map(s=>s.getBoundingClientRect().top)})),{cause:e});});
  assert.equal(await page.locator('[aria-current=location]').count(),1);
 };
 await mark(0);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth}),1150);
 if(motion==='reduce')assert.equal(await links.first().evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 if(screens&&motion==='no-preference')await page.screenshot({path:path.join(screens,`section-index-overview-${width}.png`)});
 await page.keyboard.press('Tab');await page.keyboard.press('Tab');
 assert.equal(await links.nth(1).evaluate(e=>e===document.activeElement),true);
 await page.keyboard.press('Enter');
 // Native fragment history can commit after the keyboard action resolves. Await the actual URL.
 await page.waitForURL(u=>u.hash==='#charts');
 assert.equal(new URL(page.url()).hash,'#charts');
 assert.equal(await page.locator('#charts').evaluate(e=>e===document.activeElement),true);
 await mark(1);
 assert.equal(await page.evaluate(()=>{
  const nav=document.querySelector('[data-section-index]').getBoundingClientRect();
  return document.getElementById('charts').getBoundingClientRect().top>=nav.bottom;
 }),true);
 if(width<500)await links.nth(2).tap();else await links.nth(2).click();
 await page.waitForURL(u=>u.hash==='#harbor');
 assert.equal(new URL(page.url()).hash,'#harbor');
 assert.equal(await page.locator('#harbor').evaluate(e=>e===document.activeElement),true);
 await mark(2);
 if(screens&&motion==='no-preference')await page.screenshot({path:path.join(screens,`section-index-${width}.png`)});
 await page.evaluate(()=>window.scrollTo(0,0));
 await mark(0);
 assert.equal(new URL(page.url()).hash,'#harbor');
 assert.equal(await page.locator('#harbor').evaluate(e=>e===document.activeElement),true);
 await page.goto(url+'#charts');
 await mark(1);
 await page.goBack();
 await page.waitForURL(u=>u.hash==='#harbor');
 assert.equal(new URL(page.url()).hash,'#harbor');
 await mark(2);
 await page.goto(url+'#harbor');
 await mark(2);
 assert.deepEqual(errors,[]);
 page.off('pageerror',capture);
}
module.exports=async function verifySectionIndex(page,base,width){return check(page,base+'/section-index/index.html',width,'reduce','');};

async function run(){
 const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
 const executablePath=process.env.CHROMIUM_DIR||process.env.CHROMIUM;
 const browser=await chromium.launch({headless:true,executablePath,args:executablePath?['--no-sandbox','--disable-dev-shm-usage']:[]});
 const shots=process.argv.slice(2).find(arg=>!arg.startsWith('--'));
 const url=pathToFileURL(path.join(__dirname,'index.html')).href;
 try{
  for(const width of [930,390,320]){
   const context=await browser.newContext({viewport:{width,height:760},hasTouch:width<500,isMobile:width<500,offline:true});
   for(const motion of ['reduce','no-preference']){
    const page=await context.newPage();
    await check(page,url,width,motion,shots);
    await page.close();
    console.log('Section Index',width,motion,'passed');
   }
   await context.close();
  }
 }finally{await browser.close();}
 if(process.argv.includes('--pack')){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-section-pack-'));
  try{
   function npm(args,cwd){
    const result=spawnSync('npm',[...args,'--offline','--ignore-scripts','--cache',path.join(temp,'cache')],{cwd,encoding:'utf8'});
    if(result.error)throw result.error;
    assert.equal(result.status,0,result.stderr);
    return result.stdout.trim();
   }
   const archive=npm(['pack','--pack-destination',temp,'--silent'],__dirname);
   fs.writeFileSync(path.join(temp,'package.json'),'{"private":true}\n');
   npm(['install','--no-audit','--no-fund',path.join(temp,archive)],temp);
   for(const name of [...runtime,'README.md','LICENSE','NOTICE.md','verify.cjs']){
    assert.deepEqual(fs.readFileSync(path.join(temp,'node_modules',require('./package.json').name,name)),fs.readFileSync(path.join(__dirname,name)));
   }
   console.log('Section Index offline package install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1});
