const minimumPanel = 150;
const gutter = 8;

export class KomaOffsetGrid extends HTMLElement {
  #observer;
  #controller;
  #grid;
  #form;
  #radios;
  #status;
  #requested = 3;
  #default = 3;
  #maximum = 1;
  #columns = 1;

  connectedCallback(){
    if(this.#controller) return;
    this.#grid=this.querySelector('.offset-grid');
    this.#form=this.querySelector('form');
    this.#radios=[...this.querySelectorAll('input[type="radio"][name="columns"]')];
    this.#status=this.querySelector('[role="status"]');
    if(!this.#grid || !this.#form || !this.#radios.length || !this.#status) return;
    const active=this.#radios.find(r=>r.defaultChecked);
    this.#default=Number(active?.value)||1;
    this.#requested=this.#default;
    this.#controller=new AbortController();
    const {signal}=this.#controller;
    this.#form.addEventListener('submit',e=>e.preventDefault(),{signal});
    this.#form.addEventListener('change',({target})=>{
      if(!this.#radios.includes(target) || target.disabled) return;
      this.#requested=Number(target.value);
      this.#draw('selection');
    },{signal});
    this.#form.addEventListener('reset',e=>setTimeout(()=>{
      if(signal.aborted || e.defaultPrevented)return;
      this.#requested=this.#default;
      this.#draw('reset');
    },0),{signal});
    const measure=()=>{
      const width=this.#grid.clientWidth;
      const maximum=Math.max(1,Math.min(4,Math.floor((width+gutter)/(minimumPanel+gutter))));
      if(maximum===this.#maximum)return;
      this.#maximum=maximum;
      this.#draw('resize');
    };
    this.#draw('');
    if(typeof ResizeObserver==='function'){
      this.#observer=new ResizeObserver(measure);
      this.#observer.observe(this.#grid);
    }else window.addEventListener('resize',measure,{signal});
    measure();
  }

  disconnectedCallback(){
    this.#observer?.disconnect();
    this.#observer=undefined;
    this.#controller?.abort();
    this.#controller=undefined;
  }

  get columns(){return this.#columns;}
  get availableColumns(){return this.#maximum;}

  #draw(reason){
    const columns=Math.min(this.#maximum,this.#requested);
    const changed=columns!==this.#columns;
    const focused=this.#radios.find(r=>r===document.activeElement);
    this.#columns=columns;
    this.#grid.style.setProperty('--offset-columns',String(columns));
    for(const radio of this.#radios) radio.disabled=Number(radio.value)>this.#maximum;
    const current=this.#radios.find(r=>Number(r.value)===columns);
    if(current)current.checked=true;
    if(focused?.disabled)current?.focus({preventScroll:true});
    const restricted=this.#maximum===1 ? 'only 1 fits here' : `1–${this.#maximum} fit here`;
    this.#status.textContent=`${columns} ${columns===1?'column':'columns'} · ${restricted}${columns<this.#requested?`; ${this.#requested} restored when space allows`:''}.`;
    if(changed){
      this.#grid.classList.remove('offset-reflow');
      void this.#grid.offsetHeight;
      this.#grid.classList.add('offset-reflow');
    }
    if(reason && (changed || reason==='selection'))
      this.dispatchEvent(new CustomEvent('koma-grid',{
        bubbles:true,detail:{columns,maxColumns:this.#maximum,requested:this.#requested,reason}
      }));
  }
}
if(!customElements.get('koma-offset-grid'))customElements.define('koma-offset-grid',KomaOffsetGrid);
