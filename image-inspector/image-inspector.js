const MAX_BYTES=16*1024*1024;
const SCAN_BYTES=256*1024;
const orientationNames=['','Normal','Mirrored horizontally','Rotated 180°','Mirrored vertically','Transpose','Rotated 90° clockwise','Transverse','Rotated 90° counterclockwise'];

function rasterFormat(bytes){
  if(bytes.length>=8 && [137,80,78,71,13,10,26,10].every((v,i)=>bytes[i]===v)) return 'PNG';
  if(bytes.length>=3 && bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return 'JPEG';
  if(bytes.length>=12 && String.fromCharCode(...bytes.slice(0,4))==='RIFF'
      && String.fromCharCode(...bytes.slice(8,12))==='WEBP') return 'WebP';
  return null;
}

function jpegOrientation(bytes){
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  for(let pos=2;pos+4<bytes.length;){
    if(bytes[pos]!==255) return null;
    while(pos<bytes.length && bytes[pos]===255) pos++;
    const marker=bytes[pos++];
    if(marker===0xd9 || marker===0xda || pos+2>bytes.length) return null;
    if(marker===0x01 || (marker>=0xd0 && marker<=0xd7)) continue;
    const length=view.getUint16(pos), start=pos+2, end=pos+length;
    if(length<2 || end>bytes.length) return null;
    if(marker===0xe1 && end-start>=14 && [69,120,105,102,0,0].every((v,i)=>bytes[start+i]===v)){
      const tiff=start+6, endian=view.getUint16(tiff), little=endian===0x4949;
      if(!(little || endian===0x4d4d) || view.getUint16(tiff+2,little)!==42){pos=end;continue;}
      const ifd=tiff+view.getUint32(tiff+4,little);
      if(ifd<tiff+8 || ifd+2>end){pos=end;continue;}
      const count=view.getUint16(ifd,little);
      for(let i=0;i<count;i++){
        const entry=ifd+2+12*i;
        if(entry+12>end) break;
        if(view.getUint16(entry,little)===0x0112 && view.getUint16(entry+2,little)===3
          && view.getUint32(entry+4,little)===1){
          const value=view.getUint16(entry+8,little);
          if(value>=1 && value<=8) return value;
        }
      }
    }
    pos=end;
  }
  return null;
}

function gcd(a,b){while(b) [a,b]=[b,a%b];return a;}

export class KomaImageInspector extends HTMLElement {
  #abort;
  #file;
  #clear;
  #status;
  #result;
  #preview;
  #outputs;
  #url;
  #generation=0;
  #metadata=null;

  connectedCallback(){
    if(this.#abort) return;
    const local=selector=>[...this.querySelectorAll(selector)]
      .find(el=>el.closest('koma-image-inspector')===this);
    this.#file=local('input[type=file][data-inspect-file]');
    this.#clear=local('button[data-inspect-clear]');
    this.#status=local('[data-inspect-status]');
    this.#result=local('[data-inspect-result]');
    this.#preview=local('img[data-inspect-preview]');
    if(!this.#file || !this.#status || !this.#result || !this.#preview) return;
    this.#outputs=Object.fromEntries(['name','format','dimensions','aspect','bytes','orientation']
      .map(name=>[name,local(`[data-inspect-${name}]`)]));
    this.#abort=new AbortController();
    const {signal}=this.#abort;
    this.#file.disabled=false;
    this.#file.addEventListener('change',()=>{
      const file=this.#file.files?.[0];
      if(file) this.inspect(file);
    },{signal});
    this.#clear?.addEventListener('click',()=>{
      this.#file.focus();
      this.clear();
    },{signal});
    this.clear();
  }

  disconnectedCallback(){
    this.clear();
    this.#abort?.abort();
    this.#abort=undefined;
  }

  get metadata(){return this.#metadata?{...this.#metadata}:null;}

  clear(){
    this.#generation++;
    this.#discard();
    if(this.#file) this.#file.value='';
    if(this.#clear) this.#clear.disabled=true;
    this.#setStatus('Choose a picture to inspect.');
  }

  async inspect(file){
    if(!this.#abort || !(file instanceof File)) return false;
    const current=++this.#generation;
    this.#discard();
    if(this.#clear) this.#clear.disabled=false;
    this.#setStatus('Reading the picture locally…');
    let format, bytes;
    try{
      if(!file.size) return this.#fail('That file is empty.');
      if(file.size>MAX_BYTES) return this.#fail('That file exceeds the 16 MiB limit.');
      bytes=new Uint8Array(await file.slice(0,SCAN_BYTES).arrayBuffer());
      if(current!==this.#generation) return false;
      format=rasterFormat(bytes);
      if(!format) return this.#fail('This file is not a supported PNG, JPEG or WebP picture.');
      const url=URL.createObjectURL(file);
      this.#url=url;
      const decoded=this.ownerDocument.createElement('img');
      decoded.src=url;
      await decoded.decode();
      if(current!==this.#generation) return false;
      const width=decoded.naturalWidth, height=decoded.naturalHeight;
      if(!width || !height) return this.#fail('The browser did not decode usable dimensions.');
      const divisor=gcd(width,height), tag=format==='JPEG'?jpegOrientation(bytes):null;
      const metadata={name:file.name,format,width,height,aspect:`${width/divisor}:${height/divisor}`,bytes:file.size,orientation:tag};
      this.#metadata=metadata;
      this.#preview.src=url;
      this.#result.hidden=false;
      this.#put('name',metadata.name);
      this.#put('format',format);
      this.#put('dimensions',`${width} × ${height} px`);
      this.#put('aspect',metadata.aspect);
      this.#put('bytes',`${new Intl.NumberFormat('en-GB').format(file.size)} bytes`);
      this.#put('orientation',tag
        ? `EXIF ${tag} — ${orientationNames[tag]}`
        : format==='JPEG' ? 'No EXIF orientation tag found in the first 256 KiB' : 'Not checked for this format');
      this.#setStatus('Picture inspected locally.');
      return true;
    }catch{
      if(current!==this.#generation) return false;
      return this.#fail('Could not decode this picture. It may be damaged or unsupported by this browser.');
    }
  }

  #put(key,text){const output=this.#outputs?.[key];if(output) output.textContent=text;}
  #setStatus(text,error=false){
    if(this.#status) this.#status.textContent=text;
    this.toggleAttribute('data-inspect-error',error);
  }

  #discard(){
    if(this.#preview) this.#preview.removeAttribute('src');
    if(this.#url){URL.revokeObjectURL(this.#url);this.#url=undefined;}
    if(this.#result) this.#result.hidden=true;
    if(this.#metadata){
      for(const key of Object.keys(this.#outputs)) this.#put(key,'');
    }
    this.#metadata=null;
  }

  #fail(message){this.#discard();this.#setStatus(message,true);return false;}
}
if(!customElements.get('koma-image-inspector')) customElements.define('koma-image-inspector',KomaImageInspector);
