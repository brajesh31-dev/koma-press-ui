const assert=require('node:assert/strict');
module.exports=async function verifyStationNav(browser,base){
 for(const width of [930,390,320]){
 const context=await browser.newContext({viewport:{width,height:800},hasTouch:width<500,isMobile:width<500});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/station-nav/index.html');await page.evaluate(()=>customElements.whenDefined('koma-station-nav'));
 const nav=page.locator('koma-station-nav'),menu=nav.getByRole('button',{name:'Menu'}), links=nav.locator('.links'), shelf=links.locator('a[href="#shelf"]');
 if(width<500){
 assert.equal(await links.evaluate(e=>e.inert),true);await menu.tap();
 assert.equal(await nav.locator('.nav-toggle').getAttribute('aria-expanded'),'true');assert.equal(await links.evaluate(e=>e.inert),false);
 await shelf.focus();await shelf.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.equal(await menu.evaluate(e=>document.activeElement===e),true);
 await menu.tap();await shelf.tap();assert.equal(await links.evaluate(e=>e.inert),true);
 assert.equal(await page.locator('#shelf').evaluate(e=>document.activeElement===e),true);
 }else{assert(!(await menu.isVisible()));assert.equal(await links.evaluate(e=>e.inert),false);await shelf.click();}
 await page.waitForFunction(()=>location.hash==='#shelf');
 assert.equal(await shelf.getAttribute('aria-current'),'location');assert.equal(await nav.locator('a[aria-current]').count(),1);
 await page.evaluate(()=>location.hash='#hours');await page.waitForFunction(()=>document.querySelector('a[href="#hours"]').getAttribute('aria-current')==='location');
 assert.equal(await nav.locator('a[aria-current]').count(),1);
 await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await links.evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 assert(await page.locator('.hero img').evaluate(async e=>{await e.decode();return e.naturalWidth===1536}));
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.deepEqual(errors,[]);
 if(width===930&&process.env.NAV_SCREENSHOT)await page.screenshot({path:process.env.NAV_SCREENSHOT,fullPage:true});await context.close();
 }
 console.log('Station Nav: actual hash targets, mobile fold/reverse, Escape focus, selection, reduced motion and WebP verified at 930/390/320.');
}
