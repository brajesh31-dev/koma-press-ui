const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'};

(async () => {
  const server = http.createServer(async (req, res) => {
    const name = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
    if (!/^[a-z0-9.-]+$/i.test(name)) {res.writeHead(400).end(); return;}
    try {
      const payload = await fs.readFile(path.join(root, name));
      res.writeHead(200, {'Content-Type':types[path.extname(name)] || 'application/octet-stream'});
      res.end(payload);
    } catch {res.writeHead(404).end();}
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_DIR || undefined, args:['--no-sandbox','--disable-dev-shm-usage']});
    for (const width of [930,390,320]) {
      const context = await browser.newContext({viewport:{width,height:800},hasTouch:width<500,isMobile:width<500});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto('http://127.0.0.1:'+server.address().port);
      const widget = page.locator('koma-ink-search');
      await widget.evaluate(el => {el.chosen=[];el.addEventListener('koma-search-select',event=>el.chosen.push(event.detail));});
      const launch = page.getByRole('button',{name:'Find a card'});
      const query = page.getByRole('combobox',{name:'Search the archive'});
      const active = page.locator('[role=option][aria-selected=true]');
      const noMatch = page.getByText('No matching cards. Try a different word.',{exact:true});
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async img => {await img.decode();return img.naturalWidth;}),780);
      if (width<500) await launch.tap(); else await launch.click();
      assert(await query.isVisible());
      assert(await query.evaluate(el => el === document.activeElement));
      assert.equal(await page.getByRole('option').count(),8);
      await query.fill('cafe tea');
      assert.equal(await page.getByRole('option').count(),1);
      assert.match(await active.textContent(),/Paper Moon Café/);
      await query.fill('no unmatched x');
      assert(await noMatch.isVisible());
      assert.equal(await query.getAttribute('aria-activedescendant'),null);
      assert.equal(await query.getAttribute('aria-expanded'),'false');
      await query.press('Enter');
      assert(await query.isVisible());
      await query.fill('railway');
      const n = await page.getByRole('option').count();
      assert(n>=2);
      await query.press('ArrowUp');
      assert.equal(await active.getAttribute('data-index'),String(n-1));
      await query.press('ArrowDown');
      assert.equal(await active.getAttribute('data-index'),'0');
      await query.press('Escape');
      await launch.waitFor({state:'visible'});
      assert(await launch.evaluate(el => document.activeElement===el));
      assert.deepEqual(await widget.evaluate(el=>el.chosen),[]);
      await launch.press('Control+k');
      await query.fill('pencil');
      await query.press('Enter');
      assert.equal((await widget.evaluate(el=>el.chosen[0])).id,'a-03');
      assert.match(await page.locator('.ink-search-output strong').textContent(),/Red Pencil/);
      await page.emulateMedia({reducedMotion:'reduce'});
      await launch.click();
      assert.equal(await page.locator('.ink-search-slip').evaluate(el=>getComputedStyle(el).animationName),'none');
      await query.fill('coast');
      const hit = page.getByRole('option');
      if (width<500) await hit.tap(); else await hit.click();
      assert.equal((await widget.evaluate(el=>el.chosen[1])).id,'a-06');
      await launch.click();
      await page.getByRole('button',{name:'Close search'}).click();
      assert(await launch.evaluate(el=>document.activeElement===el));
      if (process.env.SCREENSHOT && width===930) {
        if (process.env.CLOSED_SCREENSHOT) await page.screenshot({path:process.env.CLOSED_SCREENSHOT,fullPage:true});
        await launch.click();
        await query.fill('railway');
        await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});
        await query.press('Escape');
      }
      await widget.evaluate(el=>{el.entries=[{id:'literal', title:'<b>Literal & safe</b>',description:'A < B'}]});
      await launch.click();
      assert.match(await page.getByRole('option').textContent(),/<b>Literal & safe<\/b>/);
      assert.equal(await page.locator('[role=option] b').count(),0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
      assert.deepEqual(errors,[]);
      await context.close();
    }
    console.log('Ink Search: 930/390/320, pointer/touch, filtering, accents, keys, no match, focus, literal text, reduced motion and image passed.');
  } finally {await browser?.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
