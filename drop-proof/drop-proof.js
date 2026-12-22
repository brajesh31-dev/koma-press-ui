const TYPES=new Set(['image/png','image/jpeg','image/webp']);
const MAX_BYTES=5*1024*1024, MAX_FILES=4;
const key=f=>JSON.stringify([f.name,f.type,f.size,f.lastModified]);
async function validSignature(file) {
  const a=new Uint8Array(await file.slice(0,12).arrayBuffer());
  if(file.type==='image/png')return [137,80,78,71,13,10,26,10].every((n,i)=>a[i]===n);
  if(file.type==='image/jpeg')return a[0]===255&&a[1]===216&&a[2]===255;
  return [82,73,70,70].every((n,i)=>a[i]===n)&&[87,69,66,80].every((n,i)=>a[i+8]===n);
}

export class KomaDropProof extends HTMLElement {
  #records=[]; #depth=0; #abort; #pending=Promise.resolve(); #epoch=0;
  #tray; #picker; #browse; #list; #status; #count;
  get files(){ return this.#records.map(record=>record.file); }

  connectedCallback(){
    this.#tray=this.querySelector('[data-drop-target]');
    this.#picker=this.querySelector('input[type=file][data-picker]');
    this.#browse=this.querySelector('[data-browse]');
    this.#list=this.querySelector('[data-previews]');
    this.#count=this.querySelector('[data-count]');
    this.#status=this.querySelector('[data-status]');
    if([this.#tray,this.#picker,this.#browse,this.#list,this.#count,this.#status].some(item=>!item))return;
    this.#abort?.abort();
    this.#abort=new AbortController();
    const opts={signal:this.#abort.signal};
    this.#browse.addEventListener('click',()=>this.#picker.click(),opts);
    this.#picker.addEventListener('change',()=>{
      this.#enqueue(Array.from(this.#picker.files));
      this.#picker.value='';
    },opts);
    const isFileDrag=e=>Array.from(e.dataTransfer?.types??[]).includes('Files');
    this.#tray.addEventListener('dragenter',e=>{
      if(!isFileDrag(e))return;
      e.preventDefault();this.#depth++;this.setAttribute('data-dragging','');
    },opts);
    this.#tray.addEventListener('dragover',e=>{
      if(!isFileDrag(e))return;
      e.preventDefault();e.dataTransfer.dropEffect='copy';
    },opts);
    this.#tray.addEventListener('dragleave',()=>{
      if(this.#depth>0)this.#depth--;
      if(!this.#depth)this.removeAttribute('data-dragging');
    },opts);
    this.#tray.addEventListener('drop',e=>{
      this.#depth=0;this.removeAttribute('data-dragging');
      if(!isFileDrag(e))return;
      e.preventDefault();this.#enqueue(Array.from(e.dataTransfer.files));
    },opts);
    this.#tray.addEventListener('dragend',()=>{
      this.#depth=0;this.removeAttribute('data-dragging');
    },opts);
    this.#render();
  }

  disconnectedCallback(){
    this.#abort?.abort();this.#epoch++;
    this.#depth=0;this.removeAttribute('data-dragging');
    for(const r of this.#records)URL.revokeObjectURL(r.url);
    this.#records=[];
  }

  #enqueue(files){
    if(!files.length)return;
    const epoch=this.#epoch;
    this.#pending=this.#pending.catch(()=>{}).then(async()=>{
      if(epoch!==this.#epoch)return;
      const notes=[];
      let added=0;
      for(const f of files.slice(0,24)){
        if(epoch!==this.#epoch)return;
        if(this.#records.length>=MAX_FILES){notes.push('The rack is full. Remove a proof before adding more.');break;}
        if(!TYPES.has(f.type)){notes.push(f.name+': use PNG, JPEG or WebP.');continue;}
        if(!f.size||f.size>MAX_BYTES){notes.push(f.name+': image must be 1 byte to 5 MiB.');continue;}
        if(this.#records.some(r=>key(r.file)===key(f))){notes.push(f.name+': already on the rack.');continue;}
        let url;
        try{
          if(!await validSignature(f))throw new Error('signature');
          if(epoch!==this.#epoch)return;
          url=URL.createObjectURL(f);
          const img=new Image();img.src=url;
          await img.decode();
          if(epoch!==this.#epoch){URL.revokeObjectURL(url);return;}
          this.#records.push({file:f,url});
          added++;
        }catch{
          if(url)URL.revokeObjectURL(url);
          notes.push(f.name+': image could not be read.');
        }
      }
      if(epoch!==this.#epoch)return;
      if(files.length>24)notes.push('Only the first 24 selected files were checked.');
      this.#status.textContent=[added?`${added} proof${added===1?'':'s'} added locally.`:'',...notes].filter(Boolean).join(' ');
      if(added){
        this.#render();
        const sheet=this.querySelector('.intake-sheet');
        sheet?.getAnimations?.().forEach(animation=>animation.cancel());
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          sheet?.animate([{transform:'translateY(38px) rotate(-4deg)'},{transform:'translateY(-40px) rotate(0)'}],{duration:390,easing:'cubic-bezier(.33,.03,.24,1)'});
        }
        this.#emit();
      }
    });
  }

  #render(){
    this.#count.textContent=`${this.#records.length} / ${MAX_FILES}`;
    this.#list.replaceChildren(...this.#records.map((record,index)=>{
      const li=document.createElement('li'),img=document.createElement('img'),name=document.createElement('span'),remove=document.createElement('button');
      img.src=record.url;img.alt='';img.width=104;img.height=76;
      name.textContent=record.file.name;
      remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+record.file.name);
      remove.addEventListener('click',()=>{
        const i=this.#records.indexOf(record);
        if(i<0)return;
        this.#records.splice(i,1);URL.revokeObjectURL(record.url);
        this.#status.textContent=record.file.name+' removed.';
        this.#render();
        (this.#list.querySelectorAll('button')[index]||this.#list.querySelector('button:last-of-type')||this.#browse).focus();
        this.#emit();
      });
      li.append(img,name,remove);return li;
    }));
  }
  #emit(){this.dispatchEvent(new CustomEvent('koma-proofs-change',{bubbles:true,detail:{files:this.files}}));}
}
if(!customElements.get('koma-drop-proof'))customElements.define('koma-drop-proof',KomaDropProof);
