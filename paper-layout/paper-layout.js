const sizes={a4:[210,297],a5:[148,210],letter:[215.9,279.4]};
export class KomaPaperLayout extends HTMLElement{
 connectedCallback(){if(this.controller)return;this.controller=new AbortController();const {signal}=this.controller;this.paper=this.querySelector('[data-paper]');this.form=this.closest('form');this.sheet=this.querySelector('[data-sheet]');this.output=this.querySelector('[data-dimension]');this.previous=null;this.addEventListener('change',e=>{if(e.target===this.paper||e.target.name==='orientation')this.refresh(true)},{signal});this.form?.addEventListener('reset',()=>setTimeout(()=>{if(!signal.aborted)this.refresh(true)},0),{signal});this.refresh(false)}
 get dimensions(){const size=sizes[this.paper.value]||sizes.a4;const orientation=this.querySelector('input[name=orientation]:checked')?.value||'portrait';return {paper:this.paper.value,orientation,width:orientation==='landscape'?size[1]:size[0],height:orientation==='landscape'?size[0]:size[1]}}
 refresh(emit){const value=this.dimensions;this.sheet.style.setProperty('--w',value.width);this.sheet.style.setProperty('--h',value.height);this.sheet.toggleAttribute('data-landscape',value.orientation==='landscape');this.output.textContent=value.width+' × '+value.height+' mm';const next=JSON.stringify(value);if(emit&&this.previous!==next)this.dispatchEvent(new CustomEvent('koma-paper-layout',{bubbles:true,detail:value}));this.previous=next}
 disconnectedCallback(){this.controller?.abort();this.controller=null}
}
if(!customElements.get('koma-paper-layout'))customElements.define('koma-paper-layout',KomaPaperLayout)
