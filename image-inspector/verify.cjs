const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const functionalOnly = process.argv.includes('--functional-only');

const slug = 'image-inspector';
const files = ['index.html', slug + '.css', slug + '.js', 'negative-reader.webp', 'README.md', 'LICENSE', 'NOTICE.md', 'verify.cjs', 'package.json'];
const manifest = require('./package.json');
assert.equal(manifest.name, '@brajesh31-dev/koma-' + slug);
assert.equal(manifest.license, 'MIT');
if (!functionalOnly) {
  const artwork = fs.readFileSync(path.join(__dirname, 'negative-reader.webp'));
  assert.equal(artwork.toString('ascii', 0, 4), 'RIFF');
  assert.equal(artwork.toString('ascii', 8, 12), 'WEBP');
}
execFileSync(process.execPath, ['--check', path.join(__dirname, slug + '.js')]);

function checkPackage() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'koma-' + slug + '-'));
  const env = { ...process.env, npm_config_cache: path.join(temp, 'cache') };
  try {
    const [packed] = JSON.parse(execFileSync('npm', ['pack', '--offline', '--ignore-scripts', '--json', '--pack-destination', temp], { cwd: __dirname, env }));
    assert.deepEqual(packed.files.map(file => file.path).sort(), files.slice().sort());
    execFileSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-save', '--no-package-lock', './' + packed.filename], { cwd: temp, env });
    for (const file of files) {
      assert.deepEqual(
        fs.readFileSync(path.join(temp, 'node_modules', manifest.name, file)),
        fs.readFileSync(path.join(__dirname, file))
      );
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}



async function checkBrowser(){
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
  const executablePath=process.env.CHROMIUM_DIR||process.env.CHROMIUM_BIN||undefined;
  const types={'/index.html':'text/html','/image-inspector.js':'text/javascript','/image-inspector.css':'text/css','/negative-reader.webp':'image/webp'};
  const server=http.createServer((req,res)=>{
    if(!Object.hasOwn(types,req.url)){res.writeHead(404).end();return;}
    fs.readFile(path.join(__dirname,req.url),(err,data)=>{
      if(err){res.writeHead(404).end();return;}
      res.writeHead(200,{'Content-Type':types[req.url]}).end(data);
    });
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({executablePath,args:executablePath?['--no-sandbox','--disable-dev-shm-usage']:[]});
    const base='http://127.0.0.1:'+server.address().port;
    for(const width of [930,390,320]){
      const page=await browser.newPage({viewport:{width,height:810},hasTouch:width<500,isMobile:width<500});
      const errors=[],requests=[];page.on('pageerror',error=>errors.push(error.message));page.on('request',r=>requests.push({url:r.url(),method:r.method()}));
      await page.addInitScript(()=>{
        const make=URL.createObjectURL.bind(URL), clear=URL.revokeObjectURL.bind(URL);
        window.createdUrls=[];window.revokedUrls=[];
        URL.createObjectURL=obj=>{const url=make(obj);window.createdUrls.push(url);return url;};
        URL.revokeObjectURL=url=>{window.revokedUrls.push(url);return clear(url);};
      });
      await page.goto(base+'/index.html');
      if(!functionalOnly) assert(await page.locator('.inspector-art img').evaluate(async im=>{await im.decode();return im.naturalWidth>0;}));
      const comp=page.locator('koma-image-inspector'), file=page.getByLabel('Choose a local picture');
      const result=page.locator('[data-inspect-result]'), clear=page.getByRole('button',{name:'Clear'}), status=page.getByRole('status');
      const preview=page.locator('[data-inspect-preview]');
      const canvasBase64=await page.evaluate(()=>{
        const canvas=document.createElement('canvas');
        canvas.width=120;canvas.height=80;
        const ctx=canvas.getContext('2d');ctx.fillStyle='red';ctx.fillRect(0,0,120,80);
        return {png:canvas.toDataURL('image/png').split(',')[1],jpeg:canvas.toDataURL('image/jpeg').split(',')[1]};
      });
      const png=Buffer.from(canvasBase64.png,'base64');
      const jpeg=Buffer.from(canvasBase64.jpeg,'base64');
      // Independent, hand-authored minimal little-endian TIFF APP1 with one
      // EXIF orientation SHORT at IFD0; orientation=6 swaps decoded axes.
      const exif=Buffer.from([0xff,0xe1,0,34,69,120,105,102,0,0,73,73,42,0,8,0,0,0,1,0,0x12,1,3,0,1,0,0,0,6,0,0,0,0,0,0,0]);
      const oriented=Buffer.concat([jpeg.subarray(0,2),exif,jpeg.subarray(2)]);
      const ready=()=>page.waitForFunction(()=>document.querySelector('[data-inspect-status]').textContent==='Picture inspected locally.');
      assert(await clear.isDisabled());
      assert.equal(await comp.evaluate(el=>el.metadata),null);
      await file.focus();assert(await file.evaluate(el=>el===document.activeElement));
      const unsafe='cover <tag>&.png';
      await file.setInputFiles({name:unsafe,mimeType:'image/png',buffer:png});
      await ready();
      assert(await result.isVisible());
      assert.equal(await page.locator('[data-inspect-name]').textContent(),unsafe);
      assert.equal(await page.locator('[data-inspect-name]').locator('*').count(),0);
      assert.equal(await page.locator('[data-inspect-dimensions]').textContent(),'120 × 80 px');
      assert.equal(await page.locator('[data-inspect-aspect]').textContent(),'3:2');
      assert.equal(await page.locator('[data-inspect-orientation]').textContent(),'Not checked for this format');
      assert.deepEqual(await comp.evaluate(el=>el.metadata),{name:unsafe,format:'PNG',width:120,height:80,aspect:'3:2',bytes:png.length,orientation:null});
      const first=await preview.getAttribute('src');
      assert(first.startsWith('blob:'));
      await file.setInputFiles({name:'rotated.jpg',mimeType:'image/jpeg',buffer:oriented});
      await ready();
      assert.equal(await page.locator('[data-inspect-dimensions]').textContent(),'80 × 120 px');
      assert.equal(await page.locator('[data-inspect-aspect]').textContent(),'2:3');
      assert.match(await page.locator('[data-inspect-orientation]').textContent(),/EXIF 6.*90° clockwise/);
      assert.equal(await comp.evaluate(el=>el.metadata.bytes),oriented.length);
      assert.deepEqual(await page.evaluate(()=>window.revokedUrls),[first]);
      const second=await preview.getAttribute('src');
      if(width<500) await clear.tap();else await clear.press('Space');
      assert.equal(await result.isVisible(),false);
      assert.equal(await comp.evaluate(el=>el.metadata),null);
      assert(await clear.isDisabled());
      assert(await file.evaluate(el=>el===document.activeElement));
      assert.equal(await file.inputValue(),'');
      assert.deepEqual(await page.evaluate(()=>window.revokedUrls),[first,second]);
      await file.setInputFiles({name:'not.png',mimeType:'image/png',buffer:Buffer.from('merely text')});
      await page.waitForFunction(()=>document.querySelector('koma-image-inspector').hasAttribute('data-inspect-error'));
      assert.match(await status.textContent(),/not a supported/);
      assert.equal(await result.isVisible(),false);
      await file.setInputFiles({name:'broken.png',mimeType:'image/png',buffer:png.subarray(0,8)});
      await page.waitForFunction(()=>document.querySelector('[data-inspect-status]').textContent.startsWith('Could not decode'));
      assert.equal(await result.isVisible(),false);
      await file.setInputFiles({name:'missing.png',mimeType:'image/png',buffer:Buffer.alloc(0)});
      await page.waitForFunction(()=>document.querySelector('[data-inspect-status]').textContent.includes('empty'));
      const cancelled=await comp.evaluate(async(el,payload)=>{
        const attempt=el.inspect(new File([new Uint8Array(payload)],'cancelled.png',{type:'image/png'}));
        el.clear();
        return {success:await attempt,metadata:el.metadata};
      },Array.from(png));
      assert.deepEqual(cancelled,{success:false,metadata:null});
      assert.equal(await status.textContent(),'Choose a picture to inspect.');
      assert.deepEqual(await page.evaluate(()=>window.revokedUrls),await page.evaluate(()=>window.createdUrls));
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await status.evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert(requests.every(r=>r.method==='GET' && (r.url.startsWith(base+'/') || r.url.startsWith('blob:'))));
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(`Image Inspector browser behavior passed at ${width}px.`);
    }
  }finally{await browser?.close();server.close();}
}
if(!functionalOnly){checkPackage();console.log(slug+': source, artwork and offline pack/install passed');}
else console.log(slug+': source-only run (artwork and pack gates intentionally NOT verified)');
if(functionalOnly || process.argv.includes('--browser') || process.env.PLAYWRIGHT_MODULE){
  checkBrowser().catch(error=>{console.error(error);process.exitCode=1;});
}
