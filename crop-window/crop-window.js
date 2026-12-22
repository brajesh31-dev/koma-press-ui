const maxBytes=12*1024*1024;
const maxEdge=4096;
const allowed=new Set(['image/png','image/jpeg','image/webp']);
async function hasImageSignature(file){
 const b=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const starts=(bytes,offset=0)=>bytes.every((value,index)=>b[index+offset]===value);
 if(file.type==='image/png')return starts([137,80,78,71,13,10,26,10]);
 if(file.type==='image/jpeg')return starts([255,216,255]);
 if(file.type==='image/webp')return starts([82,73,70,70])&&starts([87,69,66,80],8);
 return false;
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function constrainCrop(box,width,height){
 const left=clamp(Math.round(box.x),0,width-1);
 const top=clamp(Math.round(box.y),0,height-1);
 return {x:left,y:top,width:clamp(Math.round(box.width),1,width-left),height:clamp(Math.round(box.height),1,height-top)};
}
const mounted=new WeakSet();
export function mountCropWindow(root){
 if(mounted.has(root))return;
 const file=root.querySelector('[data-file]'),clear=root.querySelector('[data-clear]');
 const stage=root.querySelector('[data-stage]'),frame=root.querySelector('[data-crop]');
 const work=root.querySelector('[data-work]'),img=root.querySelector('img[data-source]');
 const button=root.querySelector('[data-export]'),download=root.querySelector('[data-download]');
 const undo=root.querySelector('[data-undo]'),status=root.querySelector('[data-status]');
 const fields=[...root.querySelectorAll('[data-box]')];
 if(!file||!clear||!stage||!frame||!work||!(img instanceof HTMLImageElement)||!button||!download||!undo||!status||fields.length!==4)return;
 mounted.add(root);
 let sourceURL='',downloadURL='',pixelWidth=0,pixelHeight=0;
 let box=null,history=[],drag=null,loadVersion=0,outputVersion=0;
 const write=text=>{status.textContent=text;};
 function invalidateDownload(){
  outputVersion++;
  if(downloadURL)URL.revokeObjectURL(downloadURL);
  downloadURL='';download.hidden=true;download.removeAttribute('href');
  button.disabled=!box;
 }
 function draw(){
  if(!box)return;
  frame.style.setProperty('--cw-x',box.x/pixelWidth*100+'%');
  frame.style.setProperty('--cw-y',box.y/pixelHeight*100+'%');
  frame.style.setProperty('--cw-w',box.width/pixelWidth*100+'%');
  frame.style.setProperty('--cw-h',box.height/pixelHeight*100+'%');
  const maxima={x:pixelWidth-box.width,y:pixelHeight-box.height,width:pixelWidth-box.x,height:pixelHeight-box.y};
  for(const field of fields){const name=field.dataset.box;field.max=String(maxima[name]);field.value=String(box[name]);}
  undo.disabled=history.length===0;
 }
 function measure(){return `${box.width} × ${box.height} px crop at (${box.x}, ${box.y}).`;}
 function set(next){
  box=constrainCrop(next,pixelWidth,pixelHeight);
  invalidateDownload();draw();
 }
 function same(a,b){return ['x','y','width','height'].every(name=>a[name]===b[name]);}
 function save(before){
  if(same(before,box))return;
  history.push(before);if(history.length>32)history.shift();draw();write(measure());
 }
 function clearAll(){
  loadVersion++;
  if(sourceURL)URL.revokeObjectURL(sourceURL);
  sourceURL='';img.removeAttribute('src');
  box=null;history=[];drag=null;file.value='';
  invalidateDownload();work.hidden=true;clear.disabled=true;
  write('Choose a PNG, JPEG, or WebP image. It stays in this browser.');
 }
 clear.addEventListener('click',()=>{clearAll();file.focus({preventScroll:true});});
 file.addEventListener('change',async()=>{
  const selected=file.files[0];file.value='';
  if(!selected)return;
  const request=++loadVersion;
  if(!allowed.has(selected.type)||selected.size>maxBytes){write('Choose a PNG, JPEG, or WebP up to 12 MB.');return;}
  clear.disabled=false;write('Reading the local image…');
  let bitmap;
  try {
   if(!await hasImageSignature(selected))throw new TypeError('File signature does not match its declared PNG, JPEG or WebP type.');
   if(request!==loadVersion)return;
   bitmap=await createImageBitmap(selected,{imageOrientation:'from-image'});
   if(!bitmap.width||!bitmap.height||bitmap.width>maxEdge||bitmap.height>maxEdge)throw new RangeError('Image edges must be between 1 and 4096 pixels.');
   if(request!==loadVersion)return;
   // Paint decoded pixels into an image-only canvas; never attach user-supplied bytes or markup to the visible DOM.
   const preview=document.createElement('canvas');preview.width=bitmap.width;preview.height=bitmap.height;
   const ctx=preview.getContext('2d');if(!ctx)throw new Error('Canvas is unavailable.');ctx.drawImage(bitmap,0,0);
   const safeBlob=await new Promise(resolve=>preview.toBlob(resolve,'image/png'));
   if(request!==loadVersion)return;
   if(!safeBlob||safeBlob.type!=='image/png')throw new Error('Could not create local image preview.');
   const url=URL.createObjectURL(safeBlob);
   if(sourceURL)URL.revokeObjectURL(sourceURL);
   sourceURL=url;pixelWidth=bitmap.width;pixelHeight=bitmap.height;
   img.src=sourceURL;img.style.aspectRatio=pixelWidth+'/'+pixelHeight;
   stage.style.setProperty('--cw-ratio',String(pixelWidth/pixelHeight));
   history=[];drag=null;work.hidden=false;
   set({x:0,y:0,width:pixelWidth,height:pixelHeight});write(measure());
  }catch(error){
   if(request!==loadVersion)return;
   clear.disabled=!box;
   write(error instanceof RangeError||error instanceof TypeError?error.message:'This file could not be decoded as an image.');
  }finally{bitmap?.close();}
 });
 for(const field of fields)field.addEventListener('change',()=>{
  if(!box)return;
  const value=field.valueAsNumber,name=field.dataset.box;
  if(!Number.isFinite(value)){draw();return;}
  const before={...box};
  // Numeric offsets move the existing crop without resizing its extent.
  if(name==='x')set({...box,x:clamp(Math.round(value),0,pixelWidth-box.width)});
  else if(name==='y')set({...box,y:clamp(Math.round(value),0,pixelHeight-box.height)});
  else set({...box,[name]:value});
  save(before);
 });
 function point(event){
  const rect=stage.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*pixelWidth/rect.width,y:(event.clientY-rect.top)*pixelHeight/rect.height};
 }
 frame.addEventListener('pointerdown',event=>{
  if(!box||drag||event.button!==0)return;
  event.preventDefault();
  drag={id:event.pointerId,start:point(event),before:{...box},resize:event.target.hasAttribute('data-resize')};
  try{frame.setPointerCapture(event.pointerId);}catch{/* Physical pointer capture may be unavailable in a synthetic event. */}
 });
 frame.addEventListener('pointermove',event=>{
  if(!drag||event.pointerId!==drag.id)return;
  const p=point(event),{before,start}=drag;
  const dx=p.x-start.x,dy=p.y-start.y;
  if(drag.resize)set({...before,width:before.width+dx,height:before.height+dy});
  else set({...before,x:clamp(before.x+dx,0,pixelWidth-before.width),y:clamp(before.y+dy,0,pixelHeight-before.height)});
 });
 function stop(event,cancel){
  if(!drag||event.pointerId!==drag.id)return;
  const {before,id}=drag;drag=null;
  if(frame.hasPointerCapture(id))frame.releasePointerCapture(id);
  if(cancel){set(before);write(measure());}
  else save(before);
 }
 frame.addEventListener('pointerup',event=>stop(event,false));
 frame.addEventListener('pointercancel',event=>stop(event,true));
 frame.addEventListener('lostpointercapture',event=>stop(event,true));
 window.addEventListener('keydown',event=>{if(drag&&event.key==='Escape'){event.preventDefault();stop({pointerId:drag.id},true);}});
 undo.addEventListener('click',()=>{
  if(!history.length)return;
  set(history.pop());write('Undid crop change. '+measure());
  if(undo.disabled)fields[0].focus({preventScroll:true});
 });
 button.addEventListener('click',async()=>{
  if(!box||!sourceURL)return;
  invalidateDownload();
  const ticket=outputVersion;
  const {x,y,width,height}=box;
  button.disabled=true;
  try{
   await img.decode();
   if(ticket!==outputVersion)return;
   const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
   const context=canvas.getContext('2d');
   if(!context)throw new Error('Canvas is unavailable.');
   context.drawImage(img,x,y,width,height,0,0,width,height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
   if(ticket!==outputVersion)return;
   if(!blob)throw new Error('PNG creation failed.');
   downloadURL=URL.createObjectURL(blob);download.href=downloadURL;download.hidden=false;
   write(`PNG ready: ${width} × ${height} pixels.`);
  }catch{
   if(ticket===outputVersion)write('The browser could not prepare this PNG.');
  }finally{
   if(ticket===outputVersion)button.disabled=false;
  }
 });
 window.addEventListener('pagehide',event=>{if(!event.persisted)clearAll();});
}
if(typeof document!=='undefined')document.querySelectorAll('[data-crop-window]').forEach(mountCropWindow);
