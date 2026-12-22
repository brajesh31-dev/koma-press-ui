function el(name,cls,text) {
  const node=document.createElement(name);
  if(cls)node.className=cls;
  if(text!==undefined)node.textContent=text;
  return node;
}
const integer=(value,fallback)=>Number.isSafeInteger(Number(value))&&Number(value)>0?Number(value):fallback;
export class KomaChapterPagination extends HTMLElement {
  #items=[]; #page=1; #size=3; #sizes=[]; #parameter='';
  #frame; #list; #nav; #stamp; #range; #select;
  get page(){return this.#page}
  get pageSize(){return this.#size}
  get pageCount(){return Math.max(1,Math.ceil(this.#items.length/this.#size))}
  get items(){return this.#items.map(x=>({...x}))}
  set items(value){
    if(!Array.isArray(value))throw new TypeError('items must be an array');
    this.#items=value.map(item=>({title:String(item?.title??''),series:String(item?.series??'')}));
    this.#page=this.#bound(this.#page);
    if(this.#frame)this.#restore();
  }
  connectedCallback(){
    if(!this.#frame){
      this.#size=Math.min(100,integer(this.getAttribute('page-size'),3));
      this.#sizes=[...new Set((this.getAttribute('page-sizes')??'').split(',').map(s=>integer(s,0)).filter(v=>v&&v<=100))].sort((a,b)=>a-b);
      if(this.#sizes.length&&!this.#sizes.includes(this.#size))this.#sizes.push(this.#size);
      this.#parameter=this.getAttribute('url-param')?.trim()||'';
      this.#frame=el('section','cp-catalogue');
      const top=el('div','cp-meta');
      this.#stamp=el('span','cp-stamp');this.#stamp.setAttribute('aria-hidden','true');
      this.#range=el('p','cp-range');this.#range.setAttribute('role','status');
      top.append(this.#stamp,this.#range);
      if(this.#sizes.length>1){
        const label=el('label','cp-size','Per page ');
        this.#select=el('select');for(const size of this.#sizes){const option=el('option','',String(size));option.value=String(size);this.#select.append(option)}
        label.append(this.#select);top.append(label);
        this.#select.addEventListener('change',()=>{
          const size=Number(this.#select.value);
          if(!this.#sizes.includes(size)||size===this.#size)return;
          const first=(this.#page-1)*this.#size;
          this.#size=size;this.#change(Math.floor(first/size)+1,'size');
        });
      }
      this.#list=el('ol','cp-list');this.#list.setAttribute('aria-label','Chapters on this page');
      this.#nav=el('nav','cp-nav');this.#nav.setAttribute('aria-label','Chapter pages');
      this.#nav.addEventListener('click',event=>{
        const anchor=event.target.closest('a[data-page]');
        if(!anchor||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        event.preventDefault();
        const target=Number(anchor.dataset.page);
        if(target===this.#page)return;
        this.#change(target,'link');
        this.#nav.querySelector('a[aria-current]')?.focus({preventScroll:true});
      });
      this.#frame.append(top,this.#list,this.#nav);this.append(this.#frame);
      this.#restore();
    }
    if(this.#parameter)window.addEventListener('popstate',this.#onPop);
  }
  disconnectedCallback(){window.removeEventListener('popstate',this.#onPop)}
  goTo(page){
    const next=this.#bound(integer(page,1));
    if(next!==this.#page){const from=this.#page;this.#page=next;this.#render(from)}
    return this.#page;
  }
  #bound(page){return Math.min(this.pageCount,Math.max(1,page))}
  #url(page){
    const url=new URL(location.href);
    if(this.#parameter){
      url.searchParams.set(this.#parameter,String(page));
      if(this.#sizes.length>1)url.searchParams.set(this.#parameter+'-size',String(this.#size));
    }else url.hash='chapter-page-'+page;
    return url;
  }
  #restore(){
    const url=new URL(location.href);
    const size=integer(url.searchParams.get(this.#parameter+'-size'),0);
    if(this.#parameter&&this.#sizes.includes(size))this.#size=size;
    const old=this.#page;
    const given=this.#parameter?integer(url.searchParams.get(this.#parameter),this.#page):integer(/^#chapter-page-(\d+)$/.exec(url.hash)?.[1],this.#page);
    this.#page=this.#bound(given);
    this.#render(old);
  }
  #onPop=()=>{
    const before=[this.#page,this.#size];
    // Missing query values represent the original, unmodified URL.
    this.#page=1;this.#size=Math.min(100,integer(this.getAttribute('page-size'),3));
    this.#restore();
    if(before[0]!==this.#page||before[1]!==this.#size)this.#emit('history');
  };
  #change(page,source){
    const from=this.#page;
    this.#page=this.#bound(page);
    if(this.#parameter){
      try { history.pushState(history.state,'',this.#url(this.#page)); } catch { /* Embedded sandbox: retain local navigation. */ }
    }
    this.#render(from);
    this.#emit(source);
  }
  #emit(source){
    this.dispatchEvent(new CustomEvent('koma-page-change',{bubbles:true,composed:true,detail:{page:this.#page,pageSize:this.#size,pageCount:this.pageCount,source}}));
  }
  #control(label,page,title,kind='page'){
    if(page<1||page>this.pageCount){
      const disabled=el('span','cp-control cp-edge',label);disabled.setAttribute('aria-disabled','true');disabled.setAttribute('aria-label',title);return disabled;
    }
    const anchor=el('a','cp-control'+(kind==='edge'?' cp-edge':''),label);
    anchor.href=this.#url(page);anchor.dataset.page=String(page);anchor.setAttribute('aria-label',title);
    if(kind==='page'&&page===this.#page)anchor.setAttribute('aria-current','page');
    return anchor;
  }
  #render(from){
    if(!this.#frame)return;
    const start=(this.#page-1)*this.#size;
    const total=this.#items.length;
    const range=total?`Chapters ${start+1}–${Math.min(total,start+this.#size)} of ${total}`:'No chapters';
    this.#range.textContent=`${range} · Page ${this.#page} of ${this.pageCount}`;
    const printed=el('span','cp-number',String(this.#page).padStart(2,'0'));this.#stamp.replaceChildren(printed);
    if(from!==this.#page)printed.dataset.flip=this.#page>from?'forward':'back';
    if(this.#select)this.#select.value=String(this.#size);
    this.#list.start=start+1;
    this.#list.replaceChildren(...this.#items.slice(start,start+this.#size).map((chapter,i)=>{
      const row=el('li','cp-row');
      const num=el('span','cp-order',String(start+i+1).padStart(2,'0'));num.setAttribute('aria-hidden','true');
      row.append(num,el('strong','cp-title',chapter.title),el('span','cp-series',chapter.series));return row;
    }));
    const indexes=this.pageCount<=5?Array.from({length:this.pageCount},(_,i)=>i+1):[...new Set([1,this.#page-1,this.#page,this.#page+1,this.pageCount])].filter(p=>p>=1&&p<=this.pageCount).sort((a,b)=>a-b);
    const row=el('div','cp-pages');
    indexes.forEach((i,n)=>{
      if(n&&i-indexes[n-1]>1){const dots=el('span','cp-dots','…');dots.setAttribute('aria-hidden','true');row.append(dots)}
      row.append(this.#control(String(i),i,`Page ${i}`));
    });
    this.#nav.replaceChildren(this.#control('‹',this.#page-1,'Previous page','edge'),row,this.#control('›',this.#page+1,'Next page','edge'));
  }
}
if(!customElements.get('koma-chapter-pagination'))customElements.define('koma-chapter-pagination',KomaChapterPagination);
