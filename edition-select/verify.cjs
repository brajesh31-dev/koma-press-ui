const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs'),http=require('node:http'),{basename,extname,join}=require('node:path');

(async()=>{
  const server=http.createServer((req,res)=>{
    const file=basename(new URL(req.url,'http://localhost').pathname)||'index.html';
    const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}[extname(file)];
    if(!mime){res.writeHead(404).end();return;}
    fs.readFile(join(__dirname,file),(error,body)=>{
      if(error)res.writeHead(404).end();
      else res.writeHead(200,{'Content-Type':mime}).end(body);
    });
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox']:[]});
    for(const width of [930,390,320]){
      const context=await browser.newContext({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500,reducedMotion:width===320?'reduce':'no-preference'});
      const page=await context.newPage(),errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      await page.evaluate(()=>customElements.whenDefined('koma-edition-select'));
      const picker=page.locator('koma-edition-select'),river=page.getByRole('radio',{name:/River/}),glass=page.getByRole('radio',{name:/Glasshouse/}),archive=page.getByRole('radio',{name:/Archive/});
      const form=page.locator('form');
      await picker.evaluate(e=>{e.events=[];e.addEventListener('koma-edition',event=>e.events.push(event.detail));});
      const validate=async (id,title)=>{
        assert.equal(await picker.evaluate(e=>e.value),id);
        assert.equal(await form.evaluate(e=>new FormData(e).get('edition')),id);
        await page.waitForFunction(expected=>document.querySelector('output').textContent===expected,title);
        assert.equal(await page.locator('output').textContent(),title);
        assert.equal(await page.locator('input:checked').count(),1);
      };
      await validate('river','River');
      assert(await archive.isDisabled());
      const card=name=>page.locator('label').filter({has:name});
      if(width<500)await card(glass).tap();else await card(glass).click();
      await validate('glasshouse','Glasshouse');
      if(width<500)await card(archive).tap({force:true});else await card(archive).click({force:true});
      await validate('glasshouse','Glasshouse');
      await glass.focus();await glass.press('ArrowRight');
      await validate('river','River');
      assert(await river.evaluate(e=>e===document.activeElement));
      await river.press('ArrowLeft');await validate('glasshouse','Glasshouse');
      await page.getByRole('button',{name:'Reset choice'}).click();
      await validate('river','River');
      assert.deepEqual(await picker.evaluate(e=>e.events),[
        {name:'edition',value:'glasshouse'}, {name:'edition',value:'river'}, {name:'edition',value:'glasshouse'}
      ]);
      assert.equal(await picker.evaluate(e=>e.select('archive')),false);
      assert.equal(await picker.evaluate(e=>e.select('nonexistent')),false);
      assert.equal(await picker.evaluate(e=>e.select('glasshouse')),true);
      await validate('glasshouse','Glasshouse');
      assert.equal(await picker.evaluate(e=>e.events.length),3);
      await form.evaluate(e=>e.reset());
      await validate('river','River');
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await page.locator('.edition-stamp').first().evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      assert(await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(e=>e.decode()));return imgs.every(e=>e.naturalWidth>=450&&e.naturalHeight===1024);}));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      assert.deepEqual(errors,[]);
      if(width===930&&process.env.EDITION_SCREENSHOT)await page.screenshot({path:process.env.EDITION_SCREENSHOT,fullPage:true});
      await context.close();
    }
    console.log('Edition Select passed: named radios, keyboard, mobile tap, disabled, reset, FormData, events, artwork and reduced motion at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
