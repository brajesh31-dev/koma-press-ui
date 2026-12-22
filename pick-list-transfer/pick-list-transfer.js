export class KomaPickListTransfer extends HTMLElement {
  static observedAttributes = ["name"];
  #entries = [];
  #defaults = [];
  #chosen = [];
  #checked = {available:new Set(),chosen:new Set()};
  #panes;
  #move;
  #returnButton;
  #clear;
  #status;
  #hidden;
  #form;
  #ready = false;

  #reset = event => {
    queueMicrotask(()=>{
      if(event.defaultPrevented || !this.isConnected) return;
      this.#chosen=[...this.#defaults];
      this.#checked.available.clear();
      this.#checked.chosen.clear();
      this.#render();
      this.#status.textContent="Pick list reset.";
    });
  };

  connectedCallback() {
    if(!this.#ready) this.#init();
    this.#form=this.closest("form");
    this.#form?.addEventListener("reset",this.#reset);
  }

  disconnectedCallback() {
    this.#form?.removeEventListener("reset",this.#reset);
    this.#form=null;
  }

  attributeChangedCallback() {
    if(this.#ready) this.#syncForm();
  }

  #init() {
    this.innerHTML=`
      <div class="koma-pick-panes">
        <fieldset class="koma-pick-pane" data-pane="available">
          <legend>Available <span data-count></span></legend>
          <p class="koma-pick-empty" hidden>No proofs available.</p>
          <ul class="koma-pick-rows"></ul>
          <button type="button" data-move disabled>Move selected to chosen</button>
        </fieldset>
        <fieldset class="koma-pick-pane" data-pane="chosen">
          <legend>Chosen <span data-count></span></legend>
          <p class="koma-pick-empty" hidden>No proofs chosen yet.</p>
          <ul class="koma-pick-rows"></ul>
          <button type="button" data-return disabled>Return selected</button>
        </fieldset>
      </div>
      <div class="koma-pick-bar">
        <p role="status" aria-live="polite"></p>
        <button type="button" data-clear disabled>Clear chosen</button>
      </div>
      <div data-values hidden></div>`;
    this.#panes=Object.fromEntries([...this.querySelectorAll("[data-pane]")].map(pane=>[pane.dataset.pane,pane]));
    this.#move=this.querySelector("[data-move]");
    this.#returnButton=this.querySelector("[data-return]");
    this.#clear=this.querySelector("[data-clear]");
    this.#status=this.querySelector("[role=status]");
    this.#hidden=this.querySelector("[data-values]");
    this.#move.addEventListener("click",()=>this.#transfer("available",true));
    this.#returnButton.addEventListener("click",()=>this.#transfer("chosen",true));
    this.#clear.addEventListener("click",()=>this.clear(true));
    this.#ready=true;
    this.#render();
  }

  configure(options, defaults=[]) {
    if(!Array.isArray(options) || !Array.isArray(defaults)) throw new TypeError("Options and defaults must be arrays");
    const seen=new Set();
    const entries=options.map(option=>{
      if(!option || typeof option.value!=="string" || !option.value || typeof option.label!=="string" || !option.label.trim() || seen.has(option.value)) throw new TypeError("Each option needs a unique string value and a nonempty label");
      seen.add(option.value);
      return {value:option.value,label:option.label,description:String(option.description ?? "")};
    });
    const initial=[...new Set(defaults)].filter(value=>seen.has(value));
    this.#entries=entries;
    this.#defaults=initial;
    this.#chosen=[...initial];
    this.#checked.available.clear();
    this.#checked.chosen.clear();
    if(this.#ready) {
      this.#status.textContent="";
      this.#render();
    }
  }

  get selectedValues() { return [...this.#chosen]; }

  clear(focus=false) {
    if(!this.#chosen.length) return false;
    const values=[...this.#chosen];
    this.#chosen=[];
    this.#checked.chosen.clear();
    if(this.#ready) {
      this.#render(new Set(values),"back");
      this.#status.textContent="All chosen proofs returned.";
      if(focus)this.#focus("available",values[0]);
    }
    this.#emit("clear",values);
    return true;
  }

  #values(pane) {
    if(pane==="chosen") return this.#chosen;
    const chosen=new Set(this.#chosen);
    return this.#entries.map(entry=>entry.value).filter(value=>!chosen.has(value));
  }

  #transfer(source,focus) {
    const values=this.#values(source).filter(value=>this.#checked[source].has(value));
    if (!values.length) return false;
    const forward=source==="available";
    const target=forward ? "chosen" : "available";
    const action=forward ? "choose" : "return";
    const moved=new Set(values);
    this.#chosen=forward ? [...this.#chosen,...values] : this.#chosen.filter(value=>!moved.has(value));
    this.#checked[source].clear();
    this.#render(moved,forward ? "forward" : "back");
    this.#status.textContent=values.length+" "+(values.length===1?"proof ":"proofs ")+(forward?"moved to chosen.":"returned to available.");
    if(focus)this.#focus(target,values[0]);
    this.#emit(action,values);
    return true;
  }

  #emit(action,moved) {
    this.dispatchEvent(new CustomEvent("koma-pick-change",{bubbles:true,detail:{action,moved:[...moved],values:this.selectedValues}}));
  }

  #focus(pane,value) {
    const inputs=this.#panes[pane].querySelectorAll(".koma-pick-checkbox");
    [...inputs].find(input=>input.value===value)?.focus();
  }

  #syncForm() {
    const name=this.getAttribute("name") || "proof";
    this.#hidden.replaceChildren(...this.#chosen.map(value=>{
      const field=this.ownerDocument.createElement("input");
      field.type="hidden";
      field.name=name;
      field.value=value;
      return field;
    }));
  }

  #syncActions() {
    this.#move.disabled=!this.#checked.available.size;
    this.#returnButton.disabled=!this.#checked.chosen.size;
    this.#clear.disabled=!this.#chosen.length;
  }

  #render(moved=new Set(), direction="") {
    const entries=new Map(this.#entries.map(entry=>[entry.value,entry]));
    for(const [name,pane] of Object.entries(this.#panes)){
      const values=this.#values(name);
      pane.querySelector("[data-count]").textContent=String(values.length).padStart(2,"0");
      pane.querySelector(".koma-pick-empty").hidden=Boolean(values.length);
      const list=pane.querySelector(".koma-pick-rows");
      list.hidden=!values.length;
      list.replaceChildren(...values.map(value=>{
        const entry=entries.get(value);
        const li=this.ownerDocument.createElement("li");
        if(moved.has(value)) li.dataset.transfer=direction;
        const label=this.ownerDocument.createElement("label");
        const checkbox=this.ownerDocument.createElement("input");
        checkbox.type="checkbox";
        checkbox.className="koma-pick-checkbox";
        checkbox.value=value;
        checkbox.checked=this.#checked[name].has(value);
        const copy=this.ownerDocument.createElement("span");
        const title=this.ownerDocument.createElement("strong");
        title.textContent=entry.label;
        copy.append(title);
        if(entry.description){
          const description=this.ownerDocument.createElement("small");
          description.textContent=entry.description;
          copy.append(description);
        }
        checkbox.addEventListener("change",()=>{
          const pending=this.#checked[name];
          if(checkbox.checked) pending.add(value);
          else pending.delete(value);
          this.#syncActions();
        });
        label.append(checkbox,copy);
        li.append(label);
        return li;
      }));
    }
    this.#syncActions();
    this.#syncForm();
  }
}
if(!customElements.get("koma-pick-list-transfer")) customElements.define("koma-pick-list-transfer",KomaPickListTransfer);
