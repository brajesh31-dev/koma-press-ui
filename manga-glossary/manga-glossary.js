const normalize=value=>value.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
const mounted=new WeakSet();

export function mountMangaGlossary(root) {
  if(!root?.querySelector || mounted.has(root)) return false;
  const form=root.querySelector("form[role=search]");
  const field=form?.querySelector("input[type=search]");
  const clear=form?.querySelector("[data-clear]");
  const status=form?.querySelector("[role=status]");
  const nav=root.querySelector("nav");
  const empty=root.querySelector("[data-empty]");
  const defs=root.querySelector(".manga-glossary-definitions");
  if(!field || !clear || !status || !nav || !empty || !defs) return false;
  const sections=[...defs.querySelectorAll("section[data-letter][id]")].map(section=>({
    section,
    terms:[...section.querySelectorAll("dl > div")].map(row=>({
      row,
      text:normalize([...row.children].map(child=>child.textContent).join(" "))
    }))
  }));
  const sectionsByHref=new Map(sections.map(group=>["#"+group.section.id,group]));
  const links=[...nav.querySelectorAll("a[href]")].map(link=>({link,group:sectionsByHref.get(link.getAttribute("href"))}));
  mounted.add(root);
  const render=(scroll=false)=>{
    const words=normalize(field.value.trim()).split(/\s+/).filter(Boolean);
    let count=0;
    for(const group of sections) {
      let found=0;
      for(const {row,text} of group.terms) {
        const match=words.every(word=>text.includes(word));
        row.hidden=!match;
        if(match) found++;
      }
      count+=found;
      group.section.hidden=!found;
    }
    for(const {link,group} of links) if(group) link.hidden=group.section.hidden;
    defs.hidden=!count;
    nav.hidden=!count;
    empty.hidden=Boolean(count);
    clear.disabled=!field.value;
    status.textContent=count+" "+(count===1?"entry":"entries")+(words.length?" found":" in this glossary");
    if(scroll) defs.scrollTop=0;
  };
  const reset=()=>{
    field.value="";
    render(true);
    field.focus();
  };
  form.addEventListener("submit",event=>{event.preventDefault();render(true);});
  field.addEventListener("input",()=>render(true));
  field.addEventListener("keydown",event=>{
    if(event.key==="Escape" && field.value && !event.isComposing) {
      event.preventDefault();
      reset();
    }
  });
  clear.addEventListener("click",reset);
  nav.addEventListener("click",event=>{
    const link=event.target.closest("a[href]");
    const group=link && sectionsByHref.get(link.getAttribute("href"));
    if(!group || group.section.hidden || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const heading=group.section.querySelector("h2");
    if(!heading) return;
    requestAnimationFrame(()=>heading.focus({preventScroll:true}));
  });
  form.hidden=false;
  render();
  return true;
}

export class KomaMangaGlossary extends HTMLElement {
  connectedCallback() { queueMicrotask(()=>{if(this.isConnected)mountMangaGlossary(this);}); }
}
if(!customElements.get("koma-manga-glossary")) customElements.define("koma-manga-glossary",KomaMangaGlossary);
