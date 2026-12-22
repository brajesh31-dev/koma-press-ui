let serial = 0;

export class KomaTrailBreadcrumb extends HTMLElement {
  #nav;
  #list;
  #items = [];
  #links = [];
  #toggle;
  #fold;
  #menu;
  #current;
  #observer;
  #folded = false;

  connectedCallback() {
    if (!this.#list && !this.#init()) return;
    this.#observer = new ResizeObserver(() => this.#update());
    this.#observer.observe(this);
    this.ownerDocument.addEventListener("pointerdown",this.#outside);
    this.#update();
  }

  disconnectedCallback() {
    this.#observer?.disconnect();
    this.ownerDocument.removeEventListener("pointerdown",this.#outside);
    this.#setOpen(false);
  }

  #init() {
    this.#nav = this.querySelector("nav");
    this.#list = this.#nav?.querySelector(":scope > ol");
    if (!this.#list) return false;
    this.#items = Array.from(this.#list.querySelectorAll(":scope > li")).filter(li=>li.querySelector(":scope > a[href]"));
    this.#links = this.#items.map(item=>item.querySelector(":scope > a[href]"));
    this.#current = this.#links.findIndex(link=>["page","location"].includes(link.getAttribute("aria-current")));
    if(this.#current<0) this.#current = this.#items.length - 1;
    this.#fold = this.ownerDocument.createElement("li");
    this.#fold.className = "koma-trail-fold";
    this.#toggle = this.ownerDocument.createElement("button");
    this.#toggle.type = "button";
    this.#toggle.setAttribute("aria-expanded","false");
    this.#toggle.textContent = "⋯";
    this.#menu = this.ownerDocument.createElement("ol");
    this.#menu.id = "koma-trail-fold-" + ++serial;
    this.#menu.className = "koma-trail-fold-list";
    this.#menu.setAttribute("aria-label","Intermediate locations");
    this.#menu.hidden = true;
    this.#toggle.setAttribute("aria-controls",this.#menu.id);
    this.#toggle.setAttribute("aria-label","Show intermediate locations");
    this.#fold.append(this.#toggle,this.#menu);
    this.#toggle.addEventListener("click",()=>this.#setOpen(this.#menu.hidden));
    this.#toggle.addEventListener("keydown",event=>{
      if(event.key==="ArrowDown") {
        event.preventDefault();
        this.#setOpen(true);
        this.#menu.querySelector("a")?.focus();
      }
    });
    this.#fold.addEventListener("keydown",event=>{
      if(event.key==="Escape" && !this.#menu.hidden) {
        event.preventDefault();
        this.#setOpen(false);
        this.#toggle.focus();
      }
    });
    this.#fold.addEventListener("focusout",event=>{
      if(!this.#fold.contains(event.relatedTarget)) this.#setOpen(false);
    });
    this.#menu.addEventListener("click",event=>{
      if(event.target.closest("a[href]")) {
        this.#toggle.focus({preventScroll:true});
        this.#setOpen(false);
      }
    });
    return true;
  }

  #outside = event => {
    if (this.#menu && !this.#menu.hidden && !this.#fold.contains(event.target)) this.#setOpen(false);
  };

  #setOpen(open) {
    if(!this.#menu) return;
    this.#menu.hidden = !open;
    this.#toggle.setAttribute("aria-expanded",String(open));
    this.#toggle.setAttribute("aria-label",(open ? "Hide" : "Show")+" intermediate locations");
  }

  setCurrent(href, convention="page") {
    if(!["page","location"].includes(convention)) throw new TypeError("Use page or location for aria-current");
    const index=this.#links.findIndex(link=>link.getAttribute("href")===href);
    if(index<0) return false;
    const previous = this.#current;
    this.#current = index;
    this.#links.forEach((link,i)=>{
      if(i===index) link.setAttribute("aria-current",convention);
      else link.removeAttribute("aria-current");
    });
    this.#update(previous!==index);
    return true;
  }

  #update(rebuild=false) {
    if(!this.#list) return;
    const collapsed = this.clientWidth <= 620 && this.#current >= 3;
    if(!rebuild && this.#folded===collapsed && this.#list.dataset.trailLayout) return;
    const focused = this.ownerDocument.activeElement;
    const focusIndex = this.#links.indexOf(focused);
    const hadToggleFocus = focused===this.#toggle;
    this.#setOpen(false);
    this.#folded = collapsed;
    const rootOrder = [];
    const middleOrder = [];
    this.#items.forEach((item,index)=>{
      item.hidden = index>this.#current;
      if(collapsed && index>0 && index<this.#current-1) middleOrder.push(item);
      else rootOrder.push(item);
    });
    if(collapsed) rootOrder.splice(1,0,this.#fold);
    this.#list.replaceChildren(...rootOrder);
    this.#menu.replaceChildren(...middleOrder);
    this.#list.dataset.trailLayout=collapsed ? "folded" : "full";
    if(focusIndex>=0 && focusIndex<=this.#current) {
      if(collapsed && middleOrder.includes(this.#items[focusIndex])) this.#toggle.focus({preventScroll:true});
      else focused.focus({preventScroll:true});
    } else if(hadToggleFocus && collapsed) {
      this.#toggle.focus({preventScroll:true});
    } else if(hadToggleFocus || focusIndex>=0) {
      this.#links[this.#current]?.focus({preventScroll:true});
    }
  }
}
if(!customElements.get("koma-trail-breadcrumb")) customElements.define("koma-trail-breadcrumb",KomaTrailBreadcrumb);
