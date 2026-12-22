const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};
(async()=>{
  const art=process.env.SKIP_ART_CHECK!=='1';
  if(art)await fs.access(path.join(__dirname,'binder-label-press.webp'));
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
      const ctx=await browser.newContext({viewport:{width,height:820},hasTouch:width<500,isMobile:width<500,acceptDownloads:true});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget=page.locator('koma-export-filename');
      const base=page.getByRole('textbox',{name:'Filename base'});
      const extension=page.getByRole('combobox',{name:'Extension'});
      const value=page.locator('.export-filename-value');
      const error=page.locator('.export-filename-error');
      const download=page.getByRole('button',{name:'Download local proof'});
      const undo=page.getByRole('button',{name:'Undo edit'});
      const reset=page.getByRole('button',{name:'Reset label'});
      const activate=async button=>width<500?button.tap():button.press('Enter');
      assert.equal(await value.textContent(),'koma-proof.txt');
      assert(await undo.isDisabled());
      if(art)assert(await page.locator('img').evaluate(async el=>{await el.decode();return el.naturalWidth>400;}));
      for(const [draft,phrase] of [['../outside','period'],['nested/file','path'],['COM¹.notes','reserved'],['CONOUT$','reserved'],['trailing ','spaces'],['red\u202eslip','control'],['é'.repeat(131),'255']]){
        await base.fill(draft);
        assert.match(await error.textContent(),new RegExp(phrase,'i'));
        assert.equal(await base.getAttribute('aria-invalid'),'true');
        assert(await download.isDisabled());
        assert.equal(await widget.evaluate(el=>el.filename),null);
      }
      await activate(undo);
      assert.equal(await value.textContent(),'koma-proof.txt');
      assert(await base.evaluate(el=>el===document.activeElement));
      await base.fill('Cafe\u0301 proof.v2');
      assert.equal(await value.textContent(),'Café proof.v2.txt');
      assert.equal(await base.getAttribute('aria-invalid'),'false');
      await base.press('Tab');
      assert.equal(await base.inputValue(),'Café proof.v2');
      await extension.selectOption('json');
      assert.equal(await value.textContent(),'Café proof.v2.json');
      const [file]=await Promise.all([page.waitForEvent('download'),activate(download)]);
      assert.equal(file.suggestedFilename(),'Café proof.v2.json');
      const payload=await fs.readFile(await file.path(),'utf8');
      assert.equal(payload,await widget.locator('pre').textContent());
      assert.deepEqual(JSON.parse(payload),{press:'Koma Press',proof:'085',status:'ready for review'});
      assert.match(await widget.locator('.export-filename-result').textContent(),/^Download requested:/);
      await activate(undo);
      assert.equal(await value.textContent(),'Café proof.v2.txt');
      await activate(undo);
      assert.equal(await value.textContent(),'koma-proof.txt');
      assert(await undo.isDisabled());
      await extension.selectOption('md');
      const [markdown]=await Promise.all([page.waitForEvent('download'),activate(download)]);
      assert.equal(markdown.suggestedFilename(),'koma-proof.md');
      assert.match(await fs.readFile(await markdown.path(),'utf8'),/^# Koma Press/);
      await activate(reset);
      assert.equal(await value.textContent(),'koma-proof.txt');
      assert(await undo.isDisabled());
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(errors,[]);
      if(art&&width===930&&process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
      await ctx.close();
    }
    console.log('Export Filename: 930/390/320, keyboard/touch, NFC, portable validation, separate extension, exact real Blob downloads, undo/reset and responsive layout passed.');
    console.log(art?'Original artwork decoded.':'Artwork verification explicitly skipped; not release-ready.');
  }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
