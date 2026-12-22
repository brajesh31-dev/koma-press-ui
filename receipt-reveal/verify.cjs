const assert=require('node:assert/strict');
module.exports=async function verifyReceiptReveal(page,base,width){
 await page.emulateMedia({media:'screen',reducedMotion:'no-preference'});
 await page.goto(base+'/receipt-reveal/index.html');
 await page.evaluate(()=>customElements.whenDefined('koma-receipt-reveal'));
 const receipt=page.locator('koma-receipt-reveal'),summary=receipt.locator('summary'),screen=receipt.locator('.rr-scroll'),print=receipt.locator('.rr-print');
 assert.equal(await receipt.evaluate(e=>e.expanded),false);
 assert.equal(await summary.locator('.rr-total').textContent(),'$41.37');
 assert.deepEqual(await receipt.evaluate(e=>e.totals),{subtotalCents:4165,discountCents:350,taxCents:322,totalCents:4137});
 assert.equal(await print.isVisible(),false);
 if(width<500)await summary.tap();else await summary.click();
 assert.equal(await receipt.evaluate(e=>e.expanded),true);
 assert.deepEqual(await screen.locator('tbody tr td:last-child').allTextContents(),['$29.90','$8.00','$3.75']);
 assert.deepEqual(await screen.locator('.rr-pair dd').allTextContents(),['$41.65','−$3.50','$3.22','$41.37']);
 await summary.press('Enter');
 await page.waitForFunction(()=>document.querySelector('koma-receipt-reveal').expanded===false);
 assert.equal(await receipt.evaluate(e=>e.expanded),false);
 await summary.press('Space');
 await page.waitForFunction(()=>document.querySelector('koma-receipt-reveal').expanded===true);
 assert.equal(await receipt.evaluate(e=>e.expanded),true);
 assert.equal(await summary.evaluate(e=>e===document.activeElement),true);
 await page.evaluate(()=>{window.printCalls=0;window.print=()=>window.printCalls++});
 await page.getByRole('button',{name:'Print receipt'}).click();
 assert.equal(await page.evaluate(()=>window.printCalls),1);
 await summary.click();assert.equal(await receipt.evaluate(e=>e.expanded),false);
 await page.emulateMedia({media:'print'});
 assert.equal(await print.isVisible(),true);
 assert.equal(await print.locator('tbody tr').count(),3);
 assert.equal(await print.locator('[data-amount=total] dd').textContent(),'$41.37');
 assert.equal(await summary.isVisible(),false);
 assert.equal(await page.locator('.rr-counter').isVisible(),false);
 await page.emulateMedia({media:'screen',reducedMotion:'reduce'});
 assert.equal(await receipt.locator('.rr-arrow').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('.rr-counter img').evaluate(async e=>{await e.decode();return e.naturalWidth}),1080);
 const info=await receipt.evaluate(e=>{
  let failures=0;
  for(const data of [
   {items:[{label:'x',quantity:1.5,unitCents:100}]},
   {items:[{label:'x',quantity:2,unitCents:Number.MAX_SAFE_INTEGER}]},
   {items:[{label:'x',quantity:1,unitCents:50}],discountCents:51}
  ]){try{e.order=data;}catch(err){if(err instanceof RangeError)failures++;}}
  const preserved=e.totals.totalCents;
  e.order={label:'<Hello &>',items:[{label:'Huge',quantity:1,unitCents:Number.MAX_SAFE_INTEGER}]};
  return {failures,preserved,large:e.totals.totalCents};
 });
 assert.deepEqual(info,{failures:3,preserved:4137,large:Number.MAX_SAFE_INTEGER});
 assert.equal(await summary.locator('.rr-title').textContent(),'<Hello &>');
 assert.equal(await summary.locator('.rr-total').textContent(),'$90,071,992,547,409.91');
};
