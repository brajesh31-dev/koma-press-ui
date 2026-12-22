const isDate=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
const isTime=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const key=(date,time)=>date+'T'+time;
const labels={open:'Open',closed:'Closed',full:'Full',unknown:'Unknown'};
const node=(tag,text,klass)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(klass)n.className=klass;return n};
function normalize(s){
 if(!Array.isArray(s?.days)||!Array.isArray(s?.times)||!Array.isArray(s?.slots))throw new TypeError('Provide days, times and slots arrays');
 if(!s.days.length||s.days.length>7||!s.times.length||s.times.length>12||!s.days.every(isDate)||!s.times.every(isTime)||new Set(s.days).size!==s.days.length||new Set(s.times).size!==s.times.length)throw new RangeError('Provide 1–7 unique dates and 1–12 unique times');
 const days=[...s.days].sort(),times=[...s.times].sort(),slots=new Map();
 for(const item of s.slots){if(!days.includes(item.date)||!times.includes(item.time)||!Object.hasOwn(labels,item.status)||slots.has(key(item.date,item.time)))throw new RangeError('Invalid or duplicate slot');if(item.status==='open'&&(!Number.isSafeInteger(item.capacity)||item.capacity<1))throw new RangeError('Open slots need positive integer capacity');slots.set(key(item.date,item.time),{status:item.status,capacity:item.status==='open'?item.capacity:0})}
 return {days,times,slots};
}
export class KomaPressSlotGrid extends HTMLElement{
 #schedule=null;#selected='';#input;#table;#notice;#form;
 get value(){return this.#selected}
 set value(v){if(v!==''&&this.#schedule?.slots.get(v)?.status!=='open')throw new RangeError('Choose an existing open slot');this.#selected=v;this.#sync()}
 set schedule(v){const data=normalize(v);this.#schedule=data;if(data.slots.get(this.#selected)?.status!=='open')this.#selected='';if(this.#table)this.#render()}
 connectedCallback(){
 if(this.#input){this.#form=this.#input.form;this.#form?.addEventListener('reset',this.#reset);return}
 this.innerHTML='<div class="ps-legend" aria-label="Availability legend"><span>Open · available</span><span>Full · booked</span><span>Closed · unavailable</span><span>Unknown · not reported</span></div><div class="ps-tablewrap" tabindex="0" role="region" aria-label="Scrollable availability table"><table class="ps-table"><caption>Available proof sessions</caption></table></div><p class="ps-selection" aria-live="polite"></p><input type="hidden">';
 this.#table=this.querySelector('table');this.#notice=this.querySelector('.ps-selection');this.#input=this.querySelector('input');this.#input.name=this.getAttribute('name')||'slot';this.#form=this.#input.form;this.#form?.addEventListener('reset',this.#reset);
 this.#table.addEventListener('keydown',e=>{const b=e.target.closest('button[data-key]');if(!b||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const all=[...this.#table.querySelectorAll('button[data-key]')],row=Number(b.dataset.row),col=Number(b.dataset.col);let next;if(e.key==='Home'||e.key==='End')next=all.filter(x=>Number(x.dataset.row)===row).at(e.key==='Home'?0:-1);else{const delta=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:e.key==='ArrowLeft'?-1:1,vertical=e.key==='ArrowUp'||e.key==='ArrowDown';next=all.filter(x=>vertical?Number(x.dataset.col)===col&&(Number(x.dataset.row)-row)*delta>0:Number(x.dataset.row)===row&&(Number(x.dataset.col)-col)*delta>0).sort((a,b)=>delta*(Number(vertical?a.dataset.row:a.dataset.col)-Number(vertical?b.dataset.row:b.dataset.col)))[0]}next?.focus()});
 this.#render();
 }
 disconnectedCallback(){this.#form?.removeEventListener('reset',this.#reset);this.#form=null}
 #reset=e=>queueMicrotask(()=>{if(!e.defaultPrevented){this.#selected='';this.#sync()}});
 #render(){
  this.#table.replaceChildren(node('caption','Available proof sessions'));if(!this.#schedule){this.#sync();return}
  const {days,times,slots}=this.#schedule,head=node('thead'),hr=node('tr');const h=node('th','Time');h.scope='col';hr.append(h);
  for(const d of days){const th=node('th');th.scope='col';const t=node('time',new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z')));t.dateTime=d;th.append(t);hr.append(th)}head.append(hr);this.#table.append(head);const body=node('tbody');
  times.forEach((t,row)=>{const tr=node('tr'),th=node('th',t);th.scope='row';tr.append(th);days.forEach((d,col)=>{const k=key(d,t),s=slots.get(k)||{status:'unknown'},td=node('td');td.dataset.status=s.status;
  if(s.status==='open'){const b=node('button');b.type='button';b.dataset.key=k;b.dataset.row=row;b.dataset.col=col;b.append(node('strong','Open'),node('small',s.capacity+' left'));b.setAttribute('aria-label',d+' '+t+', open, '+s.capacity+' available');b.addEventListener('click',()=>{if(this.#selected===k)return;this.#selected=k;this.#sync();this.dispatchEvent(new CustomEvent('koma-slot-change',{bubbles:true,detail:{value:k}}))});td.append(b)}
  else td.append(node('span',labels[s.status]));tr.append(td)});body.append(tr)});this.#table.append(body);this.#sync();
 }
 #sync(){if(!this.#input)return;this.#input.value=this.#selected;for(const b of this.#table.querySelectorAll('button[data-key]'))b.setAttribute('aria-pressed',String(b.dataset.key===this.#selected));this.#notice.textContent=this.#selected?'Selected '+this.#selected.replace('T',' ')+' · not booked':'No slot selected.'}
}
if(!customElements.get('koma-press-slot-grid'))customElements.define('koma-press-slot-grid',KomaPressSlotGrid);
