let serial = 0;

export class KomaIssueMenu extends HTMLElement {
  #abort;
  #button;
  #menu;
  #items;
  #open = false;

  connectedCallback() {
    if(this.#abort) return;
    this.#button = this.querySelector(':scope > button[data-issue-trigger]');
    this.#menu = this.querySelector(':scope > [data-issue-menu]');
    if(!this.#button || !this.#menu) return;
    this.#items = [...this.#menu.querySelectorAll('button[role=menuitem],button[role=menuitemcheckbox]')]
      .filter(item=>item.closest('[data-issue-menu]')===this.#menu);
    if(!this.#items.length) return;
    const makeID = kind => {
      let id;
      do {id = `koma-issues-${kind}-${++serial}`;} while(this.ownerDocument.getElementById(id));
      return id;
    };
    this.#button.id ||= makeID('trigger');
    this.#menu.id ||= makeID('menu');
    this.#button.setAttribute('aria-haspopup','menu');
    this.#button.setAttribute('aria-controls',this.#menu.id);
    this.#menu.setAttribute('aria-labelledby',this.#button.id);
    for(const item of this.#items) item.tabIndex = -1;
    this.#abort = new AbortController();
    const {signal} = this.#abort;
    this.#button.disabled = false;
    this.#button.addEventListener('click',() => this.#open ? this.close(true) : this.open(),{signal});
    this.#button.addEventListener('keydown',event=>{
      if(event.key!=='ArrowDown' && event.key!=='ArrowUp') return;
      event.preventDefault();
      this.open(event.key==='ArrowUp'?'last':'first');
    },{signal});
    this.#menu.addEventListener('keydown',event=>this.#handleKeys(event),{signal});
    this.#menu.addEventListener('click',event=>{
      const item = event.target.closest('button[data-action]');
      if(!this.#open || !this.#items.includes(item) || item.disabled || item.getAttribute('aria-disabled')==='true') return;
      const action = item.dataset.action;
      this.close(true);
      this.dispatchEvent(new CustomEvent('koma-issue-action',{
        bubbles:true,composed:true,detail:{action}
      }));
    },{signal});
    this.addEventListener('focusout',event=>{
      if(this.#open && !this.contains(event.relatedTarget)) this.close(false);
    },{signal});
    this.ownerDocument.addEventListener('pointerdown',event=>{
      if(this.#open && !event.composedPath().includes(this)) this.close(false);
    },{capture:true,signal});
    this.ownerDocument.defaultView?.addEventListener('resize',()=>{
      if(this.#open) this.#place();
    },{signal});
  }

  disconnectedCallback(){
    this.close(false);
    this.#abort?.abort();
    this.#abort = undefined;
  }

  get opened(){return this.#open;}

  open(edge='first') {
    if(!this.#abort) return false;
    this.#open = true;
    this.#button.setAttribute('aria-expanded','true');
    this.#menu.hidden = false;
    this.#place();
    this.#focus(edge==='last' ? this.#items.length-1 : 0);
    return true;
  }

  close(restore=false){
    if(!this.#open) return false;
    this.#open = false;
    this.#button.setAttribute('aria-expanded','false');
    if(restore && this.isConnected) this.#button.focus();
    this.#menu.hidden = true;
    return true;
  }

  #place(){
    const button = this.#button.getBoundingClientRect();
    const viewport = this.ownerDocument.documentElement.clientHeight;
    const height = this.#menu.offsetHeight + 8;
    if(viewport-button.bottom < height && button.top > viewport-button.bottom) this.dataset.side = 'above';
    else delete this.dataset.side;
  }

  #focus(index){ this.#items[index]?.focus({preventScroll:true}); }

  #handleKeys(event){
    const index = this.#items.indexOf(this.ownerDocument.activeElement);
    const length = this.#items.length;
    let next;
    switch(event.key){
      case 'ArrowDown': next=(index+1)%length;break;
      case 'ArrowUp': next=index<=0?length-1:index-1;break;
      case 'Home': next=0;break;
      case 'End': next=length-1;break;
      case 'Escape': event.preventDefault();this.close(true);return;
      default:
        if(event.key.length!==1 || event.key===' ' || event.altKey || event.ctrlKey || event.metaKey) return;
        for(let offset=1;offset<=length;offset++){
          const candidate=(index+offset)%length;
          const item=this.#items[candidate];
          const label=item.getAttribute('aria-label') || [...item.childNodes]
            .filter(node=>node.nodeType===Node.TEXT_NODE).map(node=>node.textContent).join(' ').trim();
          if(label.toLocaleLowerCase().startsWith(event.key.toLocaleLowerCase())) {next=candidate;break;}
        }
        if(next===undefined) return;
    }
    event.preventDefault();
    this.#focus(next);
  }
}
if(!customElements.get('koma-issue-menu')) customElements.define('koma-issue-menu',KomaIssueMenu);

const demo=document.querySelector('.issue-demo');
if(demo){
  const template=demo.querySelector('#issue-row'), list=demo.querySelector('.issue-list');
  const count=demo.querySelector('[data-issue-count]'), status=demo.querySelector('.issue-status');
  let issueSerial=0;
  function updateList(){
    const rows=[...list.children];
    count.textContent=`${rows.length} issues`;
    rows.forEach((row,index)=>{
      row.querySelector('[data-action=first]').setAttribute('aria-disabled',String(index===0));
      row.querySelector('[data-action=duplicate]').setAttribute('aria-disabled',String(rows.length>=8));
    });
  }
  function makeIssue(title){
    const row=template.content.firstElementChild.cloneNode(true);
    row.dataset.issue=String(++issueSerial);
    row.querySelector('h2').textContent=title;
    row.querySelector('.issue-serial').textContent=String(issueSerial).padStart(2,'0');
    row.querySelector('[data-issue-trigger]').setAttribute('aria-label',`Actions for ${title}, issue ${issueSerial}`);
    return row;
  }
  for(const title of ['North Platform','Rain Cut','Last Lantern']) list.append(makeIssue(title));
  updateList();
  list.addEventListener('koma-issue-action',event=>{
    const row=event.target.closest('.issue-row');
    if(!row || row.parentElement!==list) return;
    const title=row.querySelector('h2').textContent, flag=row.querySelector('[data-action=flag]');
    switch(event.detail.action){
      case 'flag': {
        const active=flag.getAttribute('aria-checked')!=='true';
        flag.setAttribute('aria-checked',String(active));
        row.querySelector('.issue-flag').hidden=!active;
        status.textContent=active?`${title} flagged for proof.`:`Removed the proof flag from ${title}.`;
        break;
      }
      case 'duplicate': {
        if(list.children.length>=8) return;
        row.after(makeIssue(`${title} (copy)`));
        status.textContent=`Duplicated ${title} below the original.`;
        break;
      }
      case 'first': {
        if(list.firstElementChild===row) return;
        list.prepend(row);
        row.querySelector('[data-issue-trigger]').focus({preventScroll:true});
        status.textContent=`Moved ${title} to the top.`;
        break;
      }
      default: return;
    }
    updateList();
  });
}
