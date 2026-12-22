const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
const wait = ms => new Promise(resolve=>setTimeout(resolve,ms));

(async()=>{
  const server = http.createServer(async(req,res)=>{
    const name = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html';
    if (!/^[a-z0-9.-]+$/i.test(name)) {res.writeHead(400).end();return;}
    try {
      const data = await fs.readFile(path.join(__dirname,name));
      res.writeHead(200,{'Content-Type':mime[path.extname(name)] || 'application/octet-stream'}).end(data);
    } catch {res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const tray=page.locator('koma-ink-toast');
      await tray.evaluate(el=>{
        el.events=[];
        for(const type of ['koma-toast-added','koma-toast-removed']) el.addEventListener(type,e=>el.events.push(e.detail));
      });
      const clear=page.getByRole('button',{name:'Dismiss all'});
      const slip=page.locator('.ink-toast-slip');
      const title=page.getByRole('heading',{name:/Notice tray/});
      assert(await clear.isDisabled());
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),760);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      for(const kind of ['success','warning','info']){
        const button=page.locator('[data-toast-kind="'+kind+'"]');
        if(width<500) await button.tap();else await button.press('Enter');
      }
      assert.equal(await slip.count(),3);
      assert.deepEqual(await slip.evaluateAll(nodes=>nodes.map(e=>e.dataset.kind)),['success','warning','info']);
      assert.match(await page.getByRole('status').textContent(),/Notice 3: Info/);
      if(width===930 && process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true,animations:'disabled'});
      const first=page.getByRole('button',{name:'Dismiss Proof marked ready'});
      const second=page.getByRole('button',{name:'Dismiss Margin check needed'});
      await first.press('Enter');
      assert(await second.evaluate(el=>el===document.activeElement));
      assert.equal(await slip.count(),2);
      await clear.press('Enter');
      assert(await title.evaluate(el=>el===document.activeElement));
      assert.equal(await slip.count(),0);
      assert(await clear.isDisabled());
      assert.deepEqual(await tray.evaluate(el=>el.events.slice(3).map(e=>e.reason)),['dismissed','cleared','cleared']);
      await page.emulateMedia({reducedMotion:'reduce'});
      const literal=await tray.evaluate(el=>el.notify({title:'<i>literal</i>',message:'A < B'}));
      assert.match(await slip.textContent(),/<i>literal<\/i>/);
      assert.equal(await slip.locator('i').count(),0);
      assert.equal(await slip.evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(await tray.evaluate((el,id)=>el.dismiss(id),literal),true);
      const timed=await tray.evaluate(el=>el.notify({title:'Timed notice',duration:1050}));
      const timedDismiss=page.getByRole('button',{name:'Dismiss Timed notice'});
      await timedDismiss.focus();
      assert(await slip.getAttribute('data-paused')!==null);
      if(width===930) await slip.hover();
      await wait(1130);
      assert.equal(await slip.count(),1);
      await page.locator('[data-toast-kind=info]').focus();
      if(width===930) {
        await wait(1130);
        assert.equal(await slip.count(),1,'hover still pauses after focus leaves');
        await page.mouse.move(1,1);
      }
      await slip.waitFor({state:'detached',timeout:2200});
      const last=await tray.evaluate(el=>el.events.at(-1));
      assert.equal(last.id,timed);
      assert.equal(last.reason,'timeout');
      assert(await page.locator('[data-toast-kind=info]').evaluate(el=>el===document.activeElement));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Ink Toast: 930/390/320, keyboard/touch, severity queue, dismiss/focus, timer hover+focus, text escaping, reduced motion and art passed.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
