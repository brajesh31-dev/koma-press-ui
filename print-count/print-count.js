export class KomaPrintCount extends HTMLElement {
  #input; #total; #minus; #plus; #cents; #format; #last; #listeners;

  connectedCallback() {
    this.#input=this.querySelector('input[type=number]');
    this.#total=this.querySelector('[data-total]');
    this.#minus=this.querySelector('[data-decrease]');
    this.#plus=this.querySelector('[data-increase]');
    this.#cents=Number(this.dataset.unitCents);
    if (!(this.#input && this.#total && this.#minus && this.#plus) ||
        !/^\d+$/.test(this.dataset.unitCents ?? '') || !Number.isSafeInteger(this.#cents)) return;
    try {
      this.#format=new Intl.NumberFormat(this.lang || document.documentElement.lang || 'en',{
        style:'currency',currency:this.dataset.currency || 'USD',minimumFractionDigits:2,maximumFractionDigits:2
      });
    } catch { return; }
    this.#listeners?.abort();
    this.#listeners=new AbortController();
    const opts={signal:this.#listeners.signal};
    this.#last=this.value;
    this.#input.addEventListener('input',()=>this.#render(),opts);
    this.#input.addEventListener('change',()=>this.#commit(),opts);
    this.#minus.addEventListener('click',()=>this.#step(-1),opts);
    this.#plus.addEventListener('click',()=>this.#step(1),opts);
    this.#input.form?.addEventListener('reset',()=>queueMicrotask(()=>{
      if (!this.isConnected) return;
      this.#last=this.value;
      this.#render();
    }),opts);
    this.#render();
  }
  disconnectedCallback() { this.#listeners?.abort(); }

  get value() {
    const n=this.#input?.valueAsNumber;
    return Number.isSafeInteger(n) && this.#input.validity.valid ? n : null;
  }
  get subtotalCents() {
    const qty=this.value;
    const cents=qty*this.#cents;
    return qty!==null && Number.isSafeInteger(cents) ? cents : null;
  }
  #step(delta) {
    const { min,max }=this.#input;
    const value=this.value;
    const next=value===null ? (delta>0?Number(min):Number(max)) : value+delta;
    if (!Number.isSafeInteger(next) || next<Number(min) || next>Number(max)) return;
    this.#input.valueAsNumber=next;
    this.#input.dispatchEvent(new Event('input',{bubbles:true}));
    this.#input.dispatchEvent(new Event('change',{bubbles:true}));
  }
  #commit() {
    this.#render();
    const quantity=this.value;
    if(quantity===null || quantity===this.#last) return;
    this.#last=quantity;
    this.dispatchEvent(new CustomEvent('koma-quantity-change',{
      bubbles:true,detail:{quantity,subtotalCents:this.subtotalCents}
    }));
  }
  #render() {
    const v=this.value;
    const subtotal=this.subtotalCents;
    this.#minus.setAttribute('aria-disabled',String(v!==null && v<=Number(this.#input.min)));
    this.#plus.setAttribute('aria-disabled',String(v!==null && v>=Number(this.#input.max)));
    this.#input.setAttribute('aria-invalid',String(v===null));
    this.#total.value=subtotal===null?'—':this.#format.format(subtotal/100);
    this.style.setProperty('--paper-lift',Math.min(12,Math.max(0,v??0))*1.65+'px');
  }
}
if (!customElements.get('koma-print-count')) customElements.define('koma-print-count',KomaPrintCount);
