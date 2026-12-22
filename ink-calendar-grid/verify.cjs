const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/ink-calendar-grid.js':'text/javascript','/ink-calendar-grid.css':'text/css','/winter-register.webp':'image/webp'};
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
      const page=await browser.newPage({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const comp=page.locator('koma-ink-calendar'), grid=page.getByRole('grid');
      const value=()=>comp.evaluate(el=>el.value);
      const selected=()=>page.locator('td[aria-selected=true] button').getAttribute('data-date');
      const active=()=>page.evaluate(()=>document.activeElement.dataset.date);
      const day=iso=>grid.locator(`button[data-date="${iso}"]`);
      const isFocused=el=>el.evaluate(node=>node===document.activeElement);
      const previous=page.getByRole('button',{name:'Previous month'}), next=page.getByRole('button',{name:'Next month'});
      const reset=page.getByRole('button',{name:'Reset'});
      await comp.evaluate(el=>{el.changes=[];el.addEventListener('koma-calendar',e=>el.changes.push(e.detail.value));});
      assert.equal(await value(),'2026-12-29');
      assert.equal(await selected(),'2026-12-29');
      assert.equal(await grid.getAttribute('aria-labelledby'),'calendar-month');
      assert.equal(await previous.getAttribute('aria-disabled'),'true');
      await previous.press('Enter');
      assert.equal(await page.locator('[data-calendar-month]').textContent(),'December 2026');
      assert.equal(await grid.locator('tbody tr').count(),6);
      assert.equal(await grid.locator('button[tabindex="0"]').count(),1);
      await next.press('Enter');
      assert(await isFocused(next));
      assert.equal(await page.locator('[data-calendar-month]').textContent(),'January 2027');
      assert.equal(await value(),'2026-12-29');
      await previous.press('Space');
      assert.equal(await page.locator('[data-calendar-month]').textContent(),'December 2026');
      await day('2026-12-29').press('ArrowRight');
      assert.equal(await active(),'2026-12-30');
      assert.equal(await day('2026-12-30').getAttribute('aria-disabled'),'true');
      await day('2026-12-30').press('Space');
      assert.equal(await value(),'2026-12-29');
      await day('2026-12-30').press('End');
      assert.equal(await active(),'2027-01-03');
      assert.equal(await page.locator('[data-calendar-month]').textContent(),'January 2027');
      await day('2027-01-03').press('Home');
      assert.equal(await active(),'2026-12-28');
      await day('2026-12-28').press('ArrowDown');
      assert.equal(await active(),'2027-01-04');
      assert.equal(await day('2027-01-01').getAttribute('aria-disabled'),'true');
      if(width<500) await day('2027-01-02').tap();else await day('2027-01-02').click();
      assert.equal(await value(),'2027-01-02');
      assert.equal(await selected(),'2027-01-02');
      assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('pressDate')),'2027-01-02');
      assert.match(await page.getByRole('status').textContent(),/2 January 2027/);
      await day('2027-01-02').press('Enter');
      assert.deepEqual(await comp.evaluate(el=>el.changes),['2027-01-02']);
      await day('2027-01-02').press('Shift+PageDown');
      assert.equal(await active(),'2028-01-02');
      await day('2028-01-02').press('PageDown');
      assert.equal(await active(),'2028-02-02');
      assert.equal(await grid.locator('button[data-date]').count(),29);
      assert.equal(await comp.evaluate(e=>e.setValue('2027-02-29')),false);
      assert.equal(await comp.evaluate(e=>e.setValue('2027-01-01')),false);
      assert.equal(await comp.evaluate(e=>e.setValue('2028-02-29')),true);
      assert.equal(await selected(),'2028-02-29');
      await day('2028-02-29').press('PageDown');
      assert.equal(await active(),'2028-03-29');
      assert.equal(await next.getAttribute('aria-disabled'),'true');
      assert.equal(await day('2028-03-29').getAttribute('aria-disabled'),'true');
      await day('2028-03-29').press('Enter');
      assert.equal(await value(),'2028-02-29');
      await reset.press('Space');
      assert(await isFocused(reset));
      assert.equal(await selected(),'2026-12-29');
      assert.deepEqual(await comp.evaluate(el=>el.changes),['2027-01-02','2026-12-29']);
      assert.equal(await comp.evaluate(e=>e.setValue('2027-01-02')),true);
      await page.locator('form').evaluate(e=>e.reset());
      assert.equal(await value(),'2026-12-29');
      assert.equal(await page.locator('form').evaluate(f=>new FormData(f).get('pressDate')),'2026-12-29');
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await day('2026-12-29').evaluate(el=>getComputedStyle(el,'::before').animationName),'none');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1248);
      assert.deepEqual(errors,[]);
      if(process.env.CALENDAR_SCREENSHOT && width===930) await page.screenshot({path:process.env.CALENDAR_SCREENSHOT,fullPage:true});
      await page.close();
    }
    console.log('Ink Calendar Grid: real dates, year/Leap boundary, unavailable dates, keyboard/touch, exact value and FormData, focus/reset and reduced motion passed at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
