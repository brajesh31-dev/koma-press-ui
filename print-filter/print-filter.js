const validToken = /^[a-z][a-z0-9-]*:[a-z0-9][a-z0-9-]*$/;

export class KomaPrintFilter extends HTMLElement {
  #abort;
  #chips = new Map();
  #selected = new Set();
  #entries = [];
  #count = 0;
  #clear;

  connectedCallback() {
    if(this.#abort) return;
    const nodes = selector => [...this.querySelectorAll(selector)]
      .filter(el => el.closest('koma-print-filter')===this);
    this.#chips = new Map();
    for(const chip of nodes('button[data-filter]')) {
      const tag = chip.dataset.filter;
      if(validToken.test(tag) && !this.#chips.has(tag)) this.#chips.set(tag,chip);
    }
    this.#entries = nodes('[data-print]').map(row=>({
      row,tags:new Set(row.dataset.print.split(/\s+/).filter(tag=>validToken.test(tag))),
    }));
    this.#clear = nodes('button[data-filter-clear]')[0];
    const count = nodes('[data-filter-count]')[0], empty = nodes('[data-filter-empty]')[0];
    if(!this.#chips.size) return;
    this.#selected = new Set([...this.#chips].filter(([,button])=>button.getAttribute('aria-pressed')==='true').map(([tag])=>tag));
    this.#abort = new AbortController();
    const {signal} = this.#abort;
    for (const [tag,chip] of this.#chips) {
      chip.disabled = false;
      chip.addEventListener('click',() => {
        const next = this.filters;
        this.#set(next.includes(tag) ? next.filter(x=>x!==tag) : [...next,tag], true);
      },{signal});
    }
    if(this.#clear) {
      this.#clear.disabled = false;
      this.#clear.addEventListener('click',()=>this.#set([],true),{signal});
    }
    this.#countOutput=count;
    this.#empty=empty;
    this.#render();
  }

  #countOutput;
  #empty;

  disconnectedCallback() {
    this.#abort?.abort();
    this.#abort = undefined;
  }

  get filters() { return [...this.#chips.keys()].filter(tag=>this.#selected.has(tag)); }
  get count() { return this.#count; }

  setFilters(tags) {
    if(!Array.isArray(tags) || !this.#chips.size || tags.some(tag=>!this.#chips.has(tag))) return false;
    this.#set(tags,false);
    return true;
  }

  #set(tags,notify) {
    const next=new Set(tags);
    if(next.size===this.#selected.size && [...next].every(tag=>this.#selected.has(tag))) return;
    this.#selected=next;
    this.#render();
    if(notify) this.dispatchEvent(new CustomEvent('koma-filter',{
      bubbles:true, composed:true, detail:{filters:this.filters,count:this.count}
    }));
  }

  #render() {
    const activeGroups=new Map();
    for(const [tag,chip] of this.#chips) {
      const selected=this.#selected.has(tag);
      chip.setAttribute('aria-pressed',String(selected));
      if(!selected) continue;
      const group=tag.split(':',1)[0];
      if(!activeGroups.has(group)) activeGroups.set(group,[]);
      activeGroups.get(group).push(tag);
    }
    this.#count=0;
    const groups=[...activeGroups.values()];
    for(const {row,tags} of this.#entries) {
      const visible=groups.every(group=>group.some(tag=>tags.has(tag)));
      if(!visible && row.contains(this.ownerDocument.activeElement)){
        (this.#clear ?? this.#chips.values().next().value)?.focus();
      }
      row.hidden=!visible;
      if(visible) this.#count++;
    }
    if(this.#empty) this.#empty.hidden=this.#count>0;
    if(this.#countOutput){
      const label=`${this.#count} of ${this.#entries.length} prints`;
      if(this.#countOutput.textContent!==label) this.#countOutput.textContent=label;
    }
  }
}

if(!customElements.get('koma-print-filter')) customElements.define('koma-print-filter',KomaPrintFilter);
