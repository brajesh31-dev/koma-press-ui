const assert = require('node:assert/strict');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};

(async()=>{
  const server = http.createServer(async(req,res)=>{
    const name = new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(400).end();return;}
    try{
      const bytes=await fs.readFile(path.join(__dirname,name));
      res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'}).end(bytes);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  const base='http://127.0.0.1:'+server.address().port;
  try {
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const tr=page.locator('koma-trail-breadcrumb');
      await tr.locator('[data-trail-layout]').waitFor();
      const nav=tr.getByRole('navigation',{name:'Print house breadcrumb'});
      const direct=nav.locator(':scope > ol > li > a:visible');
      const menu=nav.locator('.koma-trail-fold-list');
      assert.equal(await nav.locator('[aria-current]').count(),1);
      assert.equal(await nav.locator('[aria-current]').textContent(),'Margin Notes');
      assert.equal(await page.locator('section:visible h2').textContent(),'Margin Notes');
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1450);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await nav.locator('a').count(),5);
      assert.equal(await tr.evaluate(el=>el.setCurrent('#does-not-exist')),false);
      assert.equal(await nav.locator('[aria-current]').textContent(),'Margin Notes');
      if(width===930){
        assert.equal(await direct.count(),5);
        if(process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
        const hall=nav.getByRole('link',{name:'Print Hall'});
        await hall.focus();
        await page.setViewportSize({width:505,height:850});
        const fold=nav.getByRole('button',{name:'Show intermediate locations'});
        await fold.waitFor();
        assert(await fold.evaluate(el=>el===document.activeElement));
        assert.equal(await direct.count(),3);
        await page.setViewportSize({width,height:850});
        await fold.waitFor({state:'detached'});
        assert.equal(await direct.count(),5);
        assert(await nav.getByRole('link',{name:'Margin Notes'}).evaluate(el=>el===document.activeElement));
        await hall.click();
      }else{
        assert.equal(await direct.count(),3);
        const fold=nav.locator('button');
        assert.equal(await fold.getAttribute('aria-expanded'),'false');
        await fold.press('ArrowDown');
        assert.equal(await fold.getAttribute('aria-expanded'),'true');
        assert(await menu.getByRole('link',{name:'Print Hall'}).evaluate(el=>el===document.activeElement));
        await menu.getByRole('link',{name:'Print Hall'}).press('Escape');
        assert.equal(await fold.getAttribute('aria-expanded'),'false');
        assert(await fold.evaluate(el=>el===document.activeElement));
        await page.emulateMedia({reducedMotion:'reduce'});
        await fold.tap();
        assert.equal(await menu.evaluate(el=>getComputedStyle(el).animationName),'none');
        if(width===390 && process.env.PHONE_SCREENSHOT) await page.screenshot({path:process.env.PHONE_SCREENSHOT,fullPage:true});
        await page.locator('.koma-trail-mast').tap();
        assert.equal(await fold.getAttribute('aria-expanded'),'false');
        await fold.tap();
        await menu.getByRole('link',{name:'Print Hall'}).tap();
      }
      await page.waitForURL(url=>url.hash==='#print-hall');
      await page.getByRole('heading',{name:'Print Hall',exact:true}).waitFor();
      assert.equal(await nav.locator('[aria-current]').textContent(),'Print Hall');
      assert.equal(await nav.locator('[aria-current]').getAttribute('aria-current'),'location');
      assert.equal(await direct.count(),2);
      assert(await page.getByRole('heading',{name:'Print Hall',exact:true}).evaluate(el=>el===document.activeElement));
      await page.getByRole('link',{name:/Continue to Archive/}).click();
      await page.waitForURL(url=>url.hash==='#archive');
      await page.getByRole('heading',{name:'Archive',exact:true}).waitFor();
      assert.equal(await nav.locator('[aria-current]').textContent(),'Archive');
      await page.goBack();
      await page.getByRole('heading',{name:'Print Hall',exact:true}).waitFor();
      assert.equal(await nav.locator('[aria-current]').textContent(),'Print Hall');
      await page.goto(base+'/#issue-four');
      await page.getByRole('heading',{name:'Issue 04',exact:true}).waitFor();
      assert.equal(await nav.locator('[aria-current]').textContent(),'Issue 04');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Trail Breadcrumb: 930/390/320, semantic path, responsive disclosure, keyboard/touch, Escape/focus, real fragments, Back, reduced motion, artwork passed.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
