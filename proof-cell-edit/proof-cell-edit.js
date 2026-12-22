const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const price=cents=>money.format(cents/100);
const min=1,max=99;
function validQuantity(value){return Number.isInteger(value)&&value>=min&&value<=max;}

export class KomaProofCellEdit extends HTMLElement {
  #abort;#tbody;#total;#error;#status;#undo;#template;#entry;#preview;#editor;#rows=[];#history=[];
  get lines(){
    return this.#rows.map(item=>{
      const quantity=Number(item.field.value);
      return {id:item.row.dataset.row,quantity,subtotalCents:quantity*item.unitCents};
    });
  }
  get totalCents(){return this.lines.reduce((total,line)=>total+line.subtotalCents,0);}

  connectedCallback(){
    this.#tbody=this.querySelector('tbody');
    this.#total=this.querySelector('[data-total]');
    this.#error=this.querySelector('[data-error]');
    this.#status=this.querySelector('[data-status]');
    this.#undo=this.querySelector('[data-undo]');
    this.#template=this.querySelector('template[data-editor]');
    this.#entry=this.querySelector('[data-entry]');
    this.#preview=this.querySelector('[data-preview]');
    if([this.#tbody,this.#total,this.#error,this.#status,this.#undo,this.#template,this.#entry,this.#preview].some(node=>!node))return;
    this.#rows=Array.from(this.#tbody.querySelectorAll('tr[data-row]'),row=>({
      row,
      unitCents:Number(row.dataset.unitCents),
      name:row.querySelector('th').textContent.trim(),
      cell:row.querySelector('[data-quantity]'),
      field:row.querySelector('input[type=hidden]'),
      button:row.querySelector('[data-edit]'),
      subtotal:row.querySelector('[data-subtotal]')
    }));
    const ids=new Set(this.#rows.map(item=>item.row.dataset.row));
    const maxTotal=this.#rows.reduce((total,item)=>total+item.unitCents*max,0);
    if(ids.size!==this.#rows.length||!Number.isSafeInteger(maxTotal)||
       this.#rows.some(item=>![item.cell,item.field,item.button,item.subtotal].every(Boolean)||
         !/^\d+$/.test(item.row.dataset.unitCents)||!Number.isSafeInteger(item.unitCents)||
         !validQuantity(Number(item.field.value))))return;
    this.#abort?.abort();this.#abort=new AbortController();
    const opts={signal:this.#abort.signal};
    this.#tbody.addEventListener('click',event=>{
      const button=event.target.closest('button');
      const item=this.#rows.find(entry=>entry.row===button?.closest('tr'));
      if(!item)return;
      if(button===item.button)this.#open(item);
      if(button.matches('[data-save]'))this.#save();
      if(button.matches('[data-cancel]'))this.#close()?.button.focus();
    },opts);
    this.#tbody.addEventListener('keydown',event=>this.#keys(event),opts);
    this.#tbody.addEventListener('input',event=>{if(event.target===this.#editor?.input)this.#validation('');},opts);
    this.#undo.addEventListener('click',()=>this.#restore(),opts);
    this.#preview.form?.addEventListener('submit',event=>{
      if(!this.#editor)return;
      event.preventDefault();
      event.stopImmediatePropagation();
      this.#save();
    },{...opts,capture:true});
    this.#render();
  }
  disconnectedCallback(){this.#abort?.abort();this.#close();}

  #open(item){
    this.#close();
    const ui=this.#template.content.firstElementChild.cloneNode(true);
    const input=ui.querySelector('input');
    input.value=item.field.value;
    input.setAttribute('aria-label',`${item.name} quantity`);
    item.button.hidden=true;
    item.cell.append(ui);
    this.#editor={item,ui,input};
    input.focus();
    input.select();
  }
  #close(){
    if(!this.#editor)return null;
    const {item,ui}=this.#editor;
    this.#editor=null;
    ui.remove();
    item.button.hidden=false;
    this.#validation('');
    return item;
  }
  #validation(message){
    if(this.#editor)this.#editor.input.setAttribute('aria-invalid',String(!!message));
    if(!this.#error)return;
    this.#error.hidden=!message;
    this.#error.textContent=message;
  }
  #keys(event){
    if(event.target!==this.#editor?.input||event.isComposing||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.key==='Escape'){
      event.preventDefault();
      this.#close()?.button.focus();
    }else if(event.key==='Enter'){
      event.preventDefault();
      this.#save();
    }else if(event.key==='Tab'){
      event.preventDefault();
      const {item,input}=this.#editor;
      if(validQuantity(input.valueAsNumber))this.#save(false);
      else{
        this.#close();
        this.#status.textContent='Invalid edit discarded. Enter a whole quantity from 1 to 99.';
      }
      const adjacent=this.#rows[this.#rows.indexOf(item)+(event.shiftKey?-1:1)];
      (adjacent?.button||(event.shiftKey?this.#entry:(this.#undo.disabled?this.#preview:this.#undo))).focus();
    }
  }
  #save(focus=true){
    if(!this.#editor)return false;
    const {item,input}=this.#editor;
    const next=input.valueAsNumber;
    if(!validQuantity(next)){
      this.#validation('Enter a whole quantity from 1 to 99.');
      input.focus();return false;
    }
    this.#close();
    const before=Number(item.field.value);
    if(before!==next){
      this.#history.push({item,before});
      item.field.value=String(next);
      this.#render();
      this.#status.textContent=`${item.name} quantity set to ${next}. Proof total ${price(this.totalCents)}.`;
      this.#emit('save',item);
    }
    if(focus)item.button.focus();
    return true;
  }
  #restore(){
    const step=this.#history.pop();
    if(!step)return;
    this.#close();
    const {item,before}=step;
    item.field.value=String(before);
    this.#render();
    this.#status.textContent=`${item.name} restored to ${before}. Proof total ${price(this.totalCents)}.`;
    item.button.focus();
    this.#emit('undo',item);
  }
  #render(){
    for(const item of this.#rows){
      const quantity=Number(item.field.value);
      item.button.textContent=String(quantity);
      item.button.setAttribute('aria-label',`Edit ${item.name} quantity, ${quantity}`);
      item.subtotal.textContent=price(quantity*item.unitCents);
    }
    this.#total.value=price(this.totalCents);
    this.#undo.disabled=!this.#history.length;
  }
  #emit(action,item){
    this.dispatchEvent(new CustomEvent('koma-proof-lines',{
      bubbles:true,detail:{action,id:item.row.dataset.row,lines:this.lines,totalCents:this.totalCents}
    }));
  }
}
if(!customElements.get('koma-proof-cell-edit'))customElements.define('koma-proof-cell-edit',KomaProofCellEdit);
