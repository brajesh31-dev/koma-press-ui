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
  try {
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:810},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const mix=page.locator('koma-ink-color-input');
      const hex=page.getByRole('textbox',{name:'Hex value'});
      const picker=page.getByLabel('Color picker');
      const proof=page.locator('.ink-color-proof');
      const feedback=page.locator('.ink-color-status');
      const submit=page.getByRole('button',{name:'Preview form value'});
      const formData=()=>page.locator('form').evaluate(form=>new FormData(form).getAll('ink'));
      await mix.evaluate(el=>{el.events=[];el.addEventListener('koma-color-change',e=>el.events.push(e.detail));});
      assert.equal(await picker.inputValue(),'#a12d20');
      assert.equal(await hex.inputValue(),'#a12d20');
      assert.deepEqual(await formData(),['#a12d20']);
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1250);
      if(width<500)await hex.tap();else await hex.focus();
      await hex.press('Control+a');
      await hex.pressSequentially('3A6284');
      assert.equal(await picker.inputValue(),'#3a6284');
      assert.equal(await hex.getAttribute('aria-invalid'),'false');
      await hex.press('Tab');
      assert.equal(await hex.inputValue(),'#3a6284');
      assert.deepEqual(await formData(),['#3a6284']);
      assert.equal(await proof.evaluate(el=>el.style.getPropertyValue('--picked-ink')),'#3a6284');
      await hex.fill('#q811ZZ');
      assert.equal(await hex.getAttribute('aria-invalid'),'true');
      assert.match(await feedback.textContent(),/six hex digits/);
      assert(!(await hex.evaluate(el=>el.checkValidity())));
      assert.equal(await picker.inputValue(),'#3a6284');
      if(width<500)await submit.tap();else await submit.press('Enter');
      assert.equal(await page.locator('.ink-color-form-output span').textContent(),'No preview yet.');
      await picker.fill('#27765b');
      assert.equal(await hex.inputValue(),'#27765b');
      assert.equal(await hex.getAttribute('aria-invalid'),'false');
      assert.deepEqual(await formData(),['#27765b']);
      await submit.click();
      assert.equal(await page.locator('.ink-color-form-output span').textContent(),'#27765b');
      assert.deepEqual(await mix.evaluate(el=>el.events),[{value:'#3a6284',source:'text'},{value:'#27765b',source:'picker'}]);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await proof.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await proof.evaluate(el=>getComputedStyle(el).color),'rgb(39, 118, 91)');
      if(width===930 && process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await hex.fill('');
      assert(!(await hex.evaluate(el=>el.checkValidity())));
      await page.getByRole('button',{name:'Reset mix'}).click();
      assert.equal(await picker.inputValue(),'#a12d20');
      assert.equal(await hex.inputValue(),'#a12d20');
      assert.equal(await hex.getAttribute('aria-invalid'),'false');
      assert.deepEqual(await formData(),['#a12d20']);
      const invalid=await mix.evaluate(el=>{
        try {el.value='bad';return false;}catch{return el.value==='#a12d20';}
      });
      assert(invalid);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Ink Color Input: 930/390/320 keyboard/touch, native input and exact hex synchronization, real validation + FormData, reset, reduced motion and art passed.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
