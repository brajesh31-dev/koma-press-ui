const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const checkArt=process.env.SKIP_ART_CHECK!=='1';
  if(checkArt) await fs.access(path.join(__dirname,'crop-table.webp'));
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
  try {
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const range=page.getByRole('slider',{name:'Custom width'});
      const frame=page.locator('.proof-page');
      const stage=page.getByRole('region',{name:'Viewport proof'});
      const layout=page.locator('.proof-layout');
      const status=page.locator('output');
      const selected=page.locator('.presets button[aria-pressed=true]');
      const cols=()=>layout.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length);
      const applied=async n=>{
        assert.equal(await range.inputValue(),String(n));
        assert.equal(await frame.evaluate(el=>el.getBoundingClientRect().width),n);
        assert.equal(await status.textContent(),n+' px');
        assert.equal(await page.locator('form').evaluate(el=>new FormData(el).get('width')),String(n));
        assert.equal(await page.evaluate(()=>innerWidth),width);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      };
      if(checkArt) assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      await applied(390);
      assert.equal(await cols(),1);
      const narrow=page.getByRole('button',{name:'320 px'});
      if(width<500)await narrow.tap();else await narrow.press('Enter');
      await applied(320);
      assert.equal(await selected.textContent(),'320 px');
      const wide=page.getByRole('button',{name:'768 px'});
      if(width<500)await wide.tap();else await wide.press('Space');
      await applied(768);
      assert.equal(await cols(),2);
      assert.equal(await selected.textContent(),'768 px');
      if(width<500){
        assert(await stage.evaluate(el=>el.scrollWidth>el.clientWidth));
        await stage.press('ArrowRight');
        await page.waitForFunction(()=>document.querySelector('.proof-stage').scrollLeft>0);
      }
      await range.press('ArrowRight');
      await applied(769);
      assert.equal(await selected.count(),0);
      await range.press('Home');
      await applied(280);
      assert.equal(await cols(),1);
      await range.press('End');
      await applied(960);
      assert.equal(await cols(),2);
      assert(await stage.evaluate(el=>el.scrollWidth>el.clientWidth));
      await page.emulateMedia({reducedMotion:'reduce'});
      const reset=page.getByRole('button',{name:'Reset'});
      if(width<500)await reset.tap();else await reset.press('Enter');
      await applied(390);
      assert.equal(await cols(),1);
      assert.equal(await selected.textContent(),'390 px');
      assert.equal(await frame.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.deepEqual(errors,[]);
      if(checkArt && width===930 && process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await ctx.close();
    }
    console.log('Viewport Proof: 930/390/320, presets, actual border-box widths, container layout, unchanged viewport, internal keyboard scroll, custom slider, FormData, reset, touch and reduced motion passed.');
    console.log(checkArt?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
