const labels = new Map([
  ['ltr', 'Both paragraphs start on the left.'],
  ['rtl', 'Both paragraphs start on the right.'],
  ['auto', 'Auto follows each paragraph’s first strong character.'],
]);

export class KomaTextDirection extends HTMLElement {
  #abort;
  #form;
  #samples = [];
  #status;
  #mode;

  connectedCallback() {
    if(this.#abort) return;
    const inside=selector=>[...this.querySelectorAll(selector)].filter(el=>el.closest('koma-text-direction')===this);
    this.#form=inside('form[data-direction-form]')[0];
    this.#samples=inside('[data-direction-sample]');
    this.#status=inside('[data-direction-status]')[0];
    if(!this.#form || !this.#samples.length) return;
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    const selected=()=>this.#form.elements.namedItem('direction')?.value;
    this.#form.addEventListener('change',event=>{
      if(event.target.matches('input[type=radio][name=direction]')) this.#apply(selected(),true);
    },{signal});
    // Read the radio after the native reset default action has run.
    this.#form.addEventListener('reset',event=>setTimeout(()=>{
      if(!signal.aborted && !event.defaultPrevented) this.#apply(selected(),true);
    },0),{signal});
    this.#form.addEventListener('submit',event=>event.preventDefault(),{signal});
    this.#apply(selected(),false);
  }

  disconnectedCallback(){this.#abort?.abort();this.#abort=undefined;}
  get direction(){return this.#mode;}

  setDirection(direction){
    if(!this.#abort || !labels.has(direction)) return false;
    const matching=[...this.#form.elements].find(el=>el.matches?.('input[type=radio][name=direction]')
      && el.value===direction && !el.disabled);
    if(!matching) return false;
    matching.checked=true;
    this.#apply(direction,false);
    return true;
  }

  #apply(direction,notify){
    if(!labels.has(direction)) return;
    const previous=this.#mode;
    this.#mode=direction;
    for(const sample of this.#samples) sample.dir=direction;
    if(this.#status && this.#status.textContent!==labels.get(direction)) this.#status.textContent=labels.get(direction);
    if(notify && previous!==direction) this.dispatchEvent(new CustomEvent('koma-direction',{
      bubbles:true,composed:true,detail:{direction,previous}
    }));
  }
}
if(!customElements.get('koma-text-direction')) customElements.define('koma-text-direction',KomaTextDirection);
