export class KomaProofTree extends HTMLElement{
  #abort;
  #tree;
  #output;
  #items=[];
  #active;
  #selected;

  connectedCallback(){
    if(this.#abort) return;
    this.#tree=this.querySelector(':scope > [data-proof-tree][role=tree]');
    this.#output=this.querySelector('[data-tree-path]');
    if(!this.#tree) return;
    this.#items=[...this.#tree.querySelectorAll('[role=treeitem][data-key]')]
      .filter(item=>item.closest('[role=tree]')===this.#tree);
    if(!this.#items.length || new Set(this.#items.map(item=>item.dataset.key)).size!==this.#items.length) return;
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    for(const item of this.#items){
      const group=this.#group(item);
      if(group){
        const open=item.getAttribute('aria-expanded')==='true';
        group.hidden=!open;
        item.setAttribute('aria-expanded',String(open));
      }else item.removeAttribute('aria-expanded');
    }
    this.#selected=this.#visible().find(item=>item.dataset.key===this.getAttribute('initial'))??null;
    this.#active=this.#selected??this.#visible()[0];
    this.#sync();
    this.#tree.addEventListener('focusin',event=>{
      const item=this.#item(event.target);
      if(item){this.#active=item;this.#sync();}
    },{signal});
    this.#tree.addEventListener('click',event=>{
      const item=this.#item(event.target);
      const line=event.target.closest('[data-tree-line]');
      if(!item || line?.parentElement!==item) return;
      this.#focus(item);
      if(event.target.closest('[data-tree-toggle]') && this.#group(item)) this.#toggle(item);
      else this.#choose(item,true);
    },{signal});
    this.#tree.addEventListener('keydown',event=>this.#key(event),{signal});
  }

  disconnectedCallback(){this.#abort?.abort();this.#abort=undefined;}

  get value(){return this.#selected?.dataset.key??null;}
  get path(){return this.#selected?this.#path(this.#selected):[];}

  select(value){
    const item=this.#visible().find(entry=>entry.dataset.key===value);
    if(!item) return false;
    this.#choose(item,false);
    return true;
  }

  #item(node){const item=node.closest('[role=treeitem][data-key]');return this.#items.includes(item)?item:null;}
  #group(item){return item.querySelector(':scope > [role=group]');}
  #parent(item){return this.#item(item.parentElement);}
  #visible(){return this.#items.filter(item=>!item.closest('[role=group][hidden]'));}
  #path(item){
    const names=[];
    for(let entry=item;entry;entry=this.#parent(entry)){
      const label=entry.querySelector(':scope > [data-tree-line] [data-tree-label]');
      names.unshift(label?.textContent.trim()??entry.dataset.key);
    }
    return names;
  }

  #toggle(item,force){
    const group=this.#group(item);
    if(!group) return;
    const opening=force??group.hidden;
    group.hidden=!opening;
    item.setAttribute('aria-expanded',String(opening));
    if(!opening && group.contains(this.#active)) this.#focus(item);
    if(!opening && this.#selected && group.contains(this.#selected)) this.#choose(item,true);
    else this.#sync();
  }

  #choose(item,notify){
    const previous=this.value;
    this.#selected=item;
    this.#sync();
    if(notify && previous!==this.value) this.dispatchEvent(new CustomEvent('koma-proof-tree',{
      bubbles:true,composed:true,detail:{key:this.value,path:this.path}
    }));
  }

  #focus(item){
    if(!item) return;
    this.#active=item;
    this.#sync();
    item.focus();
  }

  #sync(){
    for(const item of this.#items){
      item.tabIndex=item===this.#active?0:-1;
      item.setAttribute('aria-selected',String(item===this.#selected));
    }
    const path=this.path.join(' / ')||'No entry selected';
    if(this.#output && this.#output.textContent!==path) this.#output.textContent=path;
  }

  #key(event){
    const item=this.#item(event.target);
    if(!item) return;
    const visible=this.#visible(), index=visible.indexOf(item);
    if(index<0) return;
    let target;
    switch(event.key){
      case 'ArrowDown':target=visible[Math.min(index+1,visible.length-1)];break;
      case 'ArrowUp':target=visible[Math.max(index-1,0)];break;
      case 'Home':target=visible[0];break;
      case 'End':target=visible.at(-1);break;
      case 'ArrowRight':{
        const group=this.#group(item);
        if(group?.hidden) this.#toggle(item,true);
        else if(group) target=[...group.children].find(child=>this.#items.includes(child));
        break;
      }
      case 'ArrowLeft':{
        const group=this.#group(item);
        if(group && !group.hidden) this.#toggle(item,false);
        else target=this.#parent(item);
        break;
      }
      case ' ':
      case 'Enter':this.#choose(item,true);break;
      default:return;
    }
    event.preventDefault();
    if(target) this.#focus(target);
  }
}
if(!customElements.get('koma-proof-tree')) customElements.define('koma-proof-tree',KomaProofTree);
