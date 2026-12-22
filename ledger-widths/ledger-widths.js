const mounted=new WeakMap();
const same=(a,b)=>a.length===b.length&&a.every((value,i)=>value===b[i]);
const limit=(value,min,max)=>Math.max(min,Math.min(max,value));

export function mountLedgerWidths(root){
  if(!root?.querySelector)return null;
  if(mounted.has(root))return mounted.get(root);
  const table=root.querySelector("table");
  const status=root.querySelector("[role=status]");
  const undo=root.querySelector("[data-undo]");
  const reset=root.querySelector("[data-reset]");
  if(!table||!status||!undo||!reset)return null;
  const controlMap=(selector,attribute)=>new Map([...root.querySelectorAll(selector)].map(node=>[node.getAttribute(attribute),node]));
  const handles=controlMap("[data-handle]","data-handle");
  const fields=controlMap("input[data-width]","data-width");
  const columns=[...table.querySelectorAll("col[data-column]")].map(col=>{
    const key=col.dataset.column, start=Number(col.dataset.width),min=Number(col.dataset.min),max=Number(col.dataset.max);
    return {col,key,start,min,max,handle:handles.get(key),field:fields.get(key)};
  });
  if(!columns.length||new Set(columns.map(c=>c.key)).size!==columns.length||
    columns.some(c=>!c.key||!c.handle||!c.field||!Number.isInteger(c.start)||!Number.isInteger(c.min)||!Number.isInteger(c.max)||c.min<=0||c.min>c.start||c.start>c.max))return null;

  const defaults=columns.map(c=>c.start);
  let widths=[...defaults],drag=null;
  const history=[];
  const say=message=>{status.textContent=message;};
  const api={get widths(){return Object.fromEntries(columns.map((column,i)=>[column.key,widths[i]]));}};
  mounted.set(root,api);

  function render(){
    table.style.width=widths.reduce((sum,width)=>sum+width,0)+"px";
    columns.forEach(({col,handle,field},i)=>{
      const width=widths[i];
      col.style.width=width+"px";
      handle.setAttribute("aria-valuenow",String(width));
      handle.setAttribute("aria-valuetext",width+" pixels");
      if(field.value!==String(width))field.value=String(width);
    });
    undo.disabled=Boolean(drag)||!history.length;
    reset.disabled=Boolean(drag);
  }

  function emit(action){
    root.dispatchEvent(new CustomEvent("koma-ledger-widths-change",{bubbles:true,detail:{action,widths:api.widths}}));
  }

  function commit(before,action){
    if(same(before,widths))return false;
    history.push(before);
    emit(action);
    return true;
  }

  function adjust(i,value,action){
    if(drag)return false;
    const before=[...widths],{min,max}=columns[i];
    widths[i]=limit(Math.round(value),min,max);
    render();
    if(!commit(before,action))return false;
    say("Column width: "+widths[i]+" pixels.");
    return true;
  }

  function finish(canceled,reason){
    if(!drag)return;
    const current=drag;
    drag=null;
    root.removeAttribute("data-resizing");
    if(canceled){
      widths=current.before;
      say(reason||"Resize canceled.");
    }else if(commit(current.before,"drag")){
      say("Column width: "+widths[current.index]+" pixels.");
    }
    render();
    if(current.handle.hasPointerCapture(current.pointer))current.handle.releasePointerCapture(current.pointer);
  }

  function pointerMove(event){
    if(!drag||drag.pointer!==event.pointerId)return;
    const i=drag.index,{min,max}=columns[i];
    widths[i]=limit(Math.round(drag.before[i]+event.clientX-drag.x),min,max);
    render();
  }

  columns.forEach(({handle,field,min,max},i)=>{
    handle.setAttribute("aria-valuemin",String(min));
    handle.setAttribute("aria-valuemax",String(max));
    field.min=String(min);
    field.max=String(max);
    field.step="1";
    field.addEventListener("change",()=>{
      const value=field.valueAsNumber;
      if(!Number.isInteger(value)||value<min||value>max){
        render();
        say("Use a whole width from "+min+" to "+max+" pixels.");
        return;
      }
      adjust(i,value,"numeric");
    });
    handle.addEventListener("keydown",event=>{
      if(event.key==="Escape"&&drag) {
        event.preventDefault();
        finish(true);
        return;
      }
      const step=event.shiftKey?24:8;
      const value=event.key==="ArrowLeft"?widths[i]-step:event.key==="ArrowRight"?widths[i]+step:event.key==="Home"?min:event.key==="End"?max:null;
      if(value===null)return;
      event.preventDefault();
      adjust(i,value,"keyboard");
    });
    handle.addEventListener("pointerdown",event=>{
      if(drag||event.button!==0||!event.isPrimary)return;
      event.preventDefault();
      handle.focus({preventScroll:true});
      handle.setPointerCapture(event.pointerId);
      drag={index:i,handle,pointer:event.pointerId,x:event.clientX,before:[...widths]};
      root.setAttribute("data-resizing","");
      say("");
      render();
    });
    handle.addEventListener("pointermove",pointerMove);
    handle.addEventListener("pointerup",event=>{
      if(drag?.pointer!==event.pointerId)return;
      pointerMove(event);
      finish(false);
    });
    handle.addEventListener("pointercancel",event=>{
      if(drag?.pointer===event.pointerId)finish(true);
    });
    handle.addEventListener("lostpointercapture",event=>{
      if(drag?.pointer===event.pointerId)finish(true);
    });
  });
  undo.addEventListener("click",()=>{
    if(drag||!history.length)return;
    widths=history.pop();
    render();
    if(undo.disabled)reset.focus();
    say("Previous widths restored.");
    emit("undo");
  });
  reset.addEventListener("click",()=>{
    if(drag)return;
    const changed=!same(widths,defaults);
    widths=[...defaults];
    history.length=0;
    render();
    say("Original widths restored.");
    if(changed)emit("reset");
  });
  render();
  return api;
}

export class KomaLedgerWidths extends HTMLElement{
  connectedCallback(){queueMicrotask(()=>{if(this.isConnected)mountLedgerWidths(this);});}
  get widths(){return mounted.get(this)?.widths||null;}
}
if(!customElements.get("koma-ledger-widths"))customElements.define("koma-ledger-widths",KomaLedgerWidths);
