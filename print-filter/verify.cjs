const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/print-filter.js':'text/javascript','/print-filter.css':'text/css','/proof-desk.webp':'image/webp'};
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
      const page = await browser.newPage({viewport:{width,height:930},hasTouch:width<500,isMobile:width<500});
      const errors = [];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const comp=page.locator('koma-print-filter');
      await comp.evaluate(el=>{el.events=[];el.addEventListener('koma-filter',e=>el.events.push(e.detail));});
      const visible=()=>page.locator('[data-print]:visible h2').allTextContents();
      const results=page.getByRole('status');
      const city=page.getByRole('button',{name:'City'}),nature=page.getByRole('button',{name:'Nature'});
      const travel=page.getByRole('button',{name:'Travel'}),strip=page.getByRole('button',{name:'Strip'});
      const empty=page.locator('[data-filter-empty]'),clear=page.getByRole('button',{name:'Clear filters'});
      assert.equal(await results.textContent(),'6 of 6 prints');
      await clear.click();
      assert.equal(await comp.evaluate(el=>el.events.length),0);
      if(width<500) await city.tap();else await city.press('Space');
      assert.equal(await city.getAttribute('aria-pressed'),'true');
      assert.deepEqual(await visible(),['Rooftop Index','Last Train Home','Rain at Noon']);
      await nature.press('Enter');
      assert.equal(await results.textContent(),'5 of 6 prints');
      assert.deepEqual(await visible(),['Rooftop Index','Last Train Home','Field Notes','Cedar Guide','Rain at Noon']);
      await strip.press('Space');
      assert.deepEqual(await visible(),['Last Train Home','Field Notes']);
      assert.equal(await results.textContent(),'2 of 6 prints');
      await city.click();await nature.click();await travel.click();
      assert.deepEqual(await visible(),[]);
      assert.equal(await results.textContent(),'0 of 6 prints');
      assert(await empty.isVisible());
      assert.equal(await travel.getAttribute('aria-pressed'),'true');
      await clear.press('Enter');
      assert.equal(await results.textContent(),'6 of 6 prints');
      assert.equal(await empty.isVisible(),false);
      assert.equal(await page.locator('button[aria-pressed=true]').count(),0);
      assert(await clear.evaluate(el=>el===document.activeElement));
      assert.deepEqual(await comp.evaluate(el=>el.events),[
        {filters:['subject:city'],count:3},
        {filters:['subject:city','subject:nature'],count:5},
        {filters:['subject:city','subject:nature','format:strip'],count:2},
        {filters:['subject:nature','format:strip'],count:1},
        {filters:['format:strip'],count:2},
        {filters:['subject:travel','format:strip'],count:0},
        {filters:[],count:6},
      ]);
      assert.equal(await comp.evaluate(el=>el.setFilters(['unknown'])),false);
      await page.locator('[data-print]').first().evaluate(el=>{el.tabIndex=-1;el.focus();});
      assert.equal(await comp.evaluate(el=>el.setFilters(['subject:travel','format:folio'])),true);
      assert.deepEqual(await visible(),['The Night Route']);
      assert(await clear.evaluate(el=>el===document.activeElement));
      assert.equal(await comp.evaluate(el=>el.events.length),7);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await travel.evaluate(el=>getComputedStyle(el,'::before').transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1680);
      assert.deepEqual(errors,[]);
      if(process.env.FILTER_SCREENSHOT && width===930){
        await comp.evaluate(el=>el.setFilters(['subject:city','subject:nature']));
        await page.locator('button:focus').evaluate(el=>el.blur());
        await page.screenshot({path:process.env.FILTER_SCREENSHOT,fullPage:true});
      }
      await page.close();
    }
    console.log('Print Filter: OR/AND, actual result sets, empty state, clear, exact events, keyboard/touch/Focus, reduced motion, asset and responsive checks passed at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
