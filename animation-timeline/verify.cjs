const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const art=process.env.SKIP_ART_CHECK!=='1';
  if(art)await fs.access(path.join(__dirname,'platform-gate-reveal.webp'));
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
      const ctx=await browser.newContext({viewport:{width,height:830},hasTouch:width<500,isMobile:width<500,reducedMotion:'reduce'});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-animation-timeline');
      const slider=page.getByRole('slider',{name:'Animation position'});
      const play=widget.locator('[data-play]');
      const status=widget.locator('.koma-timeline-status');
      const panel=widget.locator('.koma-timeline-panel');
      const caption=widget.locator('.koma-timeline-caption');
      const activate=async button=>width<500?button.tap():button.press('Enter');
      const time=()=>widget.evaluate(el=>el.currentTime);
      const clocks=()=>widget.evaluate(el=>el.getAnimations({subtree:true}).map(a=>a.currentTime));
      assert.equal(await time(),0);
      assert.equal(await widget.evaluate(el=>el.playing),false);
      assert.deepEqual(await clocks(),[0,0,0]);
      assert.match(await panel.evaluate(el=>getComputedStyle(el).clipPath),/100%/);
      assert.equal(await caption.evaluate(el=>getComputedStyle(el).opacity),'0');
      if(art)assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      await slider.press('ArrowRight');
      assert.equal(await time(),100);
      assert.deepEqual(await clocks(),[100,100,100]);
      await activate(page.getByRole('button',{name:/Ink reveal/}));
      assert.equal(await time(),800);
      const cut=await panel.evaluate(el=>getComputedStyle(el).clipPath);
      assert.notEqual(cut,'inset(0px 100% 0px 0px)');
      assert.match(await slider.getAttribute('aria-valuetext'),/^0\.800 s/);
      await activate(play);
      await page.waitForFunction(()=>document.querySelector('koma-animation-timeline').currentTime>880);
      await activate(play);
      const at=await time();
      assert(at>880 && at<4400);
      assert.equal(await play.textContent(),'Play');
      assert.match(await status.textContent(),/^Paused/);
      await page.waitForTimeout(130);
      assert.equal(await time(),at);
      assert((await clocks()).every(c=>Math.abs(c-at)<=.5));
      await activate(play);
      await page.waitForFunction(n=>document.querySelector('koma-animation-timeline').currentTime>n+70,at);
      if(width<500){
        const rect=await slider.boundingBox();
        await slider.tap({position:{x:rect.width*.67,y:rect.height/2}});
      }else{
        await slider.press('PageDown');
      }
      assert.equal(await widget.evaluate(el=>el.playing),false);
      assert((await time())>=0 && (await time())<4400);
      await slider.press('End');
      assert.equal(await time(),4400);
      assert.equal(await play.textContent(),'Replay');
      assert.deepEqual(await clocks(),[4400,4400,4400]);
      assert.equal(await caption.evaluate(el=>getComputedStyle(el).opacity),'1');
      await activate(play);
      assert.equal(await play.textContent(),'Pause');
      assert((await time())<1000);
      await widget.evaluate(el=>{el.seek(4280);el.play();});
      await page.waitForFunction(()=>document.querySelector('.koma-timeline-status').textContent==='Animation finished.');
      assert.equal(await time(),4400);
      assert.equal(await play.textContent(),'Replay');
      await activate(page.getByRole('button',{name:'Reset timeline'}));
      assert.equal(await time(),0);
      assert.equal(await play.textContent(),'Play');
      assert.equal(await widget.evaluate(el=>el.playing),false);
      assert.deepEqual(await clocks(),[0,0,0]);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      if(art&&width===930&&process.env.SCREENSHOT){
        await slider.press('End');
        await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      }
      await ctx.close();
    }
    console.log('Animation Timeline: 930/390/320, three real Web Animation tracks and styles, paused in reduced motion, scrub, touch, keyboard, play/pause/resume, natural end/replay and reset passed.');
    console.log(art?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
