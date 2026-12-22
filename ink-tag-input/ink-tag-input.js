let serial = 0;
const graphemes = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined,{granularity:"grapheme"}) : null;
const size = (text) => graphemes ? Array.from(graphemes.segment(text)).length : Array.from(text).length;
const normalize = (value) => String(value ?? "").normalize("NFC").trim().replace(/\s+/gu," ");
const key = (value) => value.toLowerCase();
const number = (value, fallback, max) => {
  if (value === null) return fallback;
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= max ? n : fallback;
};

export class KomaInkTagInput extends HTMLElement {
  static observedAttributes = ["name"];
  #initial = [];
  #tags = [];
  #input;
  #list;
  #hidden;
  #status;
  #count;
  #clear;
  #form;
  #serial = 0;
  #limit;
  #length;
  #reset = (event) => {
    queueMicrotask(()=>{
      if(event.defaultPrevented || !this.isConnected) return;
      this.#tags = this.#initial.map(value=>({value,id:++this.#serial}));
      this.#input.value = "";
      this.#setStatus("Tags reset.");
      this.#render();
    });
  };

  connectedCallback() {
    if(!this.#input) this.#init();
    this.#form = this.closest("form");
    this.#form?.addEventListener("reset",this.#reset);
  }

  disconnectedCallback() {
    this.#form?.removeEventListener("reset",this.#reset);
    this.#form = null;
  }

  attributeChangedCallback() {
    if(this.#hidden) this.#syncHidden();
  }

  #init() {
    this.#limit = number(this.getAttribute("max-tags"), 6, 100);
    this.#length = number(this.getAttribute("max-length"), 24, 250);
    const uid = "koma-ink-tags-" + (++serial);
    this.innerHTML = `
      <div class="ink-tag-shell">
        <header class="ink-tag-title"><label for="${uid}-input">Filing labels</label><span class="ink-tag-count"></span></header>
        <ul class="ink-tag-list" aria-label="Current tags"></ul>
        <div class="ink-tag-entry">
          <input type="text" id="${uid}-input" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="Add a label…" aria-describedby="${uid}-help ${uid}-status">
          <button type="button" class="ink-tag-add">File label</button>
        </div>
        <div class="ink-tag-footer">
          <p id="${uid}-help">Enter or comma to file. Backspace on empty removes the last tag. Up to ${this.#length} characters per label.</p>
          <button type="button" class="ink-tag-clear">Clear tags</button>
        </div>
        <p class="ink-tag-status" id="${uid}-status" role="status" aria-live="polite"></p>
        <div class="ink-tag-hidden" hidden></div>
      </div>`;
    this.#input = this.querySelector(".ink-tag-entry input");
    this.#list = this.querySelector(".ink-tag-list");
    this.#count = this.querySelector(".ink-tag-count");
    this.#clear = this.querySelector(".ink-tag-clear");
    this.#status = this.querySelector(".ink-tag-status");
    this.#hidden = this.querySelector(".ink-tag-hidden");
    const initial = (this.getAttribute("initial-tags") || "").split(",").map(normalize);
    const distinct = new Set();
    this.#initial = initial.filter(value=>{
      if(!value || size(value)>this.#length || distinct.has(key(value))) return false;
      distinct.add(key(value));
      return true;
    }).slice(0,this.#limit);
    this.#tags = this.#initial.map(value=>({value,id:++this.#serial}));
    this.querySelector(".ink-tag-add").addEventListener("click",()=>this.#file(true));
    this.#input.addEventListener("input",()=>this.#setStatus(""));
    this.#input.addEventListener("keydown",event=>{
      if(event.isComposing || event.keyCode===229) return;
      if(event.key==="Enter" || event.key===",") {
        event.preventDefault();
        this.#file(false);
      } else if(event.key==="Backspace" && !this.#input.value && this.#tags.length) {
        event.preventDefault();
        this.#removeAt(this.#tags.length-1);
      }
    });
    this.#clear.addEventListener("click",()=>{
      if(this.clear()) this.#input.focus();
    });
    this.#render();
  }

  get tags() { return this.#tags.map(tag=>tag.value); }

  add(value) {
    if(!this.#input) throw new Error("Connect the tag input before using add()");
    const text=normalize(value);
    const duplicate=this.#tags.some(tag=>key(tag.value)===key(text));
    const error=!text ? "Enter a label first." :
      text.includes(",") ? "A label cannot contain a comma." :
      size(text)>this.#length ? "Use at most "+this.#length+" characters." :
      duplicate ? "That label is already filed." :
      this.#tags.length>=this.#limit ? "The case is full. Remove a label first." : "";
    if(error){this.#setStatus(error,true);return false;}
    const id=++this.#serial;
    this.#tags.push({id,value:text});
    this.#render(id);
    this.#setStatus("Filed “"+text+"”.");
    this.#change("add",text);
    return true;
  }

  remove(value) {
    const normalized=key(normalize(value));
    return this.#removeAt(this.#tags.findIndex(tag=>key(tag.value)===normalized));
  }

  clear() {
    if(!this.#tags.length) return false;
    this.#tags=[];
    this.#render();
    this.#setStatus("All labels cleared.");
    this.#change("clear",null);
    return true;
  }

  #file(restoreFocus) {
    const added=this.add(this.#input.value);
    if(added) this.#input.value="";
    if(restoreFocus) this.#input.focus();
  }

  #removeAt(index) {
    if(index<0 || index>=this.#tags.length) return false;
    const current=this.#list.children[index];
    const focused=current.contains(this.ownerDocument.activeElement);
    const [{value}]=this.#tags.splice(index,1);
    this.#render();
    this.#setStatus("Removed “"+value+"”.");
    if(focused) {
      const neighbor=this.#list.children[Math.min(index,this.#tags.length-1)];
      (neighbor?.querySelector("button") || this.#input).focus();
    }
    this.#change("remove",value);
    return true;
  }

  #setStatus(message, invalid=false) {
    this.#status.textContent=message;
    this.#input.setAttribute("aria-invalid",String(invalid));
  }

  #change(action,value) {
    this.dispatchEvent(new CustomEvent("koma-tags-change",{bubbles:true,detail:{action,value,tags:this.tags}}));
  }

  #syncHidden() {
    const name=this.getAttribute("name") || "tag";
    this.#hidden.replaceChildren(...this.#tags.map(tag=>{
      const input=this.ownerDocument.createElement("input");
      input.type="hidden";
      input.name=name;
      input.value=tag.value;
      return input;
    }));
  }

  #render(inkedId) {
    const existing=new Map(Array.from(this.#list.children).map(item=>[Number(item.dataset.tagId),item]));
    const kept=new Set(this.#tags.map(tag=>tag.id));
    for(const [id,item] of existing) if(!kept.has(id)) item.remove();
    for(const tag of this.#tags) {
      if(existing.has(tag.id)) continue;
      const item=this.ownerDocument.createElement("li");
      item.dataset.tagId=tag.id;
      item.className="ink-tag-chip";
      if(tag.id===inkedId) item.classList.add("ink-tag-new");
      const eyelet=this.ownerDocument.createElement("span");
      eyelet.className="ink-tag-eyelet";
      eyelet.setAttribute("aria-hidden","true");
      const text=this.ownerDocument.createElement("span");
      text.textContent=tag.value;
      const button=this.ownerDocument.createElement("button");
      button.type="button";
      button.textContent="×";
      button.setAttribute("aria-label","Remove "+tag.value);
      button.addEventListener("click",()=>this.#removeAt(this.#tags.findIndex(entry=>entry.id===tag.id)));
      item.append(eyelet,text,button);
      this.#list.append(item);
    }
    this.#list.hidden=!this.#tags.length;
    this.#count.textContent=this.#tags.length+" / "+this.#limit+" filed";
    this.#clear.disabled=!this.#tags.length;
    this.#syncHidden();
  }
}
if(!customElements.get("koma-ink-tag-input")) customElements.define("koma-ink-tag-input",KomaInkTagInput);
