let serial=0;
const maxDuration=86400000;
const normalizeText=text=>String(text ?? "").replace(/\r\n?/g,"\n").trim();
const stamp=milliseconds=>{
  const s=Math.floor(milliseconds/1000);
  return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,"0")).join(":")+"."+String(milliseconds%1000).padStart(3,"0");
};
const htmlSafe=text=>text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const vttText=text=>text.split("\n").map(line=>line.trim()?htmlSafe(line):"&nbsp;").join("\n");

export class KomaSubtitleCueSheet extends HTMLElement {
  #duration=12000;
  #cues=[];
  #initial=[];
  #next=0;
  #editing=null;
  #time=0;
  #entries;
  #preview;
  #slider;
  #clock;
  #editor;
  #start;
  #end;
  #text;
  #save;
  #cancel;
  #download;
  #feedback;
  #rows=new Map();

  connectedCallback(){
    if(this.#editor)return;
    const uid="koma-cue-"+ ++serial;
    this.innerHTML=`
      <div class="koma-cue-grid">
        <section class="koma-cue-screen" aria-labelledby="${uid}-preview">
          <div class="koma-cue-screen-head"><h2 id="${uid}-preview">Caption preview</h2><span>LOCAL TIMECODE</span></div>
          <div class="koma-cue-stage" data-active="false"><span class="koma-cue-frames" aria-hidden="true"></span><p class="koma-cue-caption">No caption at this time.</p></div>
          <div class="koma-cue-scrub"><label for="${uid}-scrub">Preview time</label><output for="${uid}-scrub"></output><input id="${uid}-scrub" type="range" min="0" max="12000" step="1" value="0"></div>
        </section>
        <form class="koma-cue-editor" novalidate>
          <h2>Edit caption</h2>
          <div class="koma-cue-times">
            <div><label for="${uid}-start">Start (s)</label><input id="${uid}-start" name="start" type="number" min="0" max="12" step=".001" value="0" required></div>
            <div><label for="${uid}-end">End (s)</label><input id="${uid}-end" name="end" type="number" min="0" max="12" step=".001" value="1" required></div>
          </div>
          <label for="${uid}-caption">Caption</label><textarea id="${uid}-caption" name="caption" rows="2" maxlength="180" required></textarea>
          <div class="koma-cue-editor-buttons"><button type="submit">Add cue</button><button type="button" data-cancel hidden>Cancel edit</button></div>
        </form>
      </div>
      <section class="koma-cue-ledger" aria-labelledby="${uid}-ledger">
        <header><h2 id="${uid}-ledger">Cue list</h2><button type="button" data-reset>Reset sample</button><button type="button" data-download>Download WebVTT</button></header>
        <p class="koma-cue-feedback" role="status" aria-live="polite"></p>
        <ol aria-label="Timed captions"></ol>
      </section>`;
    this.#entries=this.querySelector(".koma-cue-ledger ol");
    this.#preview=this.querySelector(".koma-cue-caption");
    this.#slider=this.querySelector('input[type="range"]');
    this.#clock=this.querySelector("output");
    this.#editor=this.querySelector("form");
    this.#start=this.#editor.elements.start;
    this.#end=this.#editor.elements.end;
    this.#text=this.#editor.elements.caption;
    this.#save=this.#editor.querySelector('[type="submit"]');
    this.#cancel=this.querySelector("[data-cancel]");
    this.#download=this.querySelector("[data-download]");
    this.#feedback=this.querySelector("[role=status]");
    this.#editor.addEventListener("submit",event=>{event.preventDefault();this.#store();});
    this.#slider.addEventListener("input",()=>this.setTime(this.#slider.valueAsNumber));
    this.#cancel.addEventListener("click",()=>{
      const id=this.#editing;
      this.#editorReset();
      this.#status("Edit canceled.");
      this.#rows.get(id)?.querySelector("[data-edit]").focus();
    });
    this.querySelector("[data-reset]").addEventListener("click",()=>this.reset());
    this.#download.addEventListener("click",()=>{
      if(!this.#cues.length)return;
      const url=URL.createObjectURL(new Blob([this.exportVtt()],{type:"text/vtt;charset=utf-8"}));
      const anchor=this.ownerDocument.createElement("a");
      anchor.href=url;
      anchor.download="koma-captions.vtt";
      anchor.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      this.#status("WebVTT download requested for "+this.#cues.length+" cues.");
    });
    this.#applyConfig();
  }

  get cues(){
    return this.#cues.map(({start,end,text})=>({start,end,text}));
  }

  configure(duration, cues=[]){
    if(!Number.isInteger(duration)||duration<=0||duration>maxDuration||!Array.isArray(cues))throw new TypeError("Use a positive duration in milliseconds and an array of cues.");
    const candidates=cues.map(cue=>{
      const text=normalizeText(cue?.text);
      const start=cue?.start,end=cue?.end;
      if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>duration||end<=start||!text||text.length>180||text.includes("\0"))throw new TypeError("Invalid cue.");
      return {start,end,text};
    }).sort((a,b)=>a.start-b.start);
    if(candidates.some((cue,i)=>i>0&&cue.start<candidates[i-1].end))throw new TypeError("Cues cannot overlap.");
    this.#duration=duration;
    this.#initial=candidates;
    this.#cues=this.#initial.map(cue=>({...cue,id:++this.#next}));
    this.#time=0;
    if(this.#editor)this.#applyConfig();
  }

  reset(){
    this.#cues=this.#initial.map(cue=>({...cue,id:++this.#next}));
    this.#time=0;
    if(this.#editor){
      this.#applyConfig();
      this.#status("Cue sheet reset.");
    }
  }

  exportVtt(){
    const cues=this.#cues.map(cue=>stamp(cue.start)+" --> "+stamp(cue.end)+"\n"+vttText(cue.text));
    return "WEBVTT\n\n"+(cues.length ? cues.join("\n\n")+"\n" : "");
  }

  setTime(time){
    if(!Number.isFinite(time))return false;
    this.#time=Math.min(this.#duration,Math.max(0,Math.round(time)));
    if(this.#slider)this.#refreshPreview();
    return true;
  }

  #applyConfig(){
    this.#slider.max=String(this.#duration);
    this.#start.max=this.#end.max=String(this.#duration/1000);
    this.#editorReset();
    this.#render();
    this.#status("");
  }

  #status(message){this.#feedback.textContent=message;}

  #editorReset(){
    this.#editing=null;
    this.#start.value="0";
    this.#end.value=String(Math.min(1000,this.#duration)/1000);
    this.#text.value="";
    this.#save.textContent="Add cue";
    this.#cancel.hidden=true;
    for(const input of [this.#start,this.#end,this.#text])input.removeAttribute("aria-invalid");
  }

  #reject(message,field){
    field.setAttribute("aria-invalid","true");
    this.#status(message);
    field.focus();
  }

  #store(){
    const start=Math.round(this.#start.valueAsNumber*1000),end=Math.round(this.#end.valueAsNumber*1000);
    const text=normalizeText(this.#text.value);
    for(const input of [this.#start,this.#end,this.#text])input.removeAttribute("aria-invalid");
    if(!this.#start.checkValidity()||!Number.isInteger(start))return this.#reject("Enter a valid start within the preview duration.",this.#start);
    if(!this.#end.checkValidity()||!Number.isInteger(end)||end<=start)return this.#reject("End must be after start and inside the preview.",this.#end);
    if(!text||text.length>180||text.includes("\0"))return this.#reject("Enter a caption of up to 180 characters.",this.#text);
    if(this.#cues.some(cue=>cue.id!==this.#editing&&start<cue.end&&end>cue.start))return this.#reject("This timing overlaps another cue.",this.#start);
    const editing=this.#editing;
    const cue={id:editing ?? ++this.#next,start,end,text};
    this.#cues=this.#cues.filter(item=>item.id!==editing).concat(cue).sort((a,b)=>a.start-b.start);
    this.#editorReset();
    this.#time=start;
    this.#render();
    this.#status(editing===null?"Cue added.":"Cue updated.");
    this.#text.focus();
  }

  #edit(cue){
    this.#editing=cue.id;
    this.#start.value=String(cue.start/1000);
    this.#end.value=String(cue.end/1000);
    this.#text.value=cue.text;
    this.#save.textContent="Save cue";
    this.#cancel.hidden=false;
    this.#status("Editing cue starting "+stamp(cue.start)+".");
    this.#text.focus();
  }

  #remove(cue){
    const index=this.#cues.findIndex(item=>item.id===cue.id);
    this.#cues.splice(index,1);
    if(this.#editing===cue.id)this.#editorReset();
    this.#render();
    this.#status("Cue removed.");
    const neighbor=this.#cues[Math.min(index,this.#cues.length-1)];
    (neighbor ? this.#rows.get(neighbor.id).querySelector("[data-remove]") : this.#text).focus();
  }

  #render(){
    this.#rows.clear();
    const doc=this.ownerDocument;
    const make=(tag,text="")=>{
      const node=doc.createElement(tag);
      if(text)node.textContent=text;
      return node;
    };
    const rows=this.#cues.map(cue=>{
      const row=make("li");
      const label=make("small",stamp(cue.start)+" – "+stamp(cue.end));
      const caption=make("p",cue.text);
      const commands=make("div");
      for(const [kind,name,action] of [
        ["jump","Preview cue",()=>this.setTime(cue.start)],
        ["edit","Edit cue",()=>this.#edit(cue)],
        ["remove","Remove cue",()=>this.#remove(cue)]
      ]){
        const button=make("button",name);
        button.type="button";
        button.setAttribute("data-"+kind,"");
        button.setAttribute("aria-label",name+" at "+stamp(cue.start));
        button.addEventListener("click",action);
        commands.append(button);
      }
      row.append(label,caption,commands);
      this.#rows.set(cue.id,row);
      return row;
    });
    if(!rows.length)rows.push(make("li","No cues. Add a caption to build a track."));
    this.#entries.replaceChildren(...rows);
    this.#download.disabled=!this.#cues.length;
    this.#refreshPreview();
  }

  #refreshPreview(){
    const time=stamp(this.#time);
    this.#slider.value=String(this.#time);
    this.#slider.setAttribute("aria-valuetext",time);
    this.#clock.value=time;
    const current=this.#cues.find(cue=>cue.start<=this.#time&&this.#time<cue.end);
    const text=current?.text||"No caption at this time.";
    if(this.#preview.textContent!==text)this.#preview.textContent=text;
    this.#preview.parentElement.dataset.active=String(Boolean(current));
    for(const [id,row] of this.#rows){
      if(id===current?.id)row.setAttribute("aria-current","true");
      else row.removeAttribute("aria-current");
    }
  }
}
if(!customElements.get("koma-subtitle-cue-sheet"))customElements.define("koma-subtitle-cue-sheet",KomaSubtitleCueSheet);
