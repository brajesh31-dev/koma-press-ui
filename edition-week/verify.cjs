const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const art=process.env.SKIP_ART_CHECK!=='1';
  if(art)await fs.access(path.join(__dirname,'weekly-imposition.webp'));
  const server=http.createServer(async(req,res)=>{
    const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(400).end();return;}
    try{
      const bytes=await fs.readFile(path.join(__dirname,name));
      res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'}).end(bytes);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const [width,timezoneId] of [[930,'UTC'],[390,'America/Los_Angeles'],[320,'Asia/Tokyo']]){
      const ctx=await browser.newContext({viewport:{width,height:820},timezoneId,hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-edition-week');
      const year=page.getByRole('spinbutton',{name:'Week-year'});
      const number=page.getByRole('spinbutton',{name:'Week number'});
      const next=page.getByRole('button',{name:'Next week'});
      const prev=page.getByRole('button',{name:'Previous week'});
      const status=page.locator('.edition-week-error');
      const dates=()=>widget.locator('time').evaluateAll(nodes=>nodes.map(node=>node.dateTime));
      const data=()=>page.locator('form').evaluate(form=>new FormData(form).getAll('editionWeek'));
      const activate=async button=>width<500?button.tap():button.press('Enter');
      const boundary=['2020-12-28','2020-12-29','2020-12-30','2020-12-31','2021-01-01','2021-01-02','2021-01-03'];
      assert.deepEqual(await dates(),boundary);
      assert.deepEqual(await data(),['2020-W53']);
      assert.equal(await number.getAttribute('max'),'53');
      if(art)assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      await widget.evaluate(el=>{el.events=[];el.addEventListener('koma-edition-week-change',event=>el.events.push(event.detail));});
      await activate(next);
      assert.equal(await year.inputValue(),'2021');
      assert.equal(await number.inputValue(),'1');
      assert.equal(await number.getAttribute('max'),'52');
      assert.deepEqual(await data(),['2021-W01']);
      assert.equal((await dates())[0],'2021-01-04');
      assert.equal((await dates()).at(-1),'2021-01-10');
      await activate(prev);
      assert.deepEqual(await dates(),boundary);
      await year.fill('2021');
      assert.equal(await number.getAttribute('aria-invalid'),'true');
      assert.match(await status.textContent(),/2021 has 52 ISO weeks/);
      assert.deepEqual(await data(),['2020-W53']);
      assert(await next.isDisabled());
      await activate(page.getByRole('button',{name:'Preview week value'}));
      assert.equal(await page.locator('.edition-week-form-output span').textContent(),'No preview yet.');
      await number.fill('2');
      await number.press('ArrowUp');
      assert.deepEqual(await data(),['2021-W03']);
      await activate(page.getByRole('button',{name:'Preview week value'}));
      assert.equal(await page.locator('.edition-week-form-output span').textContent(),'2021-W03');
      await number.fill('1.5');
      assert.equal(await number.getAttribute('aria-invalid'),'true');
      await year.fill('2200');
      assert.equal(await year.getAttribute('aria-invalid'),'true');
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await widget.locator('.edition-week-days li').first().evaluate(el=>getComputedStyle(el).animationName),'none');
      await activate(page.getByRole('button',{name:'Reset edition'}));
      assert.deepEqual(await dates(),boundary);
      assert.deepEqual(await data(),['2020-W53']);
      const events=await widget.evaluate(el=>el.events.map(event=>[event.source,event.value]));
      assert.deepEqual(events,[['next','2021-W01'],['previous','2020-W53'],['input','2021-W02'],['input','2021-W03']]);
      const checked=await widget.evaluate(async el=>{
        const mod=await import('/edition-week.js');
        el.value='2014-W01';
        const parsed=el.dates;
        try{el.value='2014-W53';}catch{}
        return {parsed,value:el.value,w2026:mod.isoWeeksInYear(2026),w2100:mod.isoWeeksInYear(2100)};
      });
      assert.deepEqual(checked,{parsed:['2013-12-30','2013-12-31','2014-01-01','2014-01-02','2014-01-03','2014-01-04','2014-01-05'],value:'2014-W01',w2026:53,w2100:52});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      if(art&&width===930&&process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await ctx.close();
    }
    console.log('Edition Week: 930/390/320 in UTC, America/Los_Angeles and Asia/Tokyo; genuine date bounds, 53-week validity, forward/back year boundary, real FormData, keyboard/touch/reset and reduced motion passed.');
    console.log(art?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
