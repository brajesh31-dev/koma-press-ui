const assert=require('node:assert/strict');
module.exports=async function verifyInkProgress(page,base,width){
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(base+'/ink-progress-steps/index.html');
 const root=page.locator('koma-ink-progress-steps'),next=page.getByRole('button',{name:'Complete step'}),skip=page.getByRole('button',{name:'Skip optional step'}),undo=page.getByRole('button',{name:'Undo',exact:true});
 const read=()=>root.evaluate(e=>e.steps.map(s=>s.status));
 const active=()=>root.locator('[aria-current=step]').getAttribute('data-id');
 await root.locator('[aria-current=step]').waitFor();
 assert.deepEqual(await read(),['complete','current','upcoming','upcoming']);
 assert.equal(await active(),'spot-ink');
 assert.equal(await undo.isDisabled(),true);
 if(width<500)await skip.tap();else await skip.click();
 assert.deepEqual(await read(),['complete','skipped','current','upcoming']);
 assert.equal(await active(),'proof');
 assert.equal(await skip.isDisabled(),true);
 assert.match(await root.getByRole('status').textContent(),/^1 of 4 completed · 1 skipped/);
 await next.press('Space');
 assert.deepEqual(await read(),['complete','skipped','complete','current']);
 await next.press('Enter');
 assert.deepEqual(await read(),['complete','skipped','complete','complete']);
 assert.equal(await next.isDisabled(),true);
 assert.equal(await root.locator('[aria-current]').count(),0);
 assert.match(await root.getByRole('status').textContent(),/^3 of 4 completed · 1 skipped · Finished$/);
 await undo.click();
 assert.deepEqual(await read(),['complete','skipped','complete','current']);
 assert.equal(await root.getAttribute('data-motion'),'reverse');
 await undo.click();
 await undo.press('Space');
 assert.deepEqual(await read(),['complete','current','upcoming','upcoming']);
 assert.equal(await active(),'spot-ink');
 assert.equal(await skip.isEnabled(),true);
 assert.equal(await undo.isDisabled(),true);
 assert.equal(await next.evaluate(e=>e===document.activeElement),true);
 await page.emulateMedia({reducedMotion:'reduce'});
 await next.click();
 assert.equal(await root.locator('[aria-current]').evaluate(e=>getComputedStyle(e).animationName),'none');
 assert.equal(await root.locator('li[data-status=complete]').count(),2);
 assert.equal(await root.locator('li[data-status=skipped]').count(),0);
 const validated=await root.evaluate(e=>{
  const safe=e.steps;
  let rejected=0;
  for(const invalid of [
   [{id:'x',status:'skipped'}],
   [{id:'x',status:'current'},{id:'y',status:'current'}],
   [{id:'x',status:'upcoming'},{id:'x',status:'upcoming'}]
  ]){try{e.steps=invalid}catch{rejected++}}
  return [rejected,JSON.stringify(safe)===JSON.stringify(e.steps)];
 });
 assert.deepEqual(validated,[3,true]);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.equal(await page.locator('img').evaluate(async e=>{await e.decode();return e.naturalWidth}),1120);
};
