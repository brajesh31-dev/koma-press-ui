const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/gutter-fold.js':'text/javascript','/gutter-fold.css':'text/css','/pressroom.webp':'image/webp'};
  const server = http.createServer(async (req,res)=>{
    if (!Object.hasOwn(assets,req.url)) {res.writeHead(404).end();return;}
    try {res.writeHead(200,{'Content-Type':assets[req.url]}).end(await fs.readFile(path.join(__dirname,req.url)));}
    catch {res.writeHead(500).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try {
    browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
    const base = 'http://127.0.0.1:'+server.address().port+'/index.html';
    for(const width of [930,390,320]) {
      const page = await browser.newPage({viewport:{width,height:840},hasTouch:width<500,isMobile:width<500});
      const errors = [];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const accordion = page.locator('koma-gutter-fold');
      await accordion.evaluate(el=>{el.events=[];el.addEventListener('koma-fold',e=>el.events.push(e.detail));});
      const headers = accordion.getByRole('button');
      const first = headers.nth(0), second = headers.nth(1), last = headers.nth(2);
      const value = ()=>accordion.evaluate(el=>el.value);
      assert.equal(await value(),'proof');
      assert.equal(await first.getAttribute('aria-expanded'),'true');
      assert.equal(await second.getAttribute('aria-expanded'),'false');
      await first.press('ArrowDown');
      assert(await second.evaluate(el=>el===document.activeElement));
      assert.equal(await value(),'proof');
      await second.press('End');
      assert(await last.evaluate(el=>el===document.activeElement));
      await last.press('Space');
      assert.equal(await value(),'trim');
      assert.equal(await first.getAttribute('aria-expanded'),'false');
      assert.equal(await page.locator('[data-fold=proof] [data-fold-panel]').evaluate(el=>el.inert),true);
      if(width<500) await last.tap(); else await last.click();
      assert.equal(await value(),null);
      await first.press('Enter');
      assert.equal(await value(),'proof');
      await first.press('Enter'); // reverse while CSS transition may still be active
      assert.equal(await value(),null);
      await second.press('Enter');
      assert.equal(await value(),'paper');
      assert.deepEqual(await accordion.evaluate(el=>el.events),[
        {value:'trim',previous:'proof'}, {value:null,previous:'trim'}, {value:'proof',previous:null},
        {value:null,previous:'proof'}, {value:'paper',previous:null}
      ]);
      assert.equal(await accordion.evaluate(el=>el.select('unknown')),false);
      assert.equal(await accordion.evaluate(el=>el.select('proof')),true);
      const checklist = page.getByRole('link',{name:'Read the proof checklist'});
      await checklist.focus();
      await accordion.evaluate(el=>el.select(null));
      assert(await first.evaluate(el=>el===document.activeElement));
      assert.equal(await accordion.evaluate(el=>el.events.length),5);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await accordion.locator('[data-fold-panel]').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),850);
      assert.deepEqual(errors,[]);
      if(process.env.FOLD_SCREENSHOT && width===930) {
        await accordion.evaluate(el=>el.select('proof'));
        await page.screenshot({path:process.env.FOLD_SCREENSHOT,fullPage:true});
      }
      await page.close();
    }
    console.log('Gutter Fold: keyboard, touch, single-open state, interruption, event and focus invariants, reduced motion, and WebP verified at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
