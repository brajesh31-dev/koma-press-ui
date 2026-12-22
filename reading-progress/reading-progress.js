export class KomaReadingProgress extends HTMLElement{
 connectedCallback(){if(this.controller)return;this.controller=new AbortController();const {signal}=this.controller;this.region=this.querySelector('[data-reading-region]');this.bar=this.querySelector('[data-progress]');this.percent=this.querySelector('[data-percent]');this.ink=this.querySelector('[data-ink]');this.top=this.querySelector('[data-top]');this.bottom=this.querySelector('[data-bottom]');this.prior=null;
 this.region.addEventListener('scroll',()=>this.refresh(),{passive:true,signal});this.top.addEventListener('click',()=>this.jump(0),{signal});this.bottom.addEventListener('click',()=>this.jump(100),{signal});
 this.observer=new ResizeObserver(()=>this.refresh());this.observer.observe(this.region);for(const child of this.region.children)this.observer.observe(child);this.refresh();}
 get position(){return Number(this.bar?.value||0)}
 refresh(){if(!this.region)return;const distance=Math.max(0,this.region.scrollHeight-this.region.clientHeight);const pos=distance?Math.min(100,Math.max(0,Math.round(100*this.region.scrollTop/distance))):0;this.bar.value=pos;this.percent.textContent=pos+'%';this.ink.style.width=pos+'%';this.top.disabled=pos===0;this.bottom.disabled=!distance||pos===100;
 if(this.prior!==null&&this.prior!==pos)this.dispatchEvent(new CustomEvent('koma-reading-position',{bubbles:true,detail:{position:pos}}));this.prior=pos}
 jump(value){if(!Number.isFinite(value))return false;const v=Math.max(0,Math.min(100,value));this.region.scrollTo({top:(this.region.scrollHeight-this.region.clientHeight)*v/100,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return true}
 disconnectedCallback(){this.controller?.abort();this.controller=null;this.observer?.disconnect()}
}
if(!customElements.get('koma-reading-progress'))customElements.define('koma-reading-progress',KomaReadingProgress)
