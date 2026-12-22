const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const art=process.env.SKIP_ART_CHECK!=='1';
  if(art)await fs.access(path.join(__dirname,'ledger-ruling-table.webp'));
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
      const ctx=await browser.newContext({viewport:{width,height:830},hasTouch:width<500,isMobile:width<500});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-ledger-widths');
      const first=widget.getByRole('separator',{name:'Resize Proof title'});
      const input=widget.getByRole('spinbutton',{name:'Proof title'});
      const undo=widget.getByRole('button',{name:'Undo width'});
      const reset=widget.getByRole('button',{name:'Reset widths'});
      const stage=widget.getByRole('region',{name:'Scrollable issue ledger'});
      const orig=await widget.locator('tbody tr').allTextContents();
      const applied=async expected=>{
        assert.deepEqual(await widget.locator('thead th').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().width)),expected);
        assert.equal(await widget.locator('table').evaluate(el=>el.getBoundingClientRect().width),expected.reduce((a,b)=>a+b));
        assert.deepEqual(await widget.evaluate(el=>Object.values(el.widths)),expected);
      };
      const activate=async button=>width<500?button.tap():button.press('Enter');
      assert(await undo.isDisabled());
      await applied([188,150,162]);
      if(art) assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      await widget.evaluate(el=>{el.events=[];el.addEventListener('koma-ledger-widths-change',event=>el.events.push(event.detail));});
      await first.scrollIntoViewIfNeeded();
      const c=await ctx.newCDPSession(page);
      const touch=async(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchStart'||type==='touchMove'?[{x,y,id:1}]:[]});
      const drag=async(delta,cancel)=>{
        const box=await first.boundingBox();
        const x=box.x+box.width/2,y=box.y+box.height/2;
        if(width<500){
          await touch('touchStart',x,y);
          await touch('touchMove',x+delta,y);
          assert(await widget.getAttribute('data-resizing')!==null);
          await touch(cancel?'touchCancel':'touchEnd');
        }else{
          await page.mouse.move(x,y);
          await page.mouse.down();
          await page.mouse.move(x+delta,y,{steps:3});
          assert(await widget.getAttribute('data-resizing')!==null);
          if(cancel)await page.keyboard.press('Escape');
          await page.mouse.up();
        }
      };
      await drag(27,false);
      await applied([215,150,162]);
      assert.equal(await first.getAttribute('aria-valuenow'),'215');
      await drag(-19,true);
      await applied([215,150,162]);
      assert.equal(await widget.locator('[role=status]').textContent(),'Resize canceled.');
      assert.equal(await widget.evaluate(el=>el.events.length),1);
      await first.press('Shift+ArrowRight');
      await applied([239,150,162]);
      await first.press('End');
      await applied([315,150,162]);
      await first.press('ArrowRight');
      await applied([315,150,162]);
      await activate(undo);
      await applied([239,150,162]);
      await input.fill('156');
      await input.press('Tab');
      await applied([156,150,162]);
      await input.fill('99');
      await input.press('Tab');
      await applied([156,150,162]);
      assert.match(await widget.locator('[role=status]').textContent(),/125 to 315/);
      await activate(reset);
      await applied([188,150,162]);
      assert(await undo.isDisabled());
      assert.deepEqual(await widget.locator('tbody tr').allTextContents(),orig);
      if(width<500)assert(await stage.evaluate(el=>el.scrollWidth>el.clientWidth));
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await widget.locator('thead th').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      if(art&&width===930&&process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await ctx.close();
    }
    console.log('Ledger Widths: 930/390/320, physical table widths, native pointer/touch drag and cancellation, bounds, keyboard/numeric, undo/reset, fixed content and inner scroll passed.');
    console.log(art?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
