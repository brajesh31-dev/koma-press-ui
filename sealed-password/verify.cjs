const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async()=>{
  const assets = {'/index.html':'text/html','/sealed-password.js':'text/javascript','/sealed-password.css':'text/css','/night-mail.webp':'image/webp'};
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
      const errors = [], requests = [];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('request',r=>requests.push({method:r.method(),url:r.url()}));
      await page.goto(base);
      const component = page.locator('koma-sealed-password');
      const field = page.getByLabel('Demo passphrase');
      const toggle=page.getByRole('button',{name:'Show passphrase'});
      const expectRestoredSelection = async phase => {
        const element = await field.elementHandle();
        try {
          // The browser may finish its touch default action before the next
          // repaint restores the range; wait for the real DOM state.
          await page.waitForFunction(el => el.selectionStart === 2
            && el.selectionEnd === 7 && el.selectionDirection === 'backward',
            element,{timeout:2000});
        } catch (error) {
          throw new Error(`Selection did not settle after ${phase} at ${width}px`,{cause:error});
        } finally {await element.dispose();}
        assert.deepEqual(await field.evaluate(el=>[el.selectionStart,el.selectionEnd,el.selectionDirection]),
          [2,7,'backward'], `selection after ${phase} at ${width}px`);
      };
      assert.equal(await field.getAttribute('type'),'password');
      assert.equal(await toggle.getAttribute('aria-pressed'),'false');
      await field.fill('👨‍👩‍👧‍👦á');
      assert.equal(await page.locator('[data-seal-count]').textContent(),'2 characters');
      await field.press('Enter');
      assert.equal(await field.getAttribute('aria-invalid'),'true');
      assert.equal(await page.getByRole('status').textContent(),'Too short. Add more characters.');
      assert.equal(await field.evaluate(el=>el.validity.customError),true);
      const phrase='  Four < test & dots  ';
      await field.fill(phrase);
      await field.evaluate(el=>el.setSelectionRange(2,7,'backward'));
      assert.deepEqual(await field.evaluate(el=>[el.selectionStart,el.selectionEnd,el.selectionDirection]),
        [2,7,'backward'], `selection before toggle at ${width}px`);
      if(width<500) await toggle.tap(); else {
        await field.press('Tab');
        assert(await toggle.evaluate(el=>el===document.activeElement));
        await toggle.press('Space');
      }
      assert.equal(await toggle.getAttribute('aria-pressed'),'true');
      assert.equal(await field.getAttribute('type'),'text');
      assert.equal(await field.inputValue(),phrase);
      assert.equal(await component.evaluate(el=>el.visible),true);
      await expectRestoredSelection('reveal');
      assert(await toggle.evaluate(el=>el===document.activeElement));
      const readForm = ()=>field.evaluate(e=>new FormData(e.form).get('passphrase'));
      assert.equal(await readForm(),phrase);
      await toggle.press('Enter');
      assert.equal(await field.getAttribute('type'),'password');
      assert.equal(await toggle.getAttribute('aria-pressed'),'false');
      await expectRestoredSelection('reseal');
      assert.equal(await readForm(),phrase);
      assert(await toggle.evaluate(el=>el===document.activeElement));
      await field.focus();
      await page.keyboard.insertText('Z');
      assert.equal(await readForm(),phrase.slice(0,2)+'Z'+phrase.slice(7),
        `native typing replaces the restored selection after focus at ${width}px`);
      await page.getByRole('button',{name:'Check length'}).click();
      assert.equal(await page.getByRole('status').textContent(),'Meets the length requirement.');
      assert.equal(await field.getAttribute('aria-invalid'),'false');
      await toggle.click();
      await field.evaluate(e=>e.form.reset());
      assert.equal(await field.getAttribute('type'),'password');
      assert.equal(await readForm(),'');
      assert.equal(await page.getByRole('status').textContent(),'');
      assert.equal(await page.locator('[data-seal-count]').textContent(),'0 characters');
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await page.locator('.seal-wax').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1440);
      assert(requests.every(r=>r.method==='GET' && r.url.startsWith(new URL(base).origin+'/')));
      assert.deepEqual(errors,[]);
      if(process.env.SEALED_SCREENSHOT && width===930) await page.screenshot({path:process.env.SEALED_SCREENSHOT,fullPage:true});
      await page.close();
    }
    console.log('Sealed Password: real mask toggling, keyboard/touch, exact FormData, selection/focus, length, validation, reset, reduced motion, and WebP tested at 930/390/320.');
  } finally {await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
