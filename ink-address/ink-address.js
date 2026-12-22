const normalize=value=>value.normalize('NFKC').replace(/[\s-]/g,'');
export class KomaInkAddress extends HTMLElement {
  #field; #marks; #error; #abort; #showError=false;
  get value(){return this.#field?.value??'';}
  get valid(){return this.#field?.validity.valid??false;}
  connectedCallback(){
    this.#field=this.querySelector('input[type=text]');
    this.#marks=Array.from(this.querySelectorAll('.ink-marks i'));
    this.#error=this.querySelector('[data-error]');
    if(!this.#field||!this.#error)return;
    this.#abort?.abort();this.#abort=new AbortController();
    const opts={signal:this.#abort.signal};
    this.#field.addEventListener('input',e=>{if(!e.isComposing)this.#sync();},opts);
    this.#field.addEventListener('compositionend',()=>this.#sync(),opts);
    this.#field.addEventListener('paste',e=>{
      const original=e.clipboardData?.getData('text/plain');
      if(original===undefined||original==='')return;
      const cleaned=normalize(original);
      if(cleaned===original)return;
      e.preventDefault();
      const field=this.#field;
      field.setRangeText(cleaned,field.selectionStart,field.selectionEnd,'end');
      field.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertFromPaste',data:cleaned}));
    },opts);
    this.#field.addEventListener('blur',()=>{
      this.#showError=this.#showError||this.value.length>0;
      this.#sync();
    },opts);
    this.#field.addEventListener('invalid',()=>{this.#showError=true;this.#sync();},opts);
    this.#field.form?.addEventListener('reset',e=>requestAnimationFrame(()=>{
      if(!e.defaultPrevented&&this.isConnected){this.#showError=false;this.#sync();}
    }),opts);
    this.#sync();
  }
  disconnectedCallback(){this.#abort?.abort();}
  #sync(){
    const field=this.#field,before=field.value,after=normalize(before);
    if(after!==before){
      const start=normalize(before.slice(0,field.selectionStart)).length;
      const end=normalize(before.slice(0,field.selectionEnd)).length;
      const direction=field.selectionDirection;
      field.value=after;field.setSelectionRange(start,end,direction);
    }
    this.#marks.forEach((mark,i)=>mark.toggleAttribute('data-inked',/^[0-9]$/.test(field.value.charAt(i))));
    const invalid=this.#showError&&!this.valid;
    field.setAttribute('aria-invalid',String(invalid));
    this.#error.hidden=!invalid;
    this.#error.textContent=invalid?'Enter exactly six digits.':'';
  }
}
if(!customElements.get('koma-ink-address'))customElements.define('koma-ink-address',KomaInkAddress);
