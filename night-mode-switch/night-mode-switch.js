// The control remains a native checkbox. Only its containing region is themed.
const mounted=new WeakMap();
export function mountNightModeSwitch(root){
 if(mounted.has(root))return mounted.get(root);
 const control=root.querySelector('input[data-night-mode-control][type="checkbox"]');
 const win=root.ownerDocument.defaultView;
 if(!control||!win)return null;
 const label=control.closest('label');
 const status=root.querySelector('[data-night-mode-status]');
 const reset=root.querySelector('[data-night-mode-reset]');
 const key=root.getAttribute('data-storage-key')?.trim();
 const system=win.matchMedia('(prefers-color-scheme: dark)');
 let override,stored=false;
 try{
  const saved=key?win.localStorage.getItem(key):null;
  if(saved==='day'||saved==='night'){override=saved;stored=true;}
 }catch{/* A blocked store never prevents switching. */}
 const activeTheme=()=>override??(system.matches?'night':'day');
 function paint(){
  const theme=activeTheme();
  root.dataset.theme=theme;
  root.dataset.themeSource=override?'manual':'device';
  control.checked=theme==='night';
  if(status)status.textContent=override?(stored?'Saved on this device':'Set for this visit'):'Following device';
  if(reset)reset.disabled=!override;
 }
 function publish(){
  root.dispatchEvent(new CustomEvent('koma-theme-change',{bubbles:true,composed:true,detail:{
   theme:activeTheme(), source:override?'manual':'device', persistent:stored
  }}));
 }
 function onDevice(){
  if(!override){paint();publish();}
 }
 function onToggle(){
  override=control.checked?'night':'day';stored=false;
  if(key)try{win.localStorage.setItem(key,override);stored=true;}catch{/* Continue in memory. */}
  paint();publish();
 }
 // Some touch-capable Chromium sessions deliver Space down/up to a focused checkbox without issuing the native click.
 // Handle only Space, prevent its native activation on both phases, and invoke exactly one checkbox click on keyup.
 let spacePressed=false;
 const isSpace=e=>e.key===' '||e.key==='Spacebar';
 function onKeyDown(e){if(!isSpace(e))return;e.preventDefault();if(!e.repeat)spacePressed=true;}
 function onKeyUp(e){if(!isSpace(e))return;e.preventDefault();const pressed=spacePressed;spacePressed=false;if(pressed&&!control.disabled&&docActive())control.click();}
 function docActive(){return root.ownerDocument.activeElement===control;}
 function onBlur(){spacePressed=false;}
 function followDevice(){
  if(!override)return;
  override=undefined;stored=false;
  if(key)try{win.localStorage.removeItem(key);}catch{/* Continue in memory. */}
  if(reset===root.ownerDocument.activeElement)control.focus({preventScroll:true});
  paint();publish();
 }
 const controller={
  get theme(){return activeTheme();},
  followDevice,
  destroy(){
   system.removeEventListener('change',onDevice);
   control.removeEventListener('change',onToggle);
   control.removeEventListener('keydown',onKeyDown);
   control.removeEventListener('keyup',onKeyUp);
   control.removeEventListener('blur',onBlur);
   reset?.removeEventListener('click',followDevice);
   mounted.delete(root);
  }
 };
 mounted.set(root,controller);
 system.addEventListener('change',onDevice);
 control.addEventListener('change',onToggle);
 control.addEventListener('keydown',onKeyDown);
 control.addEventListener('keyup',onKeyUp);
 control.addEventListener('blur',onBlur);
 reset?.addEventListener('click',followDevice);
 paint();
 if(label)label.hidden=false;
 if(reset)reset.hidden=false;
 return controller;
}
if(typeof document!=='undefined')document.querySelectorAll('[data-night-mode-switch]').forEach(mountNightModeSwitch);
