const create=(tag,klass,value)=>{
  const node=document.createElement(tag);
  if(klass)node.className=klass;
  if(value!==undefined)node.textContent=value;
  return node;
};
const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'});
const sortDirections=['ascending','descending'];
export class KomaLedgerSort extends HTMLElement {
  #columns=[]; #rows=[]; #key=''; #direction='';
  #table; #body; #headers; #status;
  #controls=new Map();
  get state(){return {key:this.#key,direction:this.#direction}}
  set data({columns,rows}){
    if(!Array.isArray(columns)||!columns.length||!Array.isArray(rows))throw new TypeError('Expected columns and rows arrays');
    const keys=new Set();
    const cols=columns.map(col=>{
      if(typeof col?.key!=='string'||col.key.trim()===''||keys.has(col.key))throw new TypeError('Expected unique, nonempty column keys');
      keys.add(col.key);
      return {key:col.key,label:String(col.label??col.key),type:col.type==='number'?'number':'text'};
    });
    const values=rows.map(record=>Object.fromEntries(cols.map(col=>{
      const v=record&&Object.hasOwn(record,col.key)?record[col.key]:null;
      if(v===null||v===undefined)return [col.key,null];
      return [col.key,col.type==='number'?(Number.isFinite(v)?v:null):String(v)];
    })));
    this.#columns=cols;this.#rows=values;
    if(!keys.has(this.#key)){this.#key='';this.#direction=''}
    this.#buildHeaders();
    this.#paint();
  }
  connectedCallback(){
    if(this.#table)return;
    const wrapper=create('div','ls-table-frame');wrapper.setAttribute('aria-label','Stock register');
    this.#table=create('table','ls-table');
    const caption=create('caption','ls-sr',this.getAttribute('caption')||'Sortable ledger');
    const thead=create('thead');this.#headers=create('tr');thead.append(this.#headers);
    this.#body=create('tbody');
    this.#table.append(caption,thead,this.#body);
    this.#status=create('div','ls-status');this.#status.setAttribute('role','status');this.#status.setAttribute('aria-atomic','true');
    wrapper.append(this.#table,this.#status);this.append(wrapper);
    this.#buildHeaders();this.#paint();
  }
  sortBy(key,direction='ascending'){
    if(!this.#columns.some(c=>c.key===key)||!sortDirections.includes(direction))return false;
    if(this.#key===key&&this.#direction===direction)return false;
    this.#key=key;this.#direction=direction;this.#paint();
    return true;
  }
  #buildHeaders(){
    if(!this.#headers)return;
    this.#controls.clear();
    this.#headers.replaceChildren(...this.#columns.map(col=>{
      const header=create('th',col.type==='number'?'ls-qty':'');header.scope='col';
      const button=create('button','ls-heading');button.type='button';
      const sign=create('span','ls-sign');sign.setAttribute('aria-hidden','true');
      button.append(create('span','',col.label),sign);
      button.addEventListener('click',()=>{
        const direction=this.#key===col.key&&this.#direction==='ascending'?'descending':'ascending';
        if(this.sortBy(col.key,direction)){
          this.dispatchEvent(new CustomEvent('koma-ledger-sort',{bubbles:true,composed:true,detail:this.state}));
        }
      });
      header.append(button);this.#controls.set(col.key,{header,sign,button});
      return header;
    }));
  }
  #sorted(){
    const col=this.#columns.find(x=>x.key===this.#key);
    if(!col)return this.#rows;
    const dir=this.#direction==='ascending'?1:-1;
    return this.#rows.map((row,position)=>({row,position})).sort((a,b)=>{
      const first=a.row[col.key],second=b.row[col.key];
      if(first===null||second===null) return first===second?a.position-b.position:first===null?1:-1;
      const cmp=col.type==='number'?first-second:collator.compare(first,second);
      return cmp?dir*cmp:a.position-b.position;
    }).map(({row})=>row);
  }
  #paint(){
    if(!this.#body)return;
    const col=this.#columns.find(c=>c.key===this.#key);
    const chosen=col?.key;
    for(const [key,{header,sign,button}] of this.#controls){
      const active=key===chosen;
      if(active)header.setAttribute('aria-sort',this.#direction);
      else header.removeAttribute('aria-sort');
      sign.textContent=active?(this.#direction==='ascending'?'↑':'↓'):'↕';
      const label=this.#columns.find(c=>c.key===key).label;
      const next=active&&this.#direction==='ascending'?'descending':'ascending';
      button.setAttribute('aria-label',`${label}: sort ${next}`);
    }
    const lines=this.#sorted();
    if(!lines.length){
      const row=create('tr','ls-empty');const cell=create('td','', 'No stock entries');cell.colSpan=this.#columns.length||1;row.append(cell);this.#body.replaceChildren(row);
    }else{
      this.#body.replaceChildren(...lines.map(row=>{
        const tr=create('tr');
        for(const [i,col] of this.#columns.entries()){
          const cell=create(i===0?'th':'td',col.type==='number'?'ls-qty':'',row[col.key]===null?'—':String(row[col.key]));
          if(i===0)cell.scope='row';
          if(col.key===chosen)cell.dataset.ink=this.#direction;
          tr.append(cell);
        }
        return tr;
      }));
    }
    const order=col?`Sorted by ${col.label}, ${this.#direction}`:'Original print order';
    this.#status.textContent=`${order} · ${lines.length} ${lines.length===1?'entry':'entries'}`;
  }
}
if(!customElements.get('koma-ledger-sort'))customElements.define('koma-ledger-sort',KomaLedgerSort);
