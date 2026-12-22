function simplified(text){return text.normalize('NFKC').toLocaleLowerCase('en').trim();}
export class KomaProofRowSelect extends HTMLElement {
 #form;
 #filter;
 #master;
 #rows=[];
 #controller;

 connectedCallback(){
  if(this.#controller)return;
  this.#form=this.querySelector('form');
  this.#filter=this.#form?.querySelector('[data-query]');
  this.#master=this.#form?.querySelector('[data-select-visible]');
  if(!this.#filter||!this.#master)return;
  this.#rows=[...this.#form.querySelectorAll('tbody tr')].map(row=>({
   row,box:row.querySelector('input[type=checkbox][name=proof]'),text:simplified(row.textContent)
  })).filter(item=>item.box);
  this.#controller=new AbortController();
  const {signal}=this.#controller;
  this.#form.addEventListener('submit',event=>event.preventDefault(),{signal});
  this.#filter.addEventListener('input',()=>this.#render(),{signal});
  this.#form.addEventListener('change',({target})=>{
   if(target===this.#master){
    for(const {row,box} of this.#rows)if(!row.hidden&&!box.disabled)box.checked=this.#master.checked;
   }else if(!this.#rows.some(item=>item.box===target))return;
   this.#render();
   this.dispatchEvent(new CustomEvent('koma-proof-selection',{
    bubbles:true,detail:{selected:this.selection}
   }));
  },{signal});
  this.#form.addEventListener('reset',event=>setTimeout(()=>{
   if(!event.defaultPrevented&&!signal.aborted)this.#render();
  },0),{signal});
  this.#render();
 }

 disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;}

 get selection(){return this.#rows.filter(({box})=>box.checked&&!box.disabled).map(({box})=>box.value);}

 #render(){
  const filter=simplified(this.#filter.value).split(/\s+/).filter(Boolean);
  let visible=0,eligible=0,selectedVisible=0,selectedHidden=0;
  for(const {row,box,text} of this.#rows){
   const show=filter.every(term=>text.includes(term));
   row.hidden=!show;
   if(box.disabled)box.checked=false;
   if(show){
    visible++;
    if(!box.disabled){eligible++;if(box.checked)selectedVisible++;}
   }else if(!box.disabled&&box.checked)selectedHidden++;
   row.toggleAttribute('data-selected',box.checked&&!box.disabled);
  }
  this.#master.disabled=eligible===0;
  this.#master.checked=eligible>0 && selectedVisible===eligible;
  this.#master.indeterminate=selectedVisible>0 && selectedVisible<eligible;
  this.querySelector('[data-empty]').hidden=visible!==0;
  this.querySelector('[data-count]').textContent=`${selectedVisible+selectedHidden} selected · ${selectedVisible} of ${eligible} available shown${selectedHidden?` · ${selectedHidden} outside filter`:''}.`;
 }
}

if(!customElements.get('koma-proof-row-select'))customElements.define('koma-proof-row-select',KomaProofRowSelect);
