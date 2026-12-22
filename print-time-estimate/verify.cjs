const assert = require('node:assert/strict');

async function main() {
  const { estimateMinutes, mountPrintEstimate } = await import('./print-time-estimate.js');

  assert.equal(estimateMinutes(24, 50, '120'), '10');
  assert.equal(estimateMinutes(1, 1, '2.5'), '0.4');
  assert.equal(estimateMinutes(2, 1, '3'), '2/3');
  assert.equal(estimateMinutes(1, 1, '2.5e1'), '0.04');
  assert.equal(estimateMinutes(3, 7, '2.5'), '8.4');
  assert.equal(estimateMinutes(9007199254740991, 9007199254740991, '1'), '81129638414606663681390495662081');

  assert.equal(estimateMinutes(1, 1, '.5'), '2');
  assert.equal(estimateMinutes(1, 1, '2.'), '0.5');
  assert.equal(estimateMinutes(1, 1, '0002.5E+1'), '0.04');
  assert.equal(estimateMinutes(1, 1, '1e-3'), '1000');
  // Untrusted excessive/malformed input must be rejected before exact arithmetic.
  assert.equal(estimateMinutes(1, 1, '9'.repeat(100000) + '!'), null);
  assert.equal(estimateMinutes(1, 1, '0'.repeat(128) + '1'), null);
  assert.equal(estimateMinutes(1, 1, '1e' + '9'.repeat(120)), null);
  for (const rate of ['.', '1..2', '1e+', '1e-', '1e', '1e1.2', ' 1', '+1', '1\n', '1e-513']) {
    assert.equal(estimateMinutes(1, 1, rate), null);
  }

  for (const args of [[0, 1, '1'], [1, 1.5, '1'], [1, 1, '0'], [1, 1, '-2'], [1, 1, '1e600'], [1, 1, ''], [1, 1, '0x10']]) {
    assert.equal(estimateMinutes(...args), null);
  }

  const listeners = {};
  const output = {value: 'Ready.'};
  const rate = {
    value: '120',
    setCustomValidity(message) { this.message = message; },
    reportValidity() { this.reported = true; }
  };
  const form = {
    elements: {pages: {valueAsNumber: 24}, copies: {valueAsNumber: 50}, rate},
    querySelector: () => output,
    addEventListener(type, listener) { listeners[type] = listener; }
  };
  const event = {preventDefault() { this.prevented = true; }};

  mountPrintEstimate(form);
  listeners.submit(event);
  assert.equal(event.prevented, true);
  assert.equal(output.value, '10 minutes');

  rate.value = '0';
  listeners.input();
  listeners.submit(event);
  assert.equal(output.value, 'Ready.');
  assert.ok(rate.message && rate.reported);

  listeners.reset();
  assert.equal(rate.message, '');
  assert.equal(output.value, 'Ready.');
  if(process.env.PLAYWRIGHT_MODULE || process.env.CHROMIUM_DIR) await verifyBrowser();
  else console.log('Print time formula, validation and reset unit checks passed.');
}

async function verifyBrowser(){
  const http=require('node:http');
  const fs=require('node:fs/promises');
  const path=require('node:path');
  const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
  const types={'/index.html':'text/html','/print-time-estimate.js':'text/javascript','/print-time-estimate.css':'text/css','/press-roller.webp':'image/webp'};
  const server=http.createServer(async(req,res)=>{
    if(!Object.hasOwn(types,req.url)) {res.writeHead(404).end();return;}
    try{res.writeHead(200,{'Content-Type':types[req.url]}).end(await fs.readFile(path.join(__dirname,req.url)));}
    catch{res.writeHead(500).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_DIR||undefined,args:process.env.CHROMIUM_DIR?['--no-sandbox','--disable-dev-shm-usage']:[]});
    const base='http://127.0.0.1:'+server.address().port+'/index.html';
    for(const width of [930,390,320]){
      const page=await browser.newPage({viewport:{width,height:850},hasTouch:width<500,isMobile:width<500});
      const errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
      await page.goto(base);
      const pages=page.getByRole('spinbutton',{name:'Pages per copy'}),copies=page.getByRole('spinbutton',{name:'Copies'});
      const rate=page.getByRole('spinbutton',{name:'Pages printed per minute'});
      const estimate=page.getByRole('button',{name:'Estimate print time'}),reset=page.getByRole('button',{name:'Reset'});
      const output=page.locator('output');
      const ready='Enter a print run to estimate its duration.';
      assert.equal(await output.textContent(),ready);
      if(width<500) await estimate.tap();else await rate.press('Enter');
      assert.equal(await output.textContent(),'10 minutes');
      await pages.fill('3');await copies.fill('7');await rate.fill('2.5');
      assert.equal(await output.textContent(),ready);
      await rate.press('Tab');assert(await estimate.evaluate(e=>document.activeElement===e));
      await estimate.press('Space');assert.equal(await output.textContent(),'8.4 minutes');
      await pages.fill('1');await copies.fill('1');await rate.fill('3');await estimate.click();
      assert.equal(await output.textContent(),'1/3 minutes');
      await rate.fill('1');await estimate.press('Enter');
      assert.equal(await output.textContent(),'1 minute');
      await rate.fill('0');await estimate.click();
      assert.equal(await rate.evaluate(e=>e.validity.customError),true);
      assert.equal(await output.textContent(),ready);
      await rate.fill('1');await pages.fill('1.2');await estimate.click();
      assert.equal(await pages.evaluate(e=>e.validity.stepMismatch),true);
      assert.equal(await output.textContent(),ready);
      await pages.fill('0');await estimate.click();
      assert.equal(await pages.evaluate(e=>e.validity.rangeUnderflow),true);
      await pages.fill('');await estimate.click();
      assert.equal(await pages.evaluate(e=>e.validity.valueMissing),true);
      if(width<500) await reset.tap();else await reset.press('Space');
      assert.equal(await pages.inputValue(),'24');
      assert.equal(await copies.inputValue(),'50');
      assert.equal(await rate.inputValue(),'120');
      assert.equal(await rate.evaluate(e=>e.validity.valid),true);
      assert.equal(await output.textContent(),ready);
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await estimate.evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.equal(await page.locator('img').evaluate(async im=>{await im.decode();return im.naturalWidth}),1248);
      assert(!requests.some(url=>url.includes('?')));
      assert.deepEqual(errors,[]);
      if(process.env.PRINT_TIME_SCREENSHOT && width===930){
        await estimate.click();
        await page.screenshot({path:process.env.PRINT_TIME_SCREENSHOT,fullPage:true});
      }
      await page.close();
    }
    console.log('Print Time Estimate: exact formula, native invalid handling, keyboard/touch, reset, no submission, reduced motion and artwork passed at 930/390/320.');
  }finally{await browser?.close();server.close();}
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
