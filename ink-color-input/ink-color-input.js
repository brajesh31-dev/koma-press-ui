let serial = 0;
const defaultInk = "#a12d20";
const invalidMessage = "Enter six hex digits, for example #3a6284.";
const parse = value => {
  if(typeof value!=="string") return null;
  const match=/^#?([\da-f]{6})$/i.exec(value.trim());
  return match ? "#"+match[1].toLowerCase() : null;
};

export class KomaInkColorInput extends HTMLElement {
  static observedAttributes = ["name"];
  #color;
  #hex;
  #proof;
  #valueLabel;
  #status;
  #initial;
  #value;
  #form;
  #reset=event=>{
    queueMicrotask(()=>{
      if(event.defaultPrevented || !this.isConnected) return;
      this.#set(this.#initial,"reset",false,true);
    });
  };

  connectedCallback(){
    if(!this.#color)this.#init();
    this.#form=this.closest("form");
    this.#form?.addEventListener("reset",this.#reset);
  }

  disconnectedCallback(){
    this.#form?.removeEventListener("reset",this.#reset);
    this.#form=null;
  }

  attributeChangedCallback(){
    if(this.#color)this.#color.name=this.getAttribute("name") || "ink";
  }

  #init(){
    const uid="koma-ink-color-"+ ++serial;
    this.#initial=parse(this.getAttribute("value")) || defaultInk;
    this.innerHTML=`
      <section class="ink-color-mixer" aria-labelledby="${uid}-label">
        <header><p class="ink-color-kicker">PRESS SPECIMEN</p><h2 id="${uid}-label">Mix record</h2></header>
        <div class="ink-color-proof" aria-hidden="true"><span>INK</span><svg viewBox="0 0 80 22" role="presentation" focusable="false"><path d="M2 14c13-7 23 5 34-2 15-9 30-9 42-5M9 20C28 6 44 15 68 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></div>
        <p class="ink-color-sample-value">CURRENT INK <output class="ink-color-value"></output></p>
        <div class="ink-color-fields">
          <div><label for="${uid}-picker">Color picker</label><input id="${uid}-picker" type="color"></div>
          <div><label for="${uid}-hex">Hex value</label><input id="${uid}-hex" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" aria-describedby="${uid}-help ${uid}-error"></div>
        </div>
        <p class="ink-color-help" id="${uid}-help">Six digits, with or without #. A bad draft keeps the previous mix.</p>
        <p class="ink-color-status" id="${uid}-error" role="status" aria-live="polite"></p>
      </section>`;
    this.#color=this.querySelector("input[type=color]");
    this.#hex=this.querySelector("input[type=text]");
    this.#proof=this.querySelector(".ink-color-proof");
    this.#status=this.querySelector("[role=status]");
    this.#valueLabel=this.querySelector(".ink-color-value");
    this.#color.name=this.getAttribute("name")||"ink";
    this.#color.defaultValue=this.#initial;
    this.#hex.defaultValue=this.#initial;
    this.#set(this.#initial,"initial",false,true);
    const syncPicker=()=>this.#set(parse(this.#color.value),"picker",true,true);
    this.#color.addEventListener("input",syncPicker);
    this.#color.addEventListener("change",syncPicker);
    this.#hex.addEventListener("input",()=>{
      const normalized=parse(this.#hex.value);
      if(normalized) this.#set(normalized,"text",true,false);
      else this.#validity(false);
    });
    this.#hex.addEventListener("blur",()=>{
      const normalized=parse(this.#hex.value);
      if(normalized)this.#set(normalized,"text",true,true);
    });
  }

  get value(){return this.#value ?? parse(this.getAttribute("value")) ?? defaultInk;}

  set value(next) {
    const normalized=parse(next);
    if(!normalized) throw new TypeError(invalidMessage);
    if(!this.#color) this.setAttribute("value",normalized);
    else this.#set(normalized,"api",false,true);
  }

  #validity(valid){
    this.#hex.setCustomValidity(valid?"":invalidMessage);
    this.#hex.setAttribute("aria-invalid",String(!valid));
    const text=valid?"":invalidMessage;
    if(this.#status.textContent!==text)this.#status.textContent=text;
  }

  #set(next,source,notify,writeText) {
    if(!next)return;
    const changed=next!==this.#value;
    this.#value=next;
    if(this.#color.value!==next)this.#color.value=next;
    if(writeText && this.#hex.value!==next)this.#hex.value=next;
    this.#proof.style.setProperty("--picked-ink",next);
    this.#valueLabel.textContent=next;
    this.#validity(true);
    if(changed && notify)this.dispatchEvent(new CustomEvent("koma-color-change",{bubbles:true,detail:{value:next,source}}));
  }
}
if(!customElements.get("koma-ink-color-input"))customElements.define("koma-ink-color-input",KomaInkColorInput);
