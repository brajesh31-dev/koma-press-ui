const maxBytes=12*1024*1024;
const maxEdge=4096;
const allowed=new Set(['image/png','image/jpeg','image/webp']);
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
 const work=root.querySelector('[data-work]'),img=root.querySelector('[data-source]');
 const button=root.querySelector('[data-export]'),download=root.querySelector('[data-download]');
 const undo=root.querySelector('[data-undo]'),status=root.querySelector('[data-status]');
 const fields=[...root.querySelectorAll('[data-box]')];
 if(!file||!clear||!stage||!frame||!work||!img||!button||!download||!undo||!status||fields.length!==4)return;
 mounted.add(root);
 let sourceURL='',downloadURL='',pendingURL='',pixelWidth=0,pixelHeight=0;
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
  if(pendingURL)URL.revokeObjectURL(pendingURL);
  pendingURL='';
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
  if(pendingURL)URL.revokeObjectURL(pendingURL);
  pendingURL='';
  if(!allowed.has(selected.type)||selected.size>maxBytes){write('Choose a PNG, JPEG, or WebP up to 12 MB.');return;}
  const url=URL.createObjectURL(selected);pendingURL=url;
  const decoded=new Image();decoded.src=url;
  clear.disabled=false;write('Reading the local image…');
  try {
   await decoded.decode();
   if(!decoded.naturalWidth||!decoded.naturalHeight||decoded.naturalWidth>maxEdge||decoded.naturalHeight>maxEdge)throw new RangeError('Image edges must be between 1 and 4096 pixels.');
   if(request!==loadVersion)return;
   if(sourceURL)URL.revokeObjectURL(sourceURL);
   pendingURL='';sourceURL=url;pixelWidth=decoded.naturalWidth;pixelHeight=decoded.naturalHeight;
   img.src=url;img.style.aspectRatio=pixelWidth+'/'+pixelHeight;
   stage.style.setProperty('--cw-ratio',String(pixelWidth/pixelHeight));
   history=[];drag=null;work.hidden=false;
   set({x:0,y:0,width:pixelWidth,height:pixelHeight});write(measure());
  }catch(error){
   URL.revokeObjectURL(url);
   if(request!==loadVersion)return;
   pendingURL='';clear.disabled=!box;
   write(error instanceof RangeError?error.message:'This file could not be decoded as an image.');
  }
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
