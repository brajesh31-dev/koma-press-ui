const assert=require('node:assert/strict');
module.exports=async function verifyNightModeSwitch(page,base,width){
 await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
 await page.goto(base+'/night-mode-switch/index.html');
 const root=page.locator('[data-night-mode-switch]'),control=page.getByRole('switch',{name:'Night mode'}),reset=page.getByRole('button',{name:'Follow device'});
 await control.waitFor();
 assert.equal(await root.getAttribute('data-theme'),'day');
 assert.equal(await control.isChecked(),false);
 assert.equal(await reset.isDisabled(),true);
 const color=()=>root.evaluate(e=>getComputedStyle(e).backgroundColor);
 const day=await color();
 await root.evaluate(e=>{e.events=[];e.addEventListener('koma-theme-change',ev=>e.events.push(ev.detail));});
 await page.emulateMedia({colorScheme:'dark'});
 await page.waitForFunction(()=>document.querySelector('[data-night-mode-switch]').dataset.theme==='night');
 assert.equal(await control.isChecked(),true);
 assert.notEqual(await color(),day);
 if(width<500)await control.tap();else await control.click();
 assert.equal(await root.getAttribute('data-theme'),'day');
 assert.equal(await root.getAttribute('data-theme-source'),'manual');
 assert.equal(await color(),day);
 assert.equal(await control.isChecked(),false);
 // Navigate by keyboard from the enabled Follow device control, then verify the actual focused switch.
 // Test actual keydown/up on the focused native switch, including touch-capable Chromium.
 await reset.focus();
 await page.keyboard.press('Shift+Tab');
 assert.equal(await control.evaluate(e=>e===document.activeElement),true);
 await page.keyboard.down('Space');
 await page.keyboard.up('Space');
 await page.waitForFunction(()=>document.querySelector('[data-night-mode-switch]').dataset.theme==='night' && document.querySelector('[data-night-mode-switch]').events.at(-1)?.theme==='night');
 assert.equal(await root.getAttribute('data-theme'),'night');
 assert.equal(await control.isChecked(),true);
 await page.emulateMedia({colorScheme:'light'});
 assert.equal(await root.getAttribute('data-theme'),'night');
 assert.deepEqual(await root.evaluate(e=>e.events),[
  {theme:'night',source:'device',persistent:false},
  {theme:'day',source:'manual',persistent:true},
  {theme:'night',source:'manual',persistent:true}
 ]);
 await page.reload();await control.waitFor();
 assert.equal(await control.isChecked(),true);
 assert.equal(await root.getAttribute('data-theme'),'night');
 await reset.focus();await reset.press('Enter');
 assert.equal(await root.getAttribute('data-theme'),'day');
 assert.equal(await root.getAttribute('data-theme-source'),'device');
 assert.equal(await control.evaluate(e=>e===document.activeElement),true);
 assert.equal(await page.evaluate(()=>localStorage.getItem('koma-press-reading-room-theme')),null);
 assert.equal(await page.locator('.track').evaluate(e=>getComputedStyle(e,'::before').transitionDuration),'0s');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth}),1050);
 await page.evaluate(()=>Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new Error('blocked in test');}}));
 await control.click();
 assert.equal(await root.getAttribute('data-theme'),'night');
 assert.equal(await page.getByRole('status').textContent(),'Set for this visit');
 await reset.click();assert.equal(await root.getAttribute('data-theme'),'day');
 // Holding Space sends repeated keydowns but must produce just one toggle on release.
 await control.focus();
 await root.evaluate(e=>{e.events=[];e.addEventListener('koma-theme-change',ev=>e.events.push(ev.detail));});
 await page.keyboard.down('Space');await page.keyboard.down('Space');
 assert.equal(await root.getAttribute('data-theme'),'day');
 await page.keyboard.up('Space');
 assert.equal(await root.getAttribute('data-theme'),'night');
 assert.equal(await root.evaluate(e=>e.events.length),1);
 // Moving focus before keyup cancels the pending activation.
 await page.keyboard.down('Space');await reset.focus();await page.keyboard.up('Space');
 assert.equal(await root.getAttribute('data-theme'),'night');
 assert.equal(await root.evaluate(e=>e.events.length),1);
};
