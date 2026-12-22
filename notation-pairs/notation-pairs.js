let serial=0;
const count=value=>Array.from(value).length;
const normalize=value=>value.trim().normalize('NFKC').toLowerCase();

export class KomaNotationPairs extends HTMLElement{
  #abort;
  #list;
  #template;
  #add;
  #undo;
  #status;
  #seeds;
  #removed;
  #max;

  connectedCallback(){
    if(this.#abort) return;
    const local=selector=>[...this.querySelectorAll(selector)].find(el=>el.closest('koma-notation-pairs')===this);
    this.#list=local('[data-pairs-list]');
    this.#template=local('template[data-pairs-row]');
    this.#add=local('button[data-pair-add]');
    this.#undo=local('button[data-pair-undo]');
    this.#status=local('[data-pairs-status]');
    if(!this.#list || !this.#template || !this.#add || !this.#undo) return;
    const source=this.#template.content.firstElementChild;
    if(!source?.querySelector('input[data-pair-term]') || !source.querySelector('textarea[data-pair-definition]')
        || !source.querySelector('button[data-pair-delete]')) return;
    const max=Number(this.getAttribute('max-pairs')??8);
    this.#max=Number.isSafeInteger(max)&&max>=1&&max<=30?max:8;
    this.#seeds=[...(local('template[data-pairs-initial]')?.content.querySelectorAll('[data-sample-term]')??[])]
      .slice(0,this.#max).map(node=>({term:node.dataset.sampleTerm,definition:node.textContent}));
    if(!this.#seeds.length) this.#seeds=[{term:'',definition:''}];
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    this.#add.addEventListener('click',()=>{
      if(this.#list.children.length>=this.#max) return;
      const row=this.#make('','');
      this.#list.append(row);
      this.#sync();
      row.querySelector('[data-pair-term]').focus();
      this.#announce('Added an empty pair.');
    },{signal});
    this.#undo.addEventListener('click',()=>{
      if(!this.#removed || this.#list.children.length>=this.#max) return;
      const {row,index}=this.#removed;
      this.#removed=null;
      this.#list.insertBefore(row,this.#list.children[index]??null);
      this.#sync();
      row.querySelector('[data-pair-term]').focus();
      this.#announce('Restored the last removed pair.');
    },{signal});
    this.#list.addEventListener('input',()=>this.#sync(),{signal});
    this.#list.addEventListener('click',event=>{
      const button=event.target.closest('button[data-pair-delete]');
      const row=button?.closest('[data-pair]');
      if(row?.parentElement!==this.#list || this.#list.children.length<=1) return;
      const index=[...this.#list.children].indexOf(row);
      this.#removed={row,index};
      row.remove();
      this.#sync();
      const neighbor=this.#list.children[Math.min(index,this.#list.children.length-1)];
      neighbor.querySelector('[data-pair-term]').focus();
      this.#announce('Removed a pair. Undo is available.');
    },{signal});
    this.closest('form')?.addEventListener('reset',event=>setTimeout(()=>{
      if(!signal.aborted && !event.defaultPrevented){this.#restore();this.#announce('Restored the original pairs.');}
    },0),{signal});
    this.#restore();
  }

  disconnectedCallback(){this.#abort?.abort();this.#abort=undefined;}

  get pairs(){
    return [...(this.#list?.children??[])].map(row=>({
      term:row.querySelector('[data-pair-term]').value,
      definition:row.querySelector('[data-pair-definition]').value
    }));
  }

  #announce(text){if(this.#status) this.#status.textContent=text;}

  #restore(){
    this.#removed=null;
    this.#list.replaceChildren(...this.#seeds.map(e=>this.#make(e.term,e.definition)));
    this.#sync();
  }

  #make(term,definition){
    const row=this.#template.content.firstElementChild.cloneNode(true);
    // Allocate stable IDs once, so labels/errors keep their references through undo.
    row.dataset.pair=String(++serial);
    for(const [key,value] of [['term',term],['definition',definition]]){
      const box=row.querySelector(`[data-pair-${key}]`);
      const error=row.querySelector(`[data-pair-${key}-error]`);
      const id=`koma-notation-${row.dataset.pair}-${key}`;
      box.value=value;
      box.defaultValue=value;
      box.id=id;
      if(error){error.id=id+'-error';box.setAttribute('aria-describedby',error.id);}
    }
    return row;
  }

  #sync(){
    const rows=[...this.#list.children];
    const grouped=new Map();
    for(const row of rows){
      const term=normalize(row.querySelector('[data-pair-term]').value);
      if(term) grouped.set(term,(grouped.get(term)??0)+1);
    }
    rows.forEach((row,index)=>{
      const order=index+1;
      const term=row.querySelector('[data-pair-term]');
      const definition=row.querySelector('[data-pair-definition]');
      const remove=row.querySelector('[data-pair-delete]');
      for(const [key,field] of [['term',term],['definition',definition]]){
        // Each row reserves exactly one adjacent term/definition pair in FormData.
        field.name=`pairs[${index}][${key}]`;
        field.setAttribute('aria-label',`${key==='term'?'Term':'Definition'} for pair ${order}`);
        const limit=key==='term'?32:140;
        const trimmed=field.value.trim();
        const message=!trimmed?`Enter a ${key}.`:count(field.value)>limit?`Use at most ${limit} characters.`
          :key==='term' && grouped.get(normalize(field.value))>1?'This term already appears.':'';
        field.setCustomValidity(message);
        field.setAttribute('aria-invalid',String(Boolean(message)));
        const error=row.querySelector(`[data-pair-${key}-error]`);
        if(error && error.textContent!==message) error.textContent=message;
      }
      const counter=row.querySelector('[data-pair-index]');
      if(counter) counter.textContent=String(order).padStart(2,'0');
      remove.setAttribute('aria-label',`Remove pair ${order}`);
      remove.disabled=rows.length<=1;
    });
    this.#add.disabled=rows.length>=this.#max;
    this.#undo.disabled=!this.#removed || rows.length>=this.#max;
  }
}
if(!customElements.get('koma-notation-pairs')) customElements.define('koma-notation-pairs',KomaNotationPairs);

const demo=document.querySelector('.notation-demo .notation-form');
if(demo){
  const status=demo.querySelector('.notation-demo-status');
  demo.querySelector('button[type=submit]').disabled=false;
  demo.addEventListener('submit',event=>{
    event.preventDefault();
    const count=[...new FormData(demo).keys()].filter(key=>key.endsWith('[term]')).length;
    status.textContent=`Local form contains ${count} complete ${count===1?'pair':'pairs'}.`;
  });
  for(const type of ['input','reset','click']){
    demo.addEventListener(type,event=>{if(!event.target.matches('button[type=submit]')) status.textContent='';});
  }
}
