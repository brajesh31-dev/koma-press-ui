const assert = require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const server=http.createServer(async(req,res)=>{
    const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
    if(!/^[a-z0-9.-]+$/i.test(name)){res.writeHead(400).end();return;}
    try{
      const data=await fs.readFile(path.join(__dirname,name));
      res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'}).end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:830},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-ink-tag-input');
      const field=page.getByRole('textbox',{name:'Filing labels'});
      const tags=()=>widget.evaluate(el=>el.tags);
      const formData=()=>page.locator('form').evaluate(f=>new FormData(f).getAll('tag'));
      await widget.evaluate(el=>{el.events=[];el.addEventListener('koma-tags-change',ev=>el.events.push(ev.detail));});
      assert.deepEqual(await formData(),['Printer’s Proof','Issue 04']);
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1320);
      await field.fill('   Cafe\u0301   stock  ');
      await field.press('Enter');
      assert.deepEqual(await tags(),['Printer’s Proof','Issue 04','Café stock']);
      await field.fill('CAFÉ    STOCK');
      await field.press('Enter');
      assert.equal(await field.inputValue(),'CAFÉ    STOCK');
      assert.match(await widget.getByRole('status').textContent(),/already filed/);
      assert.equal(await field.getAttribute('aria-invalid'),'true');
      await field.fill('abcdefghijklmnopqrstuvwxy');
      await field.press('Enter');
      assert.match(await widget.getByRole('status').textContent(),/24 characters/);
      await field.fill('<b>literal</b>');
      await field.press(',');
      assert.equal(await widget.locator('.ink-tag-chip b').count(),0);
      assert.equal((await formData()).at(-1),'<b>literal</b>');
      await field.fill('Front matter');
      const add=widget.getByRole('button',{name:'File label'});
      if(width<500)await add.tap();else await add.click();
      assert(await field.evaluate(el=>el===document.activeElement));
      await field.fill('');
      await field.press('Backspace');
      assert.equal((await tags()).at(-1),'<b>literal</b>');
      assert.equal(await widget.evaluate(el=>el.events.length),4);
      const first=widget.getByRole('button',{name:'Remove Printer’s Proof'});
      await first.press('Enter');
      assert(await widget.getByRole('button',{name:'Remove Issue 04'}).evaluate(el=>el===document.activeElement));
      await page.emulateMedia({reducedMotion:'reduce'});
      await field.fill('Ink & Wash');
      await field.press('Enter');
      assert.equal(await widget.locator('.ink-tag-new').last().evaluate(el=>getComputedStyle(el).animationName),'none');
      assert(await widget.evaluate(el=>el.add('Cover study')));
      assert(await widget.evaluate(el=>el.add('Paper sample')));
      assert.equal(await widget.evaluate(el=>el.add('Overflow')),false);
      assert.match(await widget.getByRole('status').textContent(),/case is full/);
      const values=await tags();
      assert.deepEqual(await formData(),values);
      await page.getByRole('button',{name:'Preview form data'}).click();
      assert.equal(await page.locator('output span').textContent(),JSON.stringify(values));
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      if(width===930 && process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await widget.getByRole('button',{name:'Clear tags'}).click();
      assert.deepEqual(await formData(),[]);
      assert(await field.evaluate(el=>el===document.activeElement));
      await page.getByRole('button',{name:'Reset sample'}).click();
      assert.deepEqual(await formData(),['Printer’s Proof','Issue 04']);
      assert.equal(await page.locator('output span').textContent(),'No preview yet.');
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Ink Tag Input: 930/390/320, keyboard/touch, NFC, duplicates, bounds, Backspace, focus, actual repeated FormData, reset, art and reduced motion passed.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
