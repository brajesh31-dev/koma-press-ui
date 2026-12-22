const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const art=process.env.SKIP_ART_CHECK!=='1';
  if(art)await fs.access(path.join(__dirname,'caption-viewing-desk.webp'));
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
      const ctx=await browser.newContext({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500,acceptDownloads:true});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-subtitle-cue-sheet');
      const list=widget.getByRole('list',{name:'Timed captions'});
      const preview=widget.locator('.koma-cue-caption');
      const slider=widget.getByRole('slider',{name:'Preview time'});
      const text=widget.getByRole('textbox',{name:'Caption'});
      const start=widget.getByRole('spinbutton',{name:'Start (s)'});
      const end=widget.getByRole('spinbutton',{name:'End (s)'});
      const status=widget.locator('[role=status]');
      const add=widget.getByRole('button',{name:'Add cue'});
      const click=async button=>width<500?button.tap():button.press('Enter');
      assert.equal(await list.getByRole('listitem').count(),3);
      assert.equal(await preview.textContent(),'First proof. Dawn shift.');
      if(art)assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      await slider.press('End');
      assert.equal(await slider.getAttribute('aria-valuetext'),'00:00:12.000');
      assert.equal(await preview.textContent(),'No caption at this time.');
      await click(widget.getByRole('button',{name:'Preview cue at 00:00:02.800'}));
      assert.equal(await preview.textContent(),'Keep the gutter clear.');
      assert.equal(await list.locator('[aria-current=true] p').textContent(),'Keep the gutter clear.');
      await widget.evaluate(el=>el.setTime(5800));
      assert.equal(await preview.textContent(),'No caption at this time.');
      await start.fill('2.3');
      await end.fill('2.7');
      await text.fill('Overlapping');
      await click(add);
      assert.equal(await status.textContent(),'This timing overlaps another cue.');
      assert.equal(await list.getByRole('listitem').count(),3);
      await start.fill('2.400');
      await end.fill('2.800');
      const literal='A < B & C\n\nThen --> next';
      await text.fill(literal);
      await click(add);
      assert.equal(await status.textContent(),'Cue added.');
      assert.equal(await preview.textContent(),literal);
      assert.equal(await list.getByRole('listitem').count(),4);
      assert.deepEqual(await widget.evaluate(el=>el.cues.map(c=>c.start)),[0,2400,2800,6400]);
      const edit=widget.getByRole('button',{name:'Edit cue at 00:00:02.400'});
      await click(edit);
      assert.equal(await text.inputValue(),literal);
      await text.fill('not stored');
      await click(widget.getByRole('button',{name:'Cancel edit'}));
      assert.equal(await list.locator('[aria-current=true] p').textContent(),literal);
      await click(edit);
      await text.fill(literal+'!');
      await click(widget.getByRole('button',{name:'Save cue'}));
      assert.equal(await status.textContent(),'Cue updated.');
      assert.equal(await preview.textContent(),literal+'!');
      const exportButton=widget.getByRole('button',{name:'Download WebVTT'});
      const [download]=await Promise.all([page.waitForEvent('download'),click(exportButton)]);
      assert.equal(download.suggestedFilename(),'koma-captions.vtt');
      const file=await fs.readFile(await download.path(),'utf8');
      assert.equal(file,await widget.evaluate(el=>el.exportVtt()));
      assert.match(file,/^WEBVTT\n\n/);
      assert.match(file,/00:00:02\.400 --> 00:00:02\.800\nA &lt; B &amp; C\n&nbsp;\nThen --&gt; next!/);
      await click(widget.getByRole('button',{name:'Remove cue at 00:00:02.400'}));
      assert.equal(await status.textContent(),'Cue removed.');
      assert(await widget.getByRole('button',{name:'Remove cue at 00:00:02.800'}).evaluate(el=>el===document.activeElement));
      assert.equal(await preview.textContent(),'No caption at this time.');
      await click(widget.getByRole('button',{name:'Reset sample'}));
      assert.equal(await preview.textContent(),'First proof. Dawn shift.');
      assert.deepEqual(await widget.evaluate(el=>el.cues.map(c=>c.start)),[0,2800,6400]);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await preview.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      await ctx.close();
    }
    console.log('Subtitle Cue Sheet: 930/390/320, keyboard/touch, exact boundary/gap, sorted adjacent timing, overlap rejection, edit/cancel/delete/focus/reset, real escaped WebVTT download, reduced motion passed.');
    console.log(art?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
