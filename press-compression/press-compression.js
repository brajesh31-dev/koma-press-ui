const supportedTypes=new Set(['image/png','image/jpeg','image/webp']);
const outputTypes=new Set(['image/webp','image/jpeg']);
const maxBytes=12*1024*1024,maxPixels=16_000_000;
const formatBytes=bytes=>`${new Intl.NumberFormat('en-US').format(bytes)} B`;
const encode=(canvas,type,quality)=>new Promise((resolve,reject)=>{
  try{canvas.toBlob(resolve,type,quality);}catch(error){reject(error);}
});

export class KomaPressCompression extends HTMLElement {
  #file;#format;#quality;#qualityLabel;#status;#proofs;#source;#preview;#pending;
  #before;#after;#download;#abort;#input;#inputUrl;#outputUrl;#sourceToken=0;#job=0;#timer;

  connectedCallback(){
    this.#file=this.querySelector('[data-source]');
    this.#format=this.querySelector('[data-format]');
    this.#quality=this.querySelector('[data-quality]');
    this.#qualityLabel=this.querySelector('[data-quality-label]');
    this.#status=this.querySelector('[data-status]');
    this.#proofs=this.querySelector('[data-proofs]');
    this.#source=this.querySelector('[data-original]');
    this.#preview=this.querySelector('[data-encoded]');
    this.#pending=this.querySelector('[data-pending]');
    this.#before=this.querySelector('[data-before]');
    this.#after=this.querySelector('[data-after]');
    this.#download=this.querySelector('[data-download]');
    if([this.#file,this.#format,this.#quality,this.#qualityLabel,this.#status,this.#proofs,this.#source,this.#preview,this.#pending,this.#before,this.#after,this.#download].some(node=>!node))return;
    this.#abort?.abort();this.#abort=new AbortController();
    const options={signal:this.#abort.signal};
    this.#file.addEventListener('change',()=>this.#load(this.#file.files[0]),options);
    this.#format.addEventListener('change',()=>this.#queue(0),options);
    this.#quality.addEventListener('input',()=>this.#queue(140),options);
    this.#qualityLabel.value=this.#quality.value;
    if(this.#file.files[0])this.#load(this.#file.files[0]);
  }

  disconnectedCallback(){
    this.#abort?.abort();
    this.#sourceToken++;
    this.#clear();
  }

  #dropOutput(){
    if(this.#outputUrl)URL.revokeObjectURL(this.#outputUrl);
    this.#outputUrl=undefined;
    if(this.#download){
      this.#download.hidden=true;this.#download.removeAttribute('href');this.#download.removeAttribute('download');
    }
    if(this.#preview){this.#preview.hidden=true;this.#preview.removeAttribute('src');}
    if(this.#after)this.#after.value='—';
    if(this.#pending)this.#pending.hidden=false;
  }

  #clear(){
    ++this.#job;clearTimeout(this.#timer);
    this.#dropOutput();
    if(this.#inputUrl)URL.revokeObjectURL(this.#inputUrl);
    this.#inputUrl=undefined;this.#input=undefined;
    if(this.#source)this.#source.removeAttribute('src');
    if(this.#proofs)this.#proofs.hidden=true;
  }

  async #load(file){
    const token=++this.#sourceToken;
    this.#clear();
    if(!file){
      this.#status.textContent='Choose an image to compare sizes.';return;
    }
    if(!supportedTypes.has(file.type)){
      this.#status.textContent='Choose a PNG, JPEG or WebP image.';return;
    }
    if(!file.size||file.size>maxBytes){
      this.#status.textContent='Choose a non-empty image no larger than 12 MiB.';return;
    }
    this.#status.textContent='Reading the selected image locally…';
    const url=URL.createObjectURL(file);
    this.#inputUrl=url;
    const image=new Image();
    image.src=url;
    try{
      await image.decode();
      if(token!==this.#sourceToken)return;
      if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth*image.naturalHeight>maxPixels)throw new RangeError('dimensions');
    }catch(error){
      if(token!==this.#sourceToken)return;
      this.#clear();
      this.#status.textContent=error instanceof RangeError?'The image exceeds the 16 megapixel limit.':'The selected image could not be decoded.';
      return;
    }
    this.#input={image,file};
    this.#source.src=url;this.#proofs.hidden=false;
    this.#before.value=formatBytes(file.size);
    this.#queue(0);
  }

  #queue(delay){
    this.#qualityLabel.value=this.#quality.value;
    const job=++this.#job;
    clearTimeout(this.#timer);
    this.#dropOutput();
    if(!this.#input)return;
    this.#status.textContent='Encoding the requested proof locally…';
    this.#timer=setTimeout(()=>this.#make(job),delay);
  }

  async #make(job){
    if(job!==this.#job||!this.#input)return;
    const {image,file}=this.#input;
    const type=this.#format.value;
    const quality=Number(this.#quality.value);
    if(!outputTypes.has(type))return;
    const canvas=document.createElement('canvas');
    canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    try{
      const context=canvas.getContext('2d');
      if(!context)throw new Error('canvas');
      if(type==='image/jpeg'){
        context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);
      }
      context.drawImage(image,0,0);
      const blob=await encode(canvas,type,quality/100);
      if(job!==this.#job)return;
      if(blob?.type!==type){
        this.#status.textContent=`This browser could not encode ${type==='image/webp'?'WebP':'JPEG'}. Try the other format.`;
        return;
      }
      const url=URL.createObjectURL(blob);
      this.#outputUrl=url;
      this.#preview.src=url;this.#preview.hidden=false;this.#pending.hidden=true;
      this.#after.value=formatBytes(blob.size);
      const delta=file.size-blob.size;
      this.#status.textContent=delta===0?'The encoded proof is the same size.':`${formatBytes(Math.abs(delta))} ${delta>0?'smaller':'larger'} than the source.`;
      const cleaned=file.name.replace(/\.[^.]+$/,'').replace(/[^a-zA-Z0-9._-]/g,'_').slice(0,64)||'image';
      this.#download.download=`${cleaned}-q${quality}.${type==='image/webp'?'webp':'jpg'}`;
      this.#download.href=url;this.#download.hidden=false;
      this.dispatchEvent(new CustomEvent('koma-compression-result',{
        bubbles:true,detail:{type,quality,sourceBytes:file.size,outputBytes:blob.size,width:canvas.width,height:canvas.height}
      }));
    }catch{
      if(job===this.#job)this.#status.textContent='The browser could not render this encoding.';
    }finally{
      canvas.width=0;canvas.height=0;
    }
  }
}
if(!customElements.get('koma-press-compression'))customElements.define('koma-press-compression',KomaPressCompression);
