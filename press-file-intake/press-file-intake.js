const maxSize=2*1024*1024;
const maxCount=3;
const mimeByExtension={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'};
const signatures={
 'application/pdf':[0x25,0x50,0x44,0x46,0x2d],
 'image/png':[0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a],
 'image/jpeg':[0xff,0xd8,0xff]
};
const starts=(bytes,signature)=>signature.every((value,i)=>bytes[i]===value);
const equal=(a,b)=>a.length===b.length&&a.every((value,i)=>value===b[i]);

export class KomaPressFileIntake extends HTMLElement {
 #form;
 #input;
 #controller;
 #accepted=[];
 #rejected=[];
 #queue=Promise.resolve();
 #generation=0;
 #count=0;
 #dragDepth=0;

 connectedCallback(){
  if(this.#controller)return;
  this.#form=this.querySelector('form');
  this.#input=this.#form?.querySelector('input[type=file]');
  const target=this.querySelector('[data-drop]');
  if(!this.#input||!target)return;
  this.#controller=new AbortController();
  const {signal}=this.#controller;
  this.#input.addEventListener('change',()=>{
   const files=[...this.#input.files];this.#input.value='';
   this.#add(files);
  },{signal});
  this.#form.addEventListener('submit',e=>e.preventDefault(),{signal});
  this.#form.addEventListener('formdata',e=>{
   for(const {file} of this.#accepted)e.formData.append('proof',file,file.name);
  },{signal});
  this.#form.addEventListener('reset',e=>setTimeout(()=>{
   if(e.defaultPrevented||signal.aborted)return;
   this.#generation++;this.#queue=Promise.resolve();this.#accepted=[];this.#rejected=[];this.#count=0;
   this.#dragDepth=0;target.removeAttribute('data-over');
   this.#render('Draft cleared.');
  },0),{signal});
  const filesIn=event=>[...event.dataTransfer.types].includes('Files');
  target.addEventListener('dragenter',event=>{
   if(!filesIn(event))return;
   event.preventDefault();this.#dragDepth++;
   target.setAttribute('data-over','');
  },{signal});
  target.addEventListener('dragover',event=>{
   if(!filesIn(event))return;
   event.preventDefault();event.dataTransfer.dropEffect='copy';
  },{signal});
  target.addEventListener('dragleave',event=>{
   if(!filesIn(event))return;
   event.preventDefault();this.#dragDepth=Math.max(0,this.#dragDepth-1);
   if(!this.#dragDepth)target.removeAttribute('data-over');
  },{signal});
  target.addEventListener('drop',event=>{
   if(!filesIn(event))return;
   event.preventDefault();this.#dragDepth=0;target.removeAttribute('data-over');
   this.#add([...event.dataTransfer.files]);
  },{signal});
  this.#form.addEventListener('click',e=>{
   const button=e.target instanceof Element?e.target.closest('[data-remove]'):null;
   if(!button)return;
   const index=this.#accepted.findIndex(entry=>String(entry.id)===button.dataset.remove);
   if(index<0)return;
   const [removed]=this.#accepted.splice(index,1);
   this.#render(`Removed ${removed.file.name}.`);
   const fallback=this.querySelectorAll('[data-remove]')[Math.min(index,this.#accepted.length-1)]||this.#input;
   fallback.focus({preventScroll:true});
  },{signal});
  this.#render();
 }

 disconnectedCallback(){
  this.#controller?.abort();this.#controller=undefined;
  this.#generation++;this.#queue=Promise.resolve();this.#count=0;this.#dragDepth=0;
  this.#accepted=[];this.#rejected=[];
 }

 get files(){return this.#accepted.map(entry=>entry.file);}

 #add(files){
  if(!files.length)return;
  const generation=this.#generation;
  this.#count+=files.length;
  this.#render();
  this.#queue=this.#queue.then(async()=>{
   for(const file of files){
    if(generation!==this.#generation)return;
    const ext=file.name.split('.').pop()?.toLowerCase();
    const type=Object.hasOwn(mimeByExtension,ext)?mimeByExtension[ext]:'';
    let reason='';
    if(!type || (file.type && file.type!==type))reason='Choose a PDF, PNG, or JPEG.';
    else if(!file.size)reason='This file is empty.';
    else if(file.size>maxSize)reason='Exceeds 2 MiB.';
    let bytes;
    if(!reason){
     try{bytes=new Uint8Array(await file.arrayBuffer());}
     catch{reason='Could not read this file.';}
    }
    if(generation!==this.#generation)return;
    if(!reason && !starts(bytes,signatures[type]))reason='File header does not match its type.';
    if(!reason && this.#accepted.some(entry=>equal(bytes,entry.bytes)))reason='These exact bytes are already in the draft.';
    if(!reason && this.#accepted.length>=maxCount)reason='The draft already has three files.';
    if(reason)this.#rejected.push({filename:file.name,reason});
    else this.#accepted.push({id:++this.#countId,file,bytes});
    this.#count--;
   }
   this.#render();
  });
 }
 #countId=0;

 #render(prefix=''){
  const ul=this.querySelector('[data-accepted]');
  // Keep an active removal target if a pending batch finishes while it is focused.
  const activeId=document.activeElement?.dataset.remove;
  ul.replaceChildren(...this.#accepted.map(({file,id})=>{
   const li=document.createElement('li'),name=document.createElement('span'),button=document.createElement('button');
   name.textContent=file.name;
   button.type='button';button.dataset.remove=String(id);button.textContent='Remove';
   button.setAttribute('aria-label','Remove '+file.name);
   li.append(name,button);
   return li;
  }));
  if(activeId)[...ul.querySelectorAll('button')].find(button=>button.dataset.remove===activeId)?.focus({preventScroll:true});
  this.querySelector('[data-no-accepted]').hidden=Boolean(this.#accepted.length);
  const errors=this.querySelector('[data-rejected]');
  errors.replaceChildren(...this.#rejected.map(({filename,reason})=>{
   const li=document.createElement('li'),name=document.createElement('strong'),description=document.createElement('span');
   name.textContent=filename;description.textContent=reason;
   li.append(name,description);return li;
  }));
  errors.closest('section').hidden=!this.#rejected.length;
  this.querySelector('[data-status]').textContent=(prefix?prefix+' ':'')+
   `${this.#accepted.length} of ${maxCount} proofs kept locally.`+
   (this.#count?` Checking ${this.#count}.`:'')+
   (this.#rejected.length?` ${this.#rejected.length} not accepted.`:'');
 }
}

if(!customElements.get('koma-press-file-intake'))customElements.define('koma-press-file-intake',KomaPressFileIntake);
