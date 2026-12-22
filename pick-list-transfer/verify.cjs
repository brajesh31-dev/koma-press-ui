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
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
    for(const width of [930,390,320]){
      const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-pick-list-transfer');
      const available=widget.getByRole('group',{name:/Available/});
      const chosen=widget.getByRole('group',{name:/Chosen/});
      const move=widget.getByRole('button',{name:'Move selected to chosen'});
      const back=widget.getByRole('button',{name:'Return selected'});
      const clear=widget.getByRole('button',{name:'Clear chosen'});
      const formData=()=>page.locator('form').evaluate(form=>new FormData(form).getAll('proof'));
      const ids=pane=>pane.getByRole('checkbox').evaluateAll(items=>items.map(input=>input.value));
      await widget.evaluate(el=>{el.events=[];el.addEventListener('koma-pick-change',ev=>el.events.push(ev.detail));});
      assert.deepEqual(await formData(),['chapter']);
      assert(await move.isDisabled());
      assert(await back.isDisabled());
      assert(!(await clear.isDisabled()));
      assert.equal(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth;}),1350);
      const map=available.getByRole('checkbox',{name:/Foldout map/});
      const cover=available.getByRole('checkbox',{name:/Cover plate/});
      const toggle=async control=>width<500 ? control.tap() : control.press('Space');
      await toggle(map);
      await toggle(cover);
      assert.deepEqual(await formData(),['chapter']);
      assert(!(await move.isDisabled()));
      if(width<500)await move.tap();else await move.press('Enter');
      assert.deepEqual(await formData(),['chapter','cover','foldout']);
      assert.deepEqual(await ids(chosen),['chapter','cover','foldout']);
      assert(await chosen.getByRole('checkbox',{name:/Cover plate/}).evaluate(el=>el===document.activeElement));
      assert(await move.isDisabled());
      await page.emulateMedia({reducedMotion:'reduce'});
      await toggle(chosen.getByRole('checkbox',{name:/Cover plate/}));
      await toggle(chosen.getByRole('checkbox',{name:/Chapter proof/}));
      await back.press('Enter');
      assert.deepEqual(await formData(),['foldout']);
      assert.deepEqual(await ids(available),['cover','chapter','errata','colophon']);
      assert.equal(await available.locator('[data-transfer=back]').first().evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(await widget.getByRole('status').textContent(),'2 proofs returned to available.');
      assert.deepEqual(await widget.evaluate(el=>el.events),[
        {action:'choose',moved:['cover','foldout'],values:['chapter','cover','foldout']},
        {action:'return',moved:['chapter','cover'],values:['foldout']}
      ]);
      await page.getByRole('button',{name:'Preview pick list'}).click();
      assert.equal(await page.locator('output span').textContent(),'["foldout"]');
      if(width===930 && process.env.SCREENSHOT) await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await clear.press('Enter');
      assert.deepEqual(await formData(),[]);
      assert(await clear.isDisabled());
      assert(await available.getByRole('checkbox',{name:/Foldout map/}).evaluate(el=>el===document.activeElement));
      await page.getByRole('button',{name:'Reset sample'}).click();
      assert.deepEqual(await formData(),['chapter']);
      assert.equal(await page.locator('output span').textContent(),'No preview yet.');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await widget.evaluate(el=>el.configure([{value:'<item> & 1',label:'<b>Literal</b>'}],['<item> & 1']));
      assert.deepEqual(await formData(),['<item> & 1']);
      assert(await chosen.getByRole('checkbox',{name:'<b>Literal</b>'}).count());
      assert.equal(await chosen.locator('b').count(),0);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Pick List Transfer: 930/390/320, keyboard/touch, transfer/reversal and order, focus, real FormData, clear/reset, reduced motion, escaping and art passed.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
