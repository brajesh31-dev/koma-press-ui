const identity=[1,0,0,1];
const operations={
  left:[0,-1,1,0], right:[0,1,-1,0], horizontal:[-1,0,0,1], vertical:[1,0,0,-1]
};
const allowed=new Set(['image/png','image/jpeg','image/webp']);
const fileBytes=20*1024*1024;

function multiply([a,b,c,d],[e,f,g,h]){
  return [a*e+c*f,b*e+d*f,a*g+c*h,b*g+d*h];
}

export class KomaTurnNegative extends HTMLElement {
  #controller;
  #file;
  #canvas;
  #empty;
  #status;
  #bitmap;
  #matrix=identity;
  #history=[];
  #revision=0;
  #busy=false;

  connectedCallback(){
    if(this.#controller)return;
    this.#file=this.querySelector('input[type=file]');this.#canvas=this.querySelector('canvas');
    this.#empty=this.querySelector('[data-empty]');this.#status=this.querySelector('[data-status]');
    if(!this.#file||!this.#canvas||!this.#empty||!this.#status)return;
    this.#controller=new AbortController();
    const {signal}=this.#controller;
    this.#file.addEventListener('change',()=>{
      const file=this.#file.files[0];
      if(file)this.#load(file);
      this.#file.value='';
    },{signal});
    this.querySelectorAll('[data-transform]').forEach(button=>button.addEventListener('click',()=>{
      const op=operations[button.dataset.transform];
      if(!op||!this.#bitmap||this.#busy)return;
      this.#history.push(this.#matrix);
      this.#matrix=multiply(op,this.#matrix);
      this.#revision++;
      this.#draw();
    },{signal}));
    this.querySelector('[data-undo]')?.addEventListener('click',()=>{
      if(!this.#history.length||this.#busy)return;
      this.#matrix=this.#history.pop();
      this.#revision++;
      this.#draw();
    },{signal});
    this.querySelector('[data-cancel]')?.addEventListener('click',()=>{
      if(!this.#history.length && !this.#busy)return;
      this.#revision++;
      this.#busy=false;
      this.#matrix=identity;this.#history=[];
      this.#draw('Changes cancelled.');
      this.#file.focus({preventScroll:true});
    },{signal});
    this.querySelector('[data-download]')?.addEventListener('click',()=>this.#download(),{signal});
    this.#draw();
  }

  disconnectedCallback(){
    this.#controller?.abort();this.#controller=undefined;
    this.#revision++;this.#busy=false;
    this.#bitmap?.close();this.#bitmap=undefined;
    this.#matrix=identity;this.#history=[];
  }

  async #load(file){
    const revision=++this.#revision;
    this.#busy=false;
    if(!allowed.has(file.type)||file.size>fileBytes){
      this.#draw('Choose a PNG, JPEG or WebP file of at most 20 MiB.');
      return;
    }
    this.#busy=true;this.#updateButtons();
    this.#status.textContent='Reading image locally…';
    try{
      const image=await createImageBitmap(file,{imageOrientation:'from-image'});
      if(revision!==this.#revision){image.close();return;}
      if(image.width>8192||image.height>8192||image.width*image.height>16_000_000){
        image.close();throw Error('Image dimensions exceed the limit.');
      }
      this.#bitmap?.close();
      this.#bitmap=image;this.#matrix=identity;this.#history=[];
      this.#busy=false;
      this.#draw('Local image loaded.');
    }catch(error){
      if(revision!==this.#revision)return;
      this.#busy=false;
      this.#draw(error?.message==='Image dimensions exceed the limit.' ? error.message : 'This file could not be decoded as an image.');
    }
  }

  get dimensions(){
    return this.#bitmap ? {width:this.#canvas.width,height:this.#canvas.height} : null;
  }

  #draw(prefix=''){
    const image=this.#bitmap;
    this.#canvas.hidden=!image;
    this.#empty.hidden=Boolean(image);
    if(image){
      const [a,b,c,d]=this.#matrix;
      const width=Math.abs(a)*image.width+Math.abs(c)*image.height;
      const height=Math.abs(b)*image.width+Math.abs(d)*image.height;
      this.#canvas.width=width;this.#canvas.height=height;
      const ctx=this.#canvas.getContext('2d');
      ctx.imageSmoothingEnabled=false;
      ctx.translate(width/2,height/2);
      ctx.transform(a,b,c,d,0,0);
      ctx.drawImage(image,-image.width/2,-image.height/2);
      this.#canvas.classList.remove('turn-imprint');
      void this.#canvas.offsetWidth;
      this.#canvas.classList.add('turn-imprint');
      this.#canvas.setAttribute('aria-label',`Local image preview, ${width} by ${height} pixels`);
      this.#status.textContent=(prefix ? prefix+' ' : '')+`${width} × ${height} px`;
    }else{
      this.#status.textContent=prefix||'No image selected.';
    }
    this.#updateButtons();
  }

  #updateButtons(){
    for(const button of this.querySelectorAll('[data-transform],[data-download]'))button.disabled=!this.#bitmap||this.#busy;
    this.querySelector('[data-undo]').disabled=!this.#history.length||this.#busy;
    this.querySelector('[data-cancel]').disabled=!this.#history.length&&!this.#busy;
  }

  #download(){
    if(this.#busy||!this.#bitmap)return;
    const revision=this.#revision;
    this.#canvas.toBlob(blob=>{
      if(revision!==this.#revision)return;
      if(!blob){this.#status.textContent='Could not encode the PNG.';return;}
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=url;link.download='turn-negative.png';
      this.append(link);
      link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    },'image/png');
  }
}
if(!customElements.get('koma-turn-negative'))customElements.define('koma-turn-negative',KomaTurnNegative);
