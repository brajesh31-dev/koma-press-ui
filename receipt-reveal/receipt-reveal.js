const whole=new Intl.NumberFormat('en-US');
const dollars=cents=>'$'+whole.format(BigInt(cents)/100n)+'.'+String(BigInt(cents)%100n).padStart(2,'0');
const node=(tag,klass,value)=>{
 const n=document.createElement(tag);if(klass)n.className=klass;if(value!==undefined)n.textContent=value;return n;
};
function int(value,label,min=0){
 if(!Number.isSafeInteger(value)||value<min)throw new RangeError(label+' must be a safe integer at least '+min);
 return value;
}
function normalized(value){
 if(!Array.isArray(value?.items))throw new TypeError('Provide an items array');
 let subtotal=0;
 const items=value.items.map(item=>{
  const quantity=int(item.quantity,'Quantity',1);
  const unitCents=int(item.unitCents,'Unit cents');
  const lineCents=int(quantity*unitCents,'Line total');
  subtotal=int(subtotal+lineCents,'Subtotal');
  return {label:String(item.label??''),quantity,unitCents,lineCents};
 });
 const discount=int(value.discountCents??0,'Discount cents');
 const tax=int(value.taxCents??0,'Tax cents');
 if(discount>subtotal)throw new RangeError('Discount cannot exceed subtotal');
 const total=int(subtotal-discount+tax,'Total');
 return {number:String(value.number??''),label:String(value.label??'Receipt'),items,subtotal,discount,tax,total};
}
export class KomaReceiptReveal extends HTMLElement{
 #data=normalized({items:[]});#details;#ident;#title;#amount;#body;#print;#printButton;
 get totals(){
  const {subtotal,discount,tax,total}=this.#data;return {subtotalCents:subtotal,discountCents:discount,taxCents:tax,totalCents:total};
 }
 get expanded(){return this.#details?.open??this.hasAttribute('open')}
 set expanded(value){if(this.#details)this.#details.open=Boolean(value);else this.toggleAttribute('open',Boolean(value))}
 set order(value){
  this.#data=normalized(value);
  this.#render();
 }
 connectedCallback(){
  if(this.#details)return;
  this.#details=node('details','rr-details');this.#details.open=this.hasAttribute('open');
  const toggle=node('summary','rr-summary');
  const head=node('span','rr-head');this.#ident=node('span','rr-id');this.#title=node('strong','rr-title');head.append(this.#ident,this.#title);
  this.#amount=node('strong','rr-total');const hint=node('span','rr-hint');hint.setAttribute('aria-hidden','true');
  hint.append(node('span','rr-closed','Unfold'),node('span','rr-open','Fold'),node('span','rr-arrow','▼'));
  toggle.append(head,this.#amount,hint);
  this.#body=node('div','rr-scroll');
  this.#print=node('div','rr-print');
  this.#printButton=node('button','rr-print-button','Print receipt');this.#printButton.type='button';
  this.#printButton.addEventListener('click',()=>window.print());
  this.#details.append(toggle,this.#body);this.append(this.#details,this.#print);
  this.#render();
 }
 #numbers(){
  const table=node('table','rr-lines');
  table.append(node('caption','rr-visually-hidden','Receipt items'));
  const thead=node('thead'), heading=node('tr');
  for(const lab of ['Item','Qty','Each','Amount']){
   const th=node('th','',lab);th.scope='col';heading.append(th);
  }
  thead.append(heading);table.append(thead);
  const tbody=node('tbody');
  for(const item of this.#data.items){
   const tr=node('tr'),label=node('th','',item.label);label.scope='row';
   tr.append(label,node('td','',String(item.quantity)),node('td','',dollars(item.unitCents)),node('td','',dollars(item.lineCents)));tbody.append(tr);
  }
  if(!this.#data.items.length){const tr=node('tr'),td=node('td','','No items');td.colSpan=4;tr.append(td);tbody.append(tr)}
  table.append(tbody);
  const totals=node('dl','rr-math');
  for(const [key,label,value] of [
   ['subtotal','Subtotal',dollars(this.#data.subtotal)],['discount','Discount','−'+dollars(this.#data.discount)],
   ['tax','Tax',dollars(this.#data.tax)],['total','Total',dollars(this.#data.total)]
  ]){
   const row=node('div','rr-pair');row.dataset.amount=key;
   row.append(node('dt','',label),node('dd','',value));totals.append(row);
  }
  const numbers=node('div','rr-numbers');numbers.append(table,totals);return numbers;
 }
 #render(){
  if(!this.#details)return;
  this.#ident.textContent=this.#data.number;this.#ident.hidden=!this.#data.number;
  this.#title.textContent=this.#data.label;this.#amount.textContent=dollars(this.#data.total);
  const numbers=this.#numbers();
  const note=node('p','rr-print-intro',this.#data.label+(this.#data.number?' · '+this.#data.number:''));
  this.#print.replaceChildren(note,numbers.cloneNode(true));
  this.#body.replaceChildren(numbers,this.#printButton);
 }
}
if(!customElements.get('koma-receipt-reveal'))customElements.define('koma-receipt-reveal',KomaReceiptReveal);
