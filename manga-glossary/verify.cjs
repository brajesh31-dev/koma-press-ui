const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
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
  const base='http://127.0.0.1:'+server.address().port;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:830},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const glossary=page.locator('koma-manga-glossary');
      const input=glossary.getByRole('searchbox',{name:'Find a print term'});
      const status=glossary.getByRole('status');
      const clear=glossary.getByRole('button',{name:'Clear'});
      const alphabet=glossary.getByRole('navigation',{name:'Jump to a letter'});
      assert.equal(await status.textContent(),'16 entries in this glossary');
      assert.equal(await glossary.locator('dl > div:not([hidden])').count(),16);
      assert(await clear.isDisabled());
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),780);
      if(width===930 && process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await input.fill('CaFE');
      assert.equal(await status.textContent(),'1 entry found');
      assert.equal(await glossary.locator('section:visible dt:visible').allTextContents().then(x=>x.join(',')),'Café proof');
      assert.deepEqual(await alphabet.getByRole('link').allTextContents(),['C']);
      await input.fill('paper pressure');
      assert.equal(await status.textContent(),'1 entry found');
      assert.equal(await glossary.locator('dt:visible').textContent(),'Impression');
      await input.fill('missing impossible phrase');
      assert.equal(await status.textContent(),'0 entries found');
      assert.equal(await alphabet.isVisible(),false);
      assert(await glossary.getByText(/No matching terms/).isVisible());
      if(width<500)await clear.tap();else await clear.press('Enter');
      assert.equal(await input.inputValue(),'');
      assert(await input.evaluate(el=>el===document.activeElement));
      assert.equal(await status.textContent(),'16 entries in this glossary');
      await input.fill('Halftone');
      await input.press('Escape');
      assert.equal(await status.textContent(),'16 entries in this glossary');
      await page.emulateMedia({reducedMotion:'reduce'});
      const s=alphabet.getByRole('link',{name:'S',exact:true});
      if(width<500)await s.tap();else await s.press('Enter');
      await page.waitForURL(url=>url.hash==='#lexicon-s');
      await page.waitForFunction(()=>document.activeElement===document.querySelector('#lexicon-s h2'));
      assert.equal(await page.locator('#lexicon-s h2').evaluate(el=>getComputedStyle(el).animationName),'none');
      assert(await page.getByRole('region',{name:'Print terms'}).evaluate(el=>el.scrollTop>0));
      assert.deepEqual(await page.locator('#lexicon-s dl dt').allTextContents(),['Screen tone','Spot ink']);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    const fallback=await browser.newContext({javaScriptEnabled:false});
    const plain=await fallback.newPage();
    await plain.goto(base);
    assert.equal(await plain.getByRole('search').isVisible(),false);
    assert.equal(await plain.locator('dl dt').count(),16);
    await plain.getByRole('link',{name:'T',exact:true}).click();
    await plain.waitForURL(url=>url.hash==='#lexicon-t');
    await fallback.close();
    console.log('Manga Glossary: 930/390/320, true term and definition filtering, accents, empty/reset, keyboard/touch, alphabet fragments/focus, fallback, reduced motion and art passed.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
