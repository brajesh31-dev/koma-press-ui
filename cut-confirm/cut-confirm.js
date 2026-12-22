export class KomaCutConfirm extends HTMLElement {
  #stack; #dialog; #cancel; #accept; #target; #nextFocus; #undo; #empty; #title; #status; #count; #fallback;
  #history=[]; #listeners;
  get draftIds(){return this.#rows().map(row=>row.dataset.draft);}

  connectedCallback(){
    this.#stack=this.querySelector('[data-stack]');
    this.#dialog=this.querySelector('dialog[data-confirm]');
    this.#cancel=this.querySelector('[data-cancel]');
    this.#accept=this.querySelector('[data-accept]');
    this.#undo=this.querySelector('[data-undo]');
    this.#title=this.querySelector('[data-confirm-title]');
    this.#status=this.querySelector('[data-status]');
    this.#count=this.querySelector('[data-count]');
    this.#empty=this.querySelector('[data-empty]');
    this.#fallback=this.querySelector('[data-empty-focus]');
    if([this.#stack,this.#dialog,this.#cancel,this.#accept,this.#undo,this.#title,this.#status,this.#count,this.#empty,this.#fallback].some(node=>!node))return;
    this.#listeners?.abort();
    this.#listeners=new AbortController();
    const opts={signal:this.#listeners.signal};

    this.#stack.addEventListener('click',event=>{
      const button=event.target.closest('[data-cut]');
      const row=button?.closest('[data-draft]');
      if(!row||row.parentElement!==this.#stack||this.#dialog.open)return;
      // A previous native close event may still be queued. The new dialog owns fresh state.
      this.#title.textContent=this.#name(row);
      this.#nextFocus=button;
      this.#target=row;
      this.#dialog.showModal();
      this.#cancel.focus();
    },opts);
    this.#cancel.addEventListener('click',()=>this.#finish(),opts);
    this.#dialog.addEventListener('cancel',event=>{event.preventDefault();this.#finish();},opts);
    this.#accept.addEventListener('click',()=>this.#remove(),opts);
    this.#dialog.addEventListener('close',()=>{
      // A queued close from the previous modal must not dismiss a newer modal.
      if(this.#dialog.open||!this.#target)return;
      this.#finish(false);
    },opts);
    this.#undo.addEventListener('click',()=>this.#restore(),opts);
    this.#sync();
  }

  disconnectedCallback(){
    this.#listeners?.abort();
    if(this.#dialog?.open)this.#dialog.close();
    this.#target=null;this.#nextFocus=null;
  }

  #finish(close=true){
    const focus=this.#nextFocus;
    this.#nextFocus=null;
    this.#target=null;
    if(close&&this.#dialog.open)this.#dialog.close();
    if(this.isConnected)(focus?.isConnected?focus:this.#fallback).focus();
  }

  #rows(){return this.#stack?Array.from(this.#stack.children).filter(row=>row.hasAttribute('data-draft')):[];}
  #name(row){return row.querySelector('[data-title]')?.textContent.trim()||'Untitled draft';}
  #sync(){
    const count=this.#rows().length;
    this.#count.textContent=`${count} draft${count===1?'':'s'}`;
    this.#empty.hidden=count>0;
    this.#undo.hidden=!this.#history.length;
  }
  #remove(){
    if(!this.#dialog.open||!this.#target)return;
    const row=this.#target, index=this.#rows().indexOf(row);
    if(index<0){this.#finish();return;}
    this.#history.push({row,index});
    row.remove();
    this.#sync();
    const remaining=this.#rows();
    this.#nextFocus=(remaining[index]||remaining[index-1])?.querySelector('[data-cut]')||this.#undo;
    this.#status.textContent=`${this.#name(row)} removed. Undo cut to restore it.`;
    this.#finish();
    this.#emit('remove',row,index);
  }
  #restore(){
    const entry=this.#history.pop();
    if(!entry)return;
    const {row,index}=entry;
    this.#stack.insertBefore(row,this.#rows()[index]||null);
    this.#sync();
    this.#status.textContent=`${this.#name(row)} restored.`;
    row.querySelector('[data-cut]')?.focus();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      row.animate([{transform:'translateX(-10px)',backgroundColor:'#f1c4a2'},{transform:'translateX(0)',backgroundColor:'#fff6e7'}],{duration:340,easing:'cubic-bezier(.15,.72,.24,1)'});
    }
    this.#emit('restore',row,index);
  }
  #emit(action,row,index){
    this.dispatchEvent(new CustomEvent('koma-draft-change',{bubbles:true,detail:{action,id:row.dataset.draft,index,draftIds:this.draftIds}}));
  }
}
if(!customElements.get('koma-cut-confirm'))customElements.define('koma-cut-confirm',KomaCutConfirm);
