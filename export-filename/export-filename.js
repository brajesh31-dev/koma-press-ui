let serial=0;
const formats = {
  txt:{title:"Plain text",mime:"text/plain;charset=utf-8",content:"Koma Press — Proof 085\nStatus: ready for review\n"},
  md:{title:"Markdown",mime:"text/markdown;charset=utf-8",content:"# Koma Press — Proof 085\n\nStatus: ready for review.\n"},
  json:{title:"JSON",mime:"application/json;charset=utf-8",content:JSON.stringify({press:"Koma Press",proof:"085",status:"ready for review"},null,2)+"\n"}
};
const reserved=/^(?:con|conin\$|conout\$|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])$/i;
const encoder=new TextEncoder();

export function validateExportFilename(basename,extension) {
  if(typeof extension!=="string"||!Object.hasOwn(formats,extension))return {error:"Choose a supported extension."};
  if(typeof basename!=="string")return {error:"Enter a filename base."};
  const base=basename.normalize("NFC");
  if(!base||!base.trim())return {error:"Enter a filename base."};
  if(base!==base.trim()||base.startsWith(".")||base.endsWith("."))return {error:"The base cannot start or end with spaces or periods."};
  if(/[<>:"/\\|?*\p{Cc}\p{Surrogate}\u061c\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/u.test(base))return {error:"Remove path separators, reserved punctuation or hidden control characters."};
  if(reserved.test(base.split(".")[0].trimEnd()))return {error:"Choose a different base: this device name is reserved."};
  const filename=base+"."+extension;
  if(encoder.encode(filename).length>255)return {error:"Keep the full filename within 255 UTF-8 bytes."};
  return {basename:base,extension,filename};
}

export class KomaExportFilename extends HTMLElement {
  #form;
  #input;
  #select;
  #preview;
  #content;
  #error;
  #result;
  #undo;
  #download;
  #initial;
  #current;
  #history=[];
  #draft;
  connectedCallback(){
    if(this.#form)return;
    const uid="koma-export-filename-"+ ++serial;
    const initial=validateExportFilename(this.getAttribute("basename")||"koma-proof",this.getAttribute("extension")||"txt");
    this.#initial=initial.error?validateExportFilename("koma-proof","txt"):initial;
    this.#current=this.#initial;
    this.innerHTML=`
      <form class="export-filename-ticket" novalidate>
        <div class="export-filename-editor">
          <p class="export-filename-kicker">LABEL IMPRESSION</p><h2>Filename editor</h2>
          <div class="export-filename-fields">
            <div><label for="${uid}-base">Filename base</label><input type="text" id="${uid}-base" spellcheck="false" autocomplete="off" aria-describedby="${uid}-error ${uid}-hint"></div>
            <div><label for="${uid}-ext">Extension</label><select id="${uid}-ext"><option value="txt">.txt</option><option value="md">.md</option><option value="json">.json</option></select></div>
          </div>
          <p id="${uid}-hint" class="export-filename-note">Use a base name, not a folder or path. The extension is added separately.</p>
          <p id="${uid}-error" class="export-filename-error" role="status" aria-live="polite"></p>
          <div class="export-filename-buttons"><button type="submit">Download local proof</button><button type="button" data-undo>Undo edit</button><button type="reset">Reset label</button></div>
          <p class="export-filename-result" role="status" aria-live="polite"></p>
        </div>
        <section class="export-filename-proof" aria-labelledby="${uid}-preview-label">
          <p class="export-filename-kicker">FILE LABEL</p><h2 id="${uid}-preview-label">Export proof</h2>
          <output class="export-filename-value" for="${uid}-base ${uid}-ext"></output>
          <pre aria-label="File content"></pre>
        </section>
      </form>`;
    this.#form=this.querySelector("form");
    this.#input=this.querySelector("#"+uid+"-base");
    this.#select=this.querySelector("#"+uid+"-ext");
    this.#preview=this.querySelector("output");
    this.#content=this.querySelector("pre");
    this.#error=this.querySelector(".export-filename-error");
    this.#result=this.querySelector(".export-filename-result");
    this.#undo=this.querySelector("[data-undo]");
    this.#download=this.#form.querySelector('[type="submit"]');
    this.#input.addEventListener("input",()=>{this.#result.textContent="";this.#render();});
    this.#input.addEventListener("blur",()=>this.#commit());
    this.#select.addEventListener("change",()=>{this.#result.textContent="";this.#commit();});
    this.#undo.addEventListener("click",()=>this.undo());
    this.#form.addEventListener("reset",event=>{event.preventDefault();this.reset();});
    this.#form.addEventListener("submit",event=>{event.preventDefault();this.#requestDownload();});
    this.#syncFields(this.#current);
  }

  get filename(){return this.#draft?.filename??null;}

  #syncFields(value){
    this.#input.value=value.basename;
    this.#select.value=value.extension;
    this.#render();
  }

  #hasDraft(){
    return this.#input.value!==this.#current.basename||this.#select.value!==this.#current.extension;
  }

  #render(){
    this.#draft=validateExportFilename(this.#input.value,this.#select.value);
    const {filename,error}=this.#draft;
    this.#input.setAttribute("aria-invalid",String(Boolean(error)));
    if(this.#error.textContent!==(error||"")) this.#error.textContent=error||"";
    this.#preview.value=filename||"Invalid filename";
    this.#content.textContent=formats[this.#select.value]?.content||"";
    this.#download.disabled=Boolean(error);
    this.#undo.disabled=!this.#history.length&&!this.#hasDraft();
  }

  #commit(){
    this.#render();
    if(this.#draft.error)return false;
    if(this.#draft.filename!==this.#current.filename){
      this.#history.push(this.#current);
      this.#current=this.#draft;
    }
    this.#syncFields(this.#current);
    return true;
  }

  undo(){
    if(!this.#form||(!this.#hasDraft()&&!this.#history.length))return false;
    if(!this.#hasDraft())this.#current=this.#history.pop();
    this.#syncFields(this.#current);
    this.#result.textContent="Previous label restored.";
    this.#input.focus();
    return true;
  }

  reset(){
    if(!this.#form)return false;
    this.#history=[];
    this.#current=this.#initial;
    this.#syncFields(this.#current);
    this.#result.textContent="Label reset.";
    return true;
  }

  #requestDownload(){
    if(!this.#commit()){
      this.#input.focus();
      return;
    }
    const {filename,extension}=this.#current;
    const {mime,content}=formats[extension];
    const url=URL.createObjectURL(new Blob([content],{type:mime}));
    const link=this.ownerDocument.createElement("a");
    link.href=url;
    link.download=filename;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    this.#result.textContent="Download requested: "+filename;
  }
}
if(!customElements.get("koma-export-filename"))customElements.define("koma-export-filename",KomaExportFilename);
