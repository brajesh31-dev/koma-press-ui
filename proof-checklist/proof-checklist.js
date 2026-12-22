export class KomaProofChecklist extends HTMLElement {
  #master; #count; #abort;
  #tasks(){return Array.from(this.querySelectorAll('input[type=checkbox][data-task]'));}
  #available(){return this.#tasks().filter(task=>!task.matches(':disabled'));}
  get values(){return this.#available().filter(task=>task.checked).map(task=>task.value);}

  connectedCallback(){
    this.#master=this.querySelector('input[type=checkbox][data-master]');
    this.#count=this.querySelector('[data-count]');
    if(!this.#master||!this.#count)return;
    this.#abort?.abort();this.#abort=new AbortController();
    const options={signal:this.#abort.signal};
    this.addEventListener('change',event=>{
      if(event.target===this.#master){
        const available=this.#available();
        const target=this.#master.checked;
        const changed=available.some(task=>task.checked!==target);
        for(const task of available)task.checked=target;
        this.refresh();
        if(changed)this.#emit(target?'all':'none');
      }else if(this.#tasks().includes(event.target)){
        this.refresh();
        if(!event.target.matches(':disabled'))this.#emit('single');
      }
    },options);
    this.#master.form?.addEventListener('reset',event=>requestAnimationFrame(()=>{
      if(this.isConnected&&!event.defaultPrevented)this.refresh();
    }),options);
    this.refresh();
  }

  disconnectedCallback(){this.#abort?.abort();}
  refresh(){
    if(!this.#master||!this.#count)return;
    const available=this.#available(), complete=available.filter(task=>task.checked).length;
    this.#master.checked=available.length>0&&complete===available.length;
    this.#master.indeterminate=complete>0&&complete<available.length;
    this.#master.disabled=!available.length;
    const status=`${complete} / ${available.length} complete`;
    if(this.#count.textContent!==status)this.#count.textContent=status;
  }
  #emit(action){
    const values=this.values;
    this.dispatchEvent(new CustomEvent('koma-proof-checks',{
      bubbles:true,detail:{action,values,complete:values.length,total:this.#available().length}
    }));
  }
}
if(!customElements.get('koma-proof-checklist'))customElements.define('koma-proof-checklist',KomaProofChecklist);
