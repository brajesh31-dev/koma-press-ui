const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/contrast-proof.js':'text/javascript','/contrast-proof.css':'text/css','/press-loupe.webp':'image/webp'};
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
      const page = await browser.newPage({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(base);
      const lab=page.locator('koma-contrast-proof'), ink=page.locator('[data-proof-ink]'), paper=page.locator('[data-proof-paper]');
      const sample=page.locator('[data-proof-sample]'), swap=page.getByRole('button',{name:'Swap colors'}), reset=page.getByRole('button',{name:'Reset'});
      const normal=page.locator('[data-proof-normal]'), large=page.locator('[data-proof-large]');
      assert.equal(await ink.getAttribute('type'),'color');
      assert.equal(await paper.getAttribute('type'),'color');
      assert(!(await ink.isDisabled()) && !(await paper.isDisabled()));
      assert.equal(await ink.inputValue(),'#262019');
      assert.equal(await paper.inputValue(),'#fbefdc');
      const strictRatio=async expected=>assert(Math.abs(await lab.evaluate(e=>e.ratio)-expected)<1e-10);
      await ink.fill('#000000');await paper.fill('#ffffff');
      await strictRatio(21);
      assert.equal(await page.locator('[data-proof-ratio]').textContent(),'21.00:1');
      assert.equal(await normal.textContent(),'Pass');
      assert.equal(await large.textContent(),'Pass');
      assert.equal(await sample.evaluate(s=>getComputedStyle(s).color),'rgb(0, 0, 0)');
      assert.equal(await sample.evaluate(s=>getComputedStyle(s).backgroundColor),'rgb(255, 255, 255)');
      if(width<500) await swap.tap();else {await ink.focus();await ink.press('Tab');assert(await paper.evaluate(e=>document.activeElement===e));await paper.press('Tab');assert(await swap.evaluate(e=>document.activeElement===e));await swap.press('Space');}
      assert.equal(await ink.inputValue(),'#ffffff');
      assert.equal(await paper.inputValue(),'#000000');
      assert.equal(await sample.evaluate(s=>getComputedStyle(s).color),'rgb(255, 255, 255)');
      assert.equal(await sample.evaluate(s=>getComputedStyle(s).backgroundColor),'rgb(0, 0, 0)');
      await strictRatio(21);
      await swap.press('Enter');
      assert.equal(await ink.inputValue(),'#000000');
      assert.equal(await paper.inputValue(),'#ffffff');
      await strictRatio(21);
      await ink.fill('#777777');
      await strictRatio(4.478089453577214);
      assert.equal(await normal.textContent(),'Below AA');
      assert.equal(await large.textContent(),'Pass');
      await ink.fill('#767676');
      assert.equal(await normal.textContent(),'Pass');
      await ink.fill('#959595');
      assert.equal(await normal.textContent(),'Below AA');
      assert.equal(await large.textContent(),'Below AA');
      await ink.fill('#949494');
      assert.equal(await large.textContent(),'Pass');
      await ink.fill('#ffffff');
      await strictRatio(1);
      assert.equal(await large.textContent(),'Below AA');
      assert.equal(await lab.evaluate(e=>e.setColors('#00ff00','#000000')),true);
      await strictRatio(15.304);
      assert.equal(await lab.evaluate(e=>e.setColors('bogus','#000000')),false);
      await strictRatio(15.304);
      const arithmetic=await page.evaluate(async () => {
        const {relativeLuminance,contrastRatio}=await import('/contrast-proof.js');
        // Primary luminances are independent reference constants.
        return [relativeLuminance('#ff0000'),relativeLuminance('#00ff00'),relativeLuminance('#0000ff'),
          contrastRatio('#ffffff','#ffffff'),contrastRatio('#ffffff','#000000'),contrastRatio('#ff0000','#ffffff')];
      });
      assert.deepEqual(arithmetic.slice(0,5),[.2126,.7152,.0722,1,21]);
      assert(Math.abs(arithmetic[5]-3.9984767707539985)<1e-10);
      if(width<500) await reset.tap(); else await reset.press('Space');
      assert.equal(await ink.inputValue(),'#262019');assert.equal(await paper.inputValue(),'#fbefdc');
      assert.match(await page.getByRole('status').textContent(),/AA normal text: passes/);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await normal.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1308);
      assert.deepEqual(errors,[]);
      if(process.env.CONTRAST_SCREENSHOT && width===930) await page.screenshot({path:process.env.CONTRAST_SCREENSHOT,fullPage:true});
      await page.close();
    }
    console.log('Contrast Proof: real computed color preview, independent luminance and ratio references, AA boundary behavior, keyboard/touch reversible swap/reset, reduced motion and artwork pass at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
