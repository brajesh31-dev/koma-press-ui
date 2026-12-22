const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const fs=require('node:fs/promises'), http=require('node:http'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const server=http.createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.slice(1)||'index.html';
    if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(400).end();return;}
    try{
      const headers={'Content-Type':mime[path.extname(name)]||'application/octet-stream'};
      if(url.searchParams.has('deny')) headers['Permissions-Policy']='clipboard-write=()';
      const data=await fs.readFile(path.join(__dirname,name));
      res.writeHead(200,headers).end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const context=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:base});
      const page=await context.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const field=page.getByRole('textbox',{name:'Publication reference'});
      const button=page.getByRole('button',{name:'Copy reference'});
      const feedback=page.getByRole('status');
      const original=await field.inputValue();
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1000);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      if(width<500)await button.tap();else await button.press('Enter');
      await page.getByText('Reference copied.',{exact:true}).waitFor();
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),original);
      if(width===930){
        assert(await button.evaluate(el=>el===document.activeElement));
        if(process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true,animations:'disabled'});
      }
      const literal='  Koma — Café <proof>\nSecond line.  ';
      await field.evaluate((el,value)=>el.value=value,literal);
      await page.emulateMedia({reducedMotion:'reduce'});
      await button.press('Enter');
      await page.getByText('Reference copied.',{exact:true}).waitFor();
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),literal);
      assert.equal(await feedback.evaluate(el=>getComputedStyle(el).animationName),'none');
      await page.goto(base+'/?deny=1');
      assert.equal(await page.evaluate(()=>(document.permissionsPolicy || document.featurePolicy).allowsFeature('clipboard-write')),false);
      if(width<500) await button.tap();else await button.press('Enter');
      await page.getByText(/Clipboard unavailable.*selected reference/).waitFor();
      const manual=await field.evaluate(el=>({
        focused:el===document.activeElement,
        selected:el.value.slice(el.selectionStart,el.selectionEnd)
      }));
      assert.deepEqual(manual,{focused:true,selected:original});
      assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),literal);
      assert.equal(await feedback.getAttribute('data-copy-state'),'manual');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await context.close();
    }
    console.log('Reference Copy: 930/390/320, real Clipboard API write/read, policy-denied manual selection, exact text, keyboard/touch, reduced motion and image passed.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
