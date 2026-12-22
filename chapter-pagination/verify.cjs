const assert=require('node:assert/strict');
module.exports=async function verifyChapterPagination(page,base,width){
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(base+'/chapter-pagination/index.html');
  await page.evaluate(()=>customElements.whenDefined('koma-chapter-pagination'));
  const root=page.locator('koma-chapter-pagination');
  const number=page.locator('.cp-number');
  const rows=()=>page.locator('.cp-title').allTextContents();
  const control=p=>page.getByRole('link',{name:'Page '+p,exact:true});
  const current=()=>page.locator('nav [aria-current=page]').textContent();
  await root.evaluate(e=>{e.events=[];e.addEventListener('koma-page-change',ev=>e.events.push(ev.detail))});
  assert.deepEqual(await rows(),['Bridge over the tracks','Cloud counter','Sea wall']);
  assert.equal(await current(),'1');
  assert.equal(await page.locator('[aria-label="Previous page"]').getAttribute('aria-disabled'),'true');
  if(width<500)await control(2).tap();else await control(2).click();
  assert.equal(await control(2).evaluate(e=>e===document.activeElement),true);
  assert.deepEqual(await rows(),['Cassette for two','The spare umbrella','Postcard crossing']);
  assert.equal(await number.getAttribute('data-flip'),'forward');
  await page.getByRole('link',{name:'Next page'}).press('Enter');
  assert.equal(await current(),'3');
  await control(2).click();
  assert.equal(await number.getAttribute('data-flip'),'back');
  await control(5).click();
  assert.deepEqual(await rows(),['The night edition']);
  assert.equal(await page.locator('[aria-label="Next page"]').getAttribute('aria-disabled'),'true');
  await page.getByRole('combobox',{name:'Per page'}).selectOption('6');
  assert.deepEqual(await rows(),['The night edition']);
  assert.equal(await current(),'3');
  assert.equal(new URL(page.url()).searchParams.get('chapter-size'),'6');
  assert.deepEqual(await root.evaluate(e=>e.events),[
    {page:2,pageSize:3,pageCount:5,source:'link'},{page:3,pageSize:3,pageCount:5,source:'link'},
    {page:2,pageSize:3,pageCount:5,source:'link'},{page:5,pageSize:3,pageCount:5,source:'link'},
    {page:3,pageSize:6,pageCount:3,source:'size'}
  ]);
  await page.goBack();
  assert.equal(await current(),'5');
  assert.equal(await page.getByRole('combobox',{name:'Per page'}).inputValue(),'3');
  assert.equal((await root.evaluate(e=>e.events)).at(-1).source,'history');
  await page.reload();
  assert.equal(await current(),'5');
  assert.deepEqual(await rows(),['The night edition']);
  await page.emulateMedia({reducedMotion:'reduce'});
  await control(1).click();
  assert.equal(await number.evaluate(e=>getComputedStyle(e).animationName),'none');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.equal(await page.locator('.cp-cover img').evaluate(async e=>{await e.decode();return e.naturalWidth}),1170);
  await root.evaluate(e=>{e.items=[{title:'<literal & text>'}]});
  assert.deepEqual(await rows(),['<literal & text>']);
  assert.equal(await root.evaluate(e=>e.goTo(99)),1);
  await root.evaluate(e=>{e.items=[]});
  assert.match(await page.getByRole('status').textContent(),/No chapters/);
};
