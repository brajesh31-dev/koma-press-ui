const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/issue-actions.js':'text/javascript','/issue-actions.css':'text/css','/kiosk-ticket.webp':'image/webp'};
  const server = http.createServer(async (req,res)=>{
    if (!Object.hasOwn(assets,req.url)) {res.writeHead(404).end();return;}
    try {res.writeHead(200,{'Content-Type':assets[req.url]}).end(await fs.readFile(path.join(__dirname,req.url)));}
    catch {res.writeHead(500).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try {
    browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
    const base = 'http://127.0.0.1:'+server.address().port+'/index.html';

    for(const width of [930,390,320]) {
      const page=await browser.newPage({viewport:{width,height:760},hasTouch:width<500,isMobile:width<500});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const list=page.getByRole('list',{name:'Print issues'});
      const row=title=>list.getByRole('listitem').filter({has:page.getByRole('heading',{name:title,exact:true})});
      const first=row('North Platform'), second=row('Rain Cut'), firstTrigger=first.getByRole('button',{name:/Actions for North Platform/});
      const secondTrigger=second.getByRole('button',{name:/Actions for Rain Cut/});
      const menu=()=>page.getByRole('menu');
      const focused=el=>el.evaluate(node=>node===document.activeElement);
      await list.evaluate(el=>{el.actions=[];el.addEventListener('koma-issue-action',e=>el.actions.push(e.detail.action))});
      assert.equal(await list.locator('li').count(),3);
      assert.equal(await firstTrigger.getAttribute('aria-expanded'),'false');
      assert.equal(await menu().count(),0);
      if(width<500) await firstTrigger.tap();else await firstTrigger.press('Enter');
      const flag=()=>menu().getByRole('menuitemcheckbox',{name:'Flag for proof'});
      const duplicate=()=>menu().getByRole('menuitem',{name:'Duplicate issue'});
      const moveTop=()=>menu().getByRole('menuitem',{name:'Move to top'});
      assert.equal(await menu().count(),1);
      assert(await focused(flag()));
      const box=await menu().boundingBox();
      assert(box.x>=0 && box.x+box.width<=width);
      await flag().press('End');
      assert(await focused(moveTop()));
      assert.equal(await moveTop().getAttribute('aria-disabled'),'true');
      await moveTop().press('Space');
      assert.equal(await menu().count(),1);
      assert.deepEqual(await list.evaluate(el=>el.actions),[]);
      await moveTop().press('Home');
      assert(await focused(flag()));
      await flag().press('Space');
      assert.equal(await menu().count(),0);
      assert(await first.getByText('Proof flagged').isVisible());
      assert(await focused(firstTrigger));
      await firstTrigger.press('ArrowDown');
      assert.equal(await flag().getAttribute('aria-checked'),'true');
      await flag().press('Escape');
      assert(await focused(firstTrigger));
      assert.equal(await menu().count(),0);
      await firstTrigger.press('ArrowDown');
      await flag().press('d');
      assert(await focused(duplicate()));
      await duplicate().press('Enter');
      assert.deepEqual(await list.locator('h2').allTextContents(),['North Platform','North Platform (copy)','Rain Cut','Last Lantern']);
      assert.equal(await row('North Platform (copy)').locator('.issue-flag').isVisible(),false);
      await secondTrigger.press('ArrowUp');
      assert(await focused(moveTop()));
      await moveTop().press('Enter');
      assert.deepEqual(await list.locator('h2').allTextContents(),['Rain Cut','North Platform','North Platform (copy)','Last Lantern']);
      assert(await focused(secondTrigger));
      await firstTrigger.press('ArrowDown');
      assert(await focused(flag()));
      await flag().press('Space');
      assert.equal(await first.locator('.issue-flag').isVisible(),false);
      await firstTrigger.press('ArrowUp');
      if(width<500) await page.locator('.issue-mast').tap();else await page.locator('.issue-mast').click();
      assert.equal(await menu().count(),0);
      assert.equal(await firstTrigger.getAttribute('aria-expanded'),'false');
      await secondTrigger.press('ArrowDown');
      await flag().press('Tab');
      assert.equal(await menu().count(),0);
      assert(await focused(firstTrigger));
      await page.emulateMedia({reducedMotion:'reduce'});
      await secondTrigger.press('ArrowDown');
      assert.equal(await menu().evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1200);
      assert.deepEqual(await list.evaluate(el=>el.actions),['flag','duplicate','first','flag']);
      assert.deepEqual(errors,[]);
      if(process.env.ISSUE_SCREENSHOT && width===930) await page.screenshot({path:process.env.ISSUE_SCREENSHOT,fullPage:true});
      await page.close();
    }
    console.log('Issue Actions: actual flag/duplicate/reorder, pointer/touch/keyboard, Escape/outside/Tab dismissal, focus, disabled action, motion and artwork passed at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
