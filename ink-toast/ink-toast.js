const art = new URL("./stamp-shop.webp", import.meta.url).href;
const types = {
  success:{label:"Success",mark:"✓",title:"Proof marked ready",message:"Example: a checked proof is ready for review."},
  warning:{label:"Warning",mark:"!",title:"Margin check needed",message:"Example: a caption is close to the trim line."},
  info:{label:"Info",mark:"i",title:"Printer’s note",message:"Example: the next draft uses uncoated stock."}
};
let instance = 0;

export class KomaInkToast extends HTMLElement {
  #ready = false;
  #items = new Map();
  #serial = 0;
  #list;
  #headline;
  #count;
  #empty;
  #clear;
  #live;
  #hold;
  #visibility = () => {
    for (const item of this.#items.values()) this.#pause(item, "hidden", this.ownerDocument.hidden);
  };

  connectedCallback() {
    if (!this.#ready) this.#init();
    this.ownerDocument.addEventListener("visibilitychange", this.#visibility);
    for (const item of this.#items.values()) {
      this.#pause(item, "hidden", this.ownerDocument.hidden);
      this.#pause(item, "detached", false);
    }
  }

  disconnectedCallback() {
    this.ownerDocument.removeEventListener("visibilitychange", this.#visibility);
    for (const item of this.#items.values()) {
      this.#pause(item, "detached", true);
      this.#pause(item, "hover", false);
      this.#pause(item, "focus", false);
    }
  }

  #init() {
    this.#ready = true;
    const uid = "koma-toast-" + ++instance;
    this.innerHTML = `
      <section class="ink-toast-feature" ${this.hasAttribute("demo") ? "" : "hidden"} aria-labelledby="${uid}-title">
        <header class="ink-toast-mast"><span>KOMA PRESS / FEEDBACK</span><span>JOB 009</span></header>
        <div class="ink-toast-feature-grid">
          <div class="ink-toast-story">
            <p class="ink-toast-kicker">THE PROOFROOM / NOTIFICATION PRESS</p>
            <h1 id="${uid}-title">Ink <em>Toast.</em></h1>
            <p>Print a sample notice. It lands in the tray like a proof slip, ready to read or dismiss.</p>
            <div class="ink-toast-actions" aria-label="Sample notifications">
              <button type="button" data-toast-kind="success">✓ Success</button>
              <button type="button" data-toast-kind="warning">! Warning</button>
              <button type="button" data-toast-kind="info">i Info</button>
            </div>
            <label class="ink-toast-hold"><input type="checkbox" checked> Keep new notices until dismissed</label>
          </div>
          <figure class="ink-toast-plate"><img width="760" height="760" alt="" decoding="async"><figcaption>FIG. 09 / THE STAMP BENCH</figcaption></figure>
        </div>
      </section>
      <section class="ink-toast-tray" aria-labelledby="${uid}-tray">
        <header class="ink-toast-toolbar">
          <div><span class="ink-toast-kicker">OUTGOING SLIPS</span><h2 id="${uid}-tray" tabindex="-1">Notice tray <span class="ink-toast-count" aria-label="0 notices">00</span></h2></div>
          <button type="button" class="ink-toast-clear" disabled>Dismiss all</button>
        </header>
        <p class="ink-toast-empty">No slips in the tray.</p>
        <ol aria-label="Notifications" class="ink-toast-list" hidden></ol>
        <p class="ink-toast-sr" role="status" aria-live="polite" aria-atomic="true"></p>
      </section>`;
    for (const [key, selector] of Object.entries({
      list:".ink-toast-list", headline:"h2", count:".ink-toast-count", clear:".ink-toast-clear",
      empty:".ink-toast-empty", live:"[role=status]", hold:".ink-toast-hold input"
    })) {
      const node = this.querySelector(selector);
      if (key==="list") this.#list=node;
      if (key==="headline") this.#headline=node;
      if (key==="count") this.#count=node;
      if (key==="clear") this.#clear=node;
      if (key==="empty") this.#empty=node;
      if (key==="live") this.#live=node;
      if (key==="hold") this.#hold=node;
    }
    if (this.hasAttribute("demo")) this.querySelector("img").src = art;
    this.#clear.addEventListener("click", () => this.clear());
    this.querySelector(".ink-toast-actions").addEventListener("click", (event) => {
      const target = event.target.closest("[data-toast-kind]");
      if (!target) return;
      const kind = target.dataset.toastKind;
      this.notify({kind,title:types[kind].title,message:types[kind].message,duration:this.#hold.checked ? 0 : 8000});
    });
  }

  get size() { return this.#items.size; }

  notify({kind="info",title,message="",duration=0}={}) {
    if (!this.#ready) throw new Error("Connect the notice tray before calling notify()");
    if (!Object.hasOwn(types, kind)) throw new TypeError("Unknown notice kind");
    if (typeof title !== "string" || !title.trim() || typeof message !== "string") throw new TypeError("A title string and optional message string are required");
    if (!Number.isFinite(duration) || duration < 0 || duration > 2147483647) throw new RangeError("duration must be between 0 and 2147483647 milliseconds");
    const id = ++this.#serial;
    const row = document.createElement("li");
    row.className = "ink-toast-slip";
    row.dataset.kind = kind;
    row.dataset.id = id;
    const seal = document.createElement("span");
    seal.className = "ink-toast-seal";
    seal.setAttribute("aria-hidden","true");
    seal.textContent = types[kind].mark;
    const copy = document.createElement("div");
    const label = document.createElement("small");
    label.textContent = types[kind].label + " / " + String(id).padStart(2, "0");
    const head = document.createElement("strong");
    head.textContent = title;
    const body = document.createElement("p");
    body.textContent = message;
    copy.append(label,head);
    if (message) copy.append(body);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ink-toast-dismiss";
    button.setAttribute("aria-label", "Dismiss " + title);
    button.textContent = "×";
    row.append(seal,copy,button);
    const item = {id,kind,title,message,row,button,duration,remaining:duration,started:0,timer:null,pauses:new Set()};
    if (!this.isConnected) item.pauses.add("detached");
    if (this.ownerDocument.hidden) item.pauses.add("hidden");
    this.#items.set(id,item);
    this.#list.append(row);
    row.addEventListener("pointerenter", (event) => {if(event.pointerType!=="touch")this.#pause(item,"hover",true);});
    row.addEventListener("pointerleave", (event) => {if(event.pointerType!=="touch")this.#pause(item,"hover",false);});
    row.addEventListener("focusin", () => this.#pause(item,"focus",true));
    row.addEventListener("focusout", (event) => {
      if (!row.contains(event.relatedTarget)) this.#pause(item,"focus",false);
    });
    button.addEventListener("click", () => this.#remove(id,"dismissed",true,true));
    this.#sync();
    this.#schedule(item);
    this.#live.textContent = "Notice " + id + ": " + types[kind].label + ". " + title + (message ? ". " + message : "");
    this.dispatchEvent(new CustomEvent("koma-toast-added",{bubbles:true,detail:{id,kind,title,message,duration}}));
    return id;
  }

  #schedule(item) {
    if (!item.duration || item.pauses.size || item.timer!==null || !this.#items.has(item.id)) return;
    item.started = performance.now();
    item.timer = setTimeout(() => {
      item.timer = null;
      this.#remove(item.id,"timeout",false,false);
    },Math.max(0,item.remaining));
  }

  #pause(item, reason, shouldPause) {
    if (!item.duration || !this.#items.has(item.id)) return;
    if (shouldPause) {
      item.pauses.add(reason);
      if (item.timer!==null) {
        clearTimeout(item.timer);
        item.timer = null;
        item.remaining = Math.max(0,item.remaining-(performance.now()-item.started));
      }
    } else {
      item.pauses.delete(reason);
      this.#schedule(item);
    }
    item.row.toggleAttribute("data-paused",item.pauses.has("hover") || item.pauses.has("focus"));
  }

  #sync() {
    this.#count.textContent = String(this.size).padStart(2,"0");
    this.#count.setAttribute("aria-label", this.size + (this.size===1 ? " notice" : " notices"));
    this.#clear.disabled = !this.size;
    this.#empty.hidden = Boolean(this.size);
    this.#list.hidden = !this.size;
  }

  #remove(id, reason, restore, announce) {
    const item = this.#items.get(id);
    if (!item) return false;
    const focused = item.row.contains(this.ownerDocument.activeElement);
    const neighbor = item.row.nextElementSibling || item.row.previousElementSibling;
    clearTimeout(item.timer);
    this.#items.delete(id);
    item.row.remove();
    this.#sync();
    if (focused && restore) (neighbor?.querySelector("button") || this.#headline).focus();
    if (announce) this.#live.textContent = "Dismissed " + item.title + ". " + this.size + " left.";
    this.dispatchEvent(new CustomEvent("koma-toast-removed",{bubbles:true,detail:{id,kind:item.kind,reason}}));
    return true;
  }

  dismiss(id) { return this.#remove(id,"dismissed",true,true); }

  clear() {
    const ids = Array.from(this.#items.keys());
    if (!ids.length) return 0;
    const focused = this.#clear===this.ownerDocument.activeElement || this.#list.contains(this.ownerDocument.activeElement);
    for (const id of ids) this.#remove(id,"cleared",false,false);
    if (focused) this.#headline.focus();
    this.#live.textContent = ids.length===1 ? "One notice dismissed." : ids.length+" notices dismissed.";
    return ids.length;
  }
}
if (!customElements.get("koma-ink-toast")) customElements.define("koma-ink-toast",KomaInkToast);
