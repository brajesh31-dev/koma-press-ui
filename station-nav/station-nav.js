export class KomaStationNav extends HTMLElement{
 connectedCallback(){
  if(this.controller)return;
  this.controller=new AbortController();const {signal}=this.controller;
  this.toggle=this.querySelector('.nav-toggle');this.links=this.querySelector('.links');this.anchors=[...this.links.querySelectorAll('a[href^="#"]')];this.media=matchMedia('(max-width:650px)');
  this.toggle.addEventListener('click',()=>this.setOpen(this.toggle.getAttribute('aria-expanded')!=='true'),{signal});
  this.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.media.matches&&this.toggle.getAttribute('aria-expanded')==='true'){e.preventDefault();this.setOpen(false);this.toggle.focus()}},{signal});
  this.addEventListener('click',e=>{let link=e.target.closest('a[href^="#"]');if(!link)return;this.mark(link.hash);if(this.media.matches){this.setOpen(false);if(this.links.contains(link)){let section=document.getElementById(decodeURIComponent(link.hash.slice(1)));if(section){section.tabIndex=-1;section.focus({preventScroll:true})}}}},{signal});
  this.media.addEventListener('change',()=>{const focused=this.links.contains(document.activeElement);this.setOpen(false);if(this.media.matches&&focused)this.toggle.focus()},{signal});window.addEventListener('hashchange',()=>this.mark(location.hash),{signal});
  this.mark(location.hash||this.anchors[0]?.hash);this.setOpen(false);
 }
 setOpen(open){if(!this.toggle)return;open=Boolean(open&&this.media.matches);this.toggle.setAttribute('aria-expanded',String(open));this.toggle.querySelector('.toggle-label').textContent=open?'Close':'Menu';this.links.inert=this.media.matches&&!open;this.links.removeAttribute('aria-hidden');if(this.links.inert)this.links.setAttribute('aria-hidden','true')}
 mark(hash){if(!this.anchors.some(a=>a.hash===hash))return;for(const a of this.anchors){if(a.hash===hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
 disconnectedCallback(){this.controller?.abort();this.controller=null}
}
if(!customElements.get('koma-station-nav'))customElements.define('koma-station-nav',KomaStationNav);
