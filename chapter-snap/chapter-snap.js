export class KomaChapterSnap extends HTMLElement {
  #strip;#cards=[];#prev;#next;#status;#abort;#resize;#timer;#active=0;#target;#width;
  get index(){return this.#active;}

  connectedCallback(){
    this.#strip=this.querySelector('[data-strip]');
    this.#prev=this.querySelector('[data-prev]');
    this.#next=this.querySelector('[data-next]');
    this.#status=this.querySelector('[data-status]');
    this.#cards=Array.from(this.#strip?.querySelectorAll('[data-chapter]')??[]);
    if(!this.#cards.length||!this.#prev||!this.#next||!this.#status)return;
    this.#abort?.abort();this.#resize?.disconnect();
    this.#abort=new AbortController();
    const opts={signal:this.#abort.signal};
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    this.#width=this.#strip.clientWidth;
    this.#strip.addEventListener('scroll',()=>{
      clearTimeout(this.#timer);
      this.#timer=setTimeout(()=>this.#settle(),140);
    },{...opts,passive:true});
    this.#strip.addEventListener('scrollend',()=>this.#settle(),opts);
    for(const type of ['pointerdown','wheel']){
      this.#strip.addEventListener(type,()=>{this.#target=undefined;},{...opts,passive:true});
    }
    this.#prev.addEventListener('click',()=>this.#go((this.#target??this.#active)-1),opts);
    this.#next.addEventListener('click',()=>this.#go((this.#target??this.#active)+1),opts);
    this.addEventListener('keydown',e=>{
      if(![this.#strip,this.#prev,this.#next].includes(e.target)||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const index=this.#target??this.#active;
      const keys={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:this.#cards.length-1};
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();this.#go(keys[e.key]);
    },opts);
    this.#resize=new ResizeObserver(()=>{
      const width=this.#strip.clientWidth;
      if(width===this.#width)return;
      this.#width=width;
      this.#go(this.#target??this.#active,true);
    });
    this.#resize.observe(this.#strip);
    motion.addEventListener('change',()=>{if(motion.matches&&this.#target!==undefined)this.#go(this.#target,true);},opts);
    this.#active=this.#nearest();
    this.#publish(false);
  }
  disconnectedCallback(){
    this.#abort?.abort();this.#resize?.disconnect();clearTimeout(this.#timer);this.#target=undefined;
  }

  #position(index){
    const card=this.#cards[index], bounds=this.#strip.getBoundingClientRect();
    return card.getBoundingClientRect().left-bounds.left-this.#strip.clientLeft+this.#strip.scrollLeft;
  }
  #nearest(){
    const scroll=this.#strip.scrollLeft;
    let best=0,distance=Infinity;
    for(let i=0;i<this.#cards.length;i++){
      const delta=Math.abs(scroll-this.#position(i));
      if(delta<distance){best=i;distance=delta;}
    }
    return best;
  }
  #go(requested, instant=false){
    const index=Math.min(this.#cards.length-1,Math.max(0,requested));
    const left=this.#position(index);
    const immediate=instant||matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(Math.abs(this.#strip.scrollLeft-left)<.75){
      this.#settle();return;
    }
    this.#target=index;
    this.#strip.scrollTo({left,behavior:immediate?'instant':'smooth'});
    if(immediate)this.#settle();
  }
  #settle(){
    clearTimeout(this.#timer);
    this.#target=undefined;
    const before=this.#active;
    this.#active=this.#nearest();
    this.#publish(before!==this.#active);
  }
  #publish(notify){
    for(const [index,card] of this.#cards.entries()){
      if(index===this.#active)card.setAttribute('aria-current','location');
      else card.removeAttribute('aria-current');
    }
    this.#prev.setAttribute('aria-disabled',String(this.#active===0));
    this.#next.setAttribute('aria-disabled',String(this.#active===this.#cards.length-1));
    const card=this.#cards[this.#active], title=card.querySelector('h3')?.textContent.trim()||'Chapter '+(this.#active+1);
    const message=`${this.#active+1} / ${this.#cards.length} · ${title}`;
    if(this.#status.textContent!==message)this.#status.textContent=message;
    if(notify)this.dispatchEvent(new CustomEvent('koma-chapter-position',{bubbles:true,detail:{index:this.#active,id:card.dataset.chapter,title}}));
  }
}
if(!customElements.get('koma-chapter-snap'))customElements.define('koma-chapter-snap',KomaChapterSnap);
