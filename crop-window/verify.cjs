const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {spawnSync}=require('node:child_process');
const pkg=require('./package.json');
const runtime=['index.html','crop-window.js','crop-window.css','crop-desk.webp'];

async function verify(page,base,width,art=true){
 const errors=[];const capture=e=>errors.push(e.message);page.on('pageerror',capture);
 await page.addInitScript(()=>{
  window.released=[];
  const revoke=URL.revokeObjectURL.bind(URL);
  URL.revokeObjectURL=url=>{window.released.push(url);revoke(url);};
 });
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(base+'/crop-window/index.html');
 const file=page.getByLabel('Choose a local image'),work=page.locator('[data-work]');
 assert.equal(await work.isVisible(),false);
 const encoded=await page.evaluate(()=>{
  const canvas=document.createElement('canvas');canvas.width=20;canvas.height=12;
  const c=canvas.getContext('2d');
  c.fillStyle='#ff0000';c.fillRect(0,0,10,6);c.fillStyle='#00ff00';c.fillRect(10,0,10,6);
  c.fillStyle='#0000ff';c.fillRect(0,6,10,6);c.fillStyle='#ffffff';c.fillRect(10,6,10,6);
  return canvas.toDataURL('image/png').split(',')[1];
 });
 await file.setInputFiles({name:'synthetic-test.png',mimeType:'image/png',buffer:Buffer.from(encoded,'base64')});
 await work.waitFor({state:'visible'});
 const image=page.locator('[data-source]');
 await image.evaluate(async e=>await e.decode());
 const initialURL=await image.getAttribute('src');
 // A mismatched image MIME type cannot attach SVG/HTML bytes to the visible preview.
 await file.setInputFiles({name:'mismatch.png',mimeType:'image/png',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><text>not a PNG</text></svg>')});
 await page.getByRole('status').filter({hasText:'File signature does not match'}).waitFor();
 assert.equal(await image.getAttribute('src'),initialURL);
 assert.equal(await image.evaluate(async e=>{const b=await(await fetch(e.src)).blob();return b.type}),'image/png');
 const coords=async()=>page.locator('[data-box]').evaluateAll(items=>items.map(input=>input.valueAsNumber));
 assert.deepEqual(await coords(),[0,0,20,12]);
 const stage=page.locator('[data-stage]');
 const drag=async(where,dx,dy,abort=false)=>{
  const pos=await where.boundingBox(),r=await stage.boundingBox();
  const x=pos.x+pos.width/2,y=pos.y+pos.height/2;
  const nx=x+dx*r.width/20,ny=y+dy*r.height/12;
  if(width<500&&!abort){
   const session=await page.context().newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:nx,y:ny}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await session.detach();
  }else{
   await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(nx,ny,{steps:3});
   if(abort)await page.keyboard.press('Escape');
   await page.mouse.up();
  }
 };
 await drag(page.locator('[data-resize]'),-6,-4);
 assert.deepEqual(await coords(),[0,0,14,8]);
 await drag(page.locator('[data-crop]'),3,2);
 assert.deepEqual(await coords(),[3,2,14,8]);
 await drag(page.locator('[data-crop]'),-2,-1,true);
 assert.deepEqual(await coords(),[3,2,14,8]);
 const undo=page.getByRole('button',{name:'Undo crop change'});
 if(width<500)await undo.tap();else {await undo.focus();await undo.press('Enter');}
 assert.deepEqual(await coords(),[0,0,14,8]);
 const input=async(label,value)=>{
  const control=page.getByRole('spinbutton',{name:label,exact:true});
  await control.fill(String(value));await control.press('Tab');
 };
 await input('Width',10);await input('Height',6);await input('Left',99);await input('Top',99);
 assert.deepEqual(await coords(),[10,6,10,6]); // clamps against actual input pixels
 const prepare=page.getByRole('button',{name:'Prepare PNG'});
 if(width<500)await prepare.tap();else {await prepare.focus();await prepare.press('Enter');}
 const download=page.getByRole('link',{name:'Download PNG'});await download.waitFor();
 const png=await download.evaluate(async e=>{
  const b=await(await fetch(e.href)).blob(),bmp=await createImageBitmap(b);
  const canvas=document.createElement('canvas');canvas.width=bmp.width;canvas.height=bmp.height;
  const c=canvas.getContext('2d');c.drawImage(bmp,0,0);
  return {type:b.type,width:bmp.width,height:bmp.height,pixels:[...c.getImageData(0,0,bmp.width,bmp.height).data]};
 });
 assert.equal(png.type,'image/png');assert.equal(png.width,10);assert.equal(png.height,6);
 assert(png.pixels.every(value=>value===255)); // Entire source's bottom-right quadrant is white.
 const outputURL=await download.getAttribute('href');
 const receipt=page.waitForEvent('download');await download.click();const saved=await receipt;
 assert.equal(saved.suggestedFilename(),'crop.png');assert.equal(await saved.failure(),null);
 await input('Left',2);assert.equal(await download.isVisible(),false);
 assert(await page.evaluate(url=>window.released.includes(url),outputURL));
 assert.equal(await image.evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 const clear=page.getByRole('button',{name:'Clear',exact:true});
 if(width<500)await clear.tap();else await clear.press('Enter');
 assert.equal(await work.isVisible(),false);
 assert(await page.evaluate(url=>window.released.includes(url),initialURL));
 assert.equal(await file.evaluate(e=>e===document.activeElement),true);
 if(art)assert.ok(await page.locator('.cw-intro img').evaluate(async e=>{await e.decode();return e.naturalWidth>0;}));
 assert.deepEqual(errors,[]);page.off('pageerror',capture);
}
module.exports=verify;
async function run(){
 const partial=process.argv.includes('--source-only');
 if(!partial)assert(fs.existsSync(path.join(__dirname,'crop-desk.webp')),'Original crop-desk.webp is needed before full verification.');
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
   const context=await browser.newContext({viewport:{width,height:860},hasTouch:width<500,isMobile:width<500,acceptDownloads:true});
   const page=await context.newPage();
   await verify(page,base,width,!partial);
   console.log('Crop Window',width,partial?'source-only checks passed':'passed');
   await context.close();
  }
 }finally{await browser.close();server.close();}
 if(process.argv.includes('--pack')&&!partial){
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'koma-crop-pack-'));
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
   console.log('Crop Window offline install and byte verification passed');
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
 }
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
