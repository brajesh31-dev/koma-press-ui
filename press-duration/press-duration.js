function bound(value,fallback){
  if(typeof value!=='string' || !/^\d+$/.test(value)) return fallback;
  const number=Number(value);
  return Number.isSafeInteger(number) && number>=0 ? number : fallback;
}

export class KomaPressDuration extends HTMLElement {
  #abort;
  #hours;
  #minutes;
  #canonical;
  #output;
  #min;
  #max;
  #value=null;

  connectedCallback(){
    if(this.#abort) return;
    const local=selector=>[...this.querySelectorAll(selector)].find(el=>el.closest('koma-press-duration')===this);
    this.#hours=local('input[type=number][data-duration-hours]');
    this.#minutes=local('input[type=number][data-duration-minutes]');
    this.#canonical=local('input[type=hidden][data-duration-value][name]');
    this.#output=local('[data-duration-output]');
    if(!this.#hours || !this.#minutes || !this.#canonical) return;
    this.#min=bound(this.getAttribute('min'),0);
    this.#max=Math.max(this.#min,bound(this.getAttribute('max'),1440));
    this.#hours.min='0';
    this.#hours.max=String(Math.floor(this.#max/60));
    this.#hours.step='1';
    this.#hours.required=true;
    this.#minutes.min='0';
    this.#minutes.max='59';
    this.#minutes.step='1';
    this.#minutes.required=true;
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    for(const field of [this.#hours,this.#minutes]){
      field.addEventListener('input',()=>this.#update(true),{signal});
      field.addEventListener('change',()=>this.#update(true),{signal});
    }
    this.#hours.form?.addEventListener('reset',event=>setTimeout(()=>{
      if(!signal.aborted && !event.defaultPrevented) this.#update(true);
    },0),{signal});
    this.#update(false);
  }

  disconnectedCallback(){this.#abort?.abort();this.#abort=undefined;}

  get value(){return this.#value;}

  setMinutes(value){
    if(!this.#abort || !Number.isSafeInteger(value) || value<this.#min || value>this.#max) return false;
    this.#hours.value=String(Math.floor(value/60));
    this.#minutes.value=String(value%60);
    this.#update(false);
    return true;
  }

  #update(notify){
    const previous=this.#value, hours=this.#hours, minutes=this.#minutes;
    minutes.setCustomValidity('');
    let invalid=null, message='';
    if(!hours.validity.valid){invalid=hours;message=`Use whole hours from 0 to ${hours.max}.`;}
    else if(!minutes.validity.valid){invalid=minutes;message='Use whole minutes from 0 to 59.';}
    const total=hours.valueAsNumber*60+minutes.valueAsNumber;
    if(!invalid && (!Number.isSafeInteger(total) || total<this.#min || total>this.#max)){
      invalid=minutes;
      message=`Enter ${this.#min}–${this.#max} total minutes.`;
      minutes.setCustomValidity(message);
    }
    this.#value=invalid?null:total;
    for(const field of [hours,minutes]) field.setAttribute('aria-invalid',String(field===invalid));
    this.toggleAttribute('data-invalid',Boolean(invalid));
    this.#canonical.disabled=Boolean(invalid);
    this.#canonical.value=invalid?'':String(total);
    const label=message || `${total} total ${total===1?'minute':'minutes'}`;
    if(this.#output && this.#output.textContent!==label) this.#output.textContent=label;
    if(notify && previous!==this.#value){
      this.dispatchEvent(new CustomEvent('koma-duration',{
        bubbles:true,composed:true,detail:{minutes:this.#value,previous}
      }));
    }
  }
}
if(!customElements.get('koma-press-duration')) customElements.define('koma-press-duration',KomaPressDuration);

const demo=document.querySelector('.press-duration-demo .duration-form');
if(demo){
  const status=demo.querySelector('.duration-demo-status');
  const submit=demo.querySelector('button[type=submit]');
  submit.disabled=false;
  demo.addEventListener('submit',event=>{
    event.preventDefault();
    const value=new FormData(demo).get('pressMinutes');
    if(value!==null) status.textContent=`Recorded locally: pressMinutes = ${value}.`;
  });
  demo.addEventListener('input',()=>{status.textContent='';});
  demo.addEventListener('reset',()=>{status.textContent='';});
}
