const valid=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const parts=s=>s.split(':').map(Number);
const format=(h,m)=>[h,m].map(n=>String(n).padStart(2,'0')).join(':');
export class KomaPressClock extends HTMLElement{
 #field;#dial;#hour;#minute;#mode='hour';#state='09:30';#initial='09:30';#drag=null;#output;#am;#pm;#modeButtons;#form;#preset=null;
 get value(){return this.#field?.value??this.#state}
 set value(v){if(!valid(v))throw new RangeError('Use HH:MM in 24-hour time');if(!this.#field)this.#preset=v;this.#set(v)}
 connectedCallback(){
  if(this.#field){this.#form=this.#field.form;this.#form?.addEventListener('reset',this.#reset);return}
  this.#initial=valid(this.getAttribute('value'))?this.getAttribute('value'):'09:30';this.#state=this.#initial;
  this.innerHTML='<div class="clock-controls"><label>Local time<input type="time" step="60" required></label><div class="clock-period" role="group" aria-label="Time period"><button type="button" data-period="am">AM</button><button type="button" data-period="pm">PM</button></div><div class="clock-mode" role="group" aria-label="Dial adjustment"><button type="button" data-mode="hour">Hour</button><button type="button" data-mode="minute">Minute</button></div><p class="clock-help">Turn the dial in either direction. Use the time field for keyboard entry.</p><output class="clock-exact" aria-live="polite"></output></div><div class="clock-face" aria-hidden="true"><div class="clock-ring"></div><div class="clock-ticks"></div><span class="clock-hand clock-hour"></span><span class="clock-hand clock-minute"></span><i class="clock-pin"></i></div>';
  this.#field=this.querySelector('input');this.#field.name=this.getAttribute('name')||'time';this.#field.defaultValue=this.#initial;
  this.#output=this.querySelector('.clock-exact');this.#dial=this.querySelector('.clock-face');this.#hour=this.querySelector('.clock-hour');this.#minute=this.querySelector('.clock-minute');this.#am=this.querySelector('[data-period=am]');this.#pm=this.querySelector('[data-period=pm]');this.#modeButtons=[...this.querySelectorAll('[data-mode]')];
  const ticks=this.querySelector('.clock-ticks');for(let i=0;i<12;i++){const s=document.createElement('span');s.textContent=String(i||12);s.style.setProperty('--x',Math.sin(i*Math.PI/6).toFixed(5));s.style.setProperty('--y',(-Math.cos(i*Math.PI/6)).toFixed(5));ticks.append(s)}
  this.#field.addEventListener('input',()=>{if(valid(this.#field.value)){this.#state=this.#field.value;this.#render()}else this.#output.textContent='Enter a valid local time.'});this.#field.addEventListener('change',()=>{if(valid(this.#field.value))this.#commit(this.#field.value,'field')});
  this.#modeButtons.forEach(b=>b.addEventListener('click',()=>{this.#mode=b.dataset.mode;this.#render()}));
  [this.#am,this.#pm].forEach(b=>b.addEventListener('click',()=>{const [h,m]=parts(this.#state);this.#commit(format(h%12+(b===this.#pm?12:0),m),'period')}));
  this.#dial.addEventListener('pointerdown',e=>{if(e.button!==0||this.#drag)return;const r=this.#dial.getBoundingClientRect();if(Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<r.width*.14)return;e.preventDefault();this.#modeButtons.find(b=>b.dataset.mode===this.#mode)?.focus({preventScroll:true});this.#drag={id:e.pointerId,previous:this.#state};this.#dial.setPointerCapture(e.pointerId);this.#preview(e)});
  this.#dial.addEventListener('pointermove',e=>{if(this.#drag?.id===e.pointerId)this.#preview(e)});
  this.#dial.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;this.#preview(e);this.#drag=null;this.#commit(this.#state,'dial')});
  for(const event of ['pointercancel','lostpointercapture'])this.#dial.addEventListener(event,e=>{if(this.#drag?.id===e.pointerId){const previous=this.#drag.previous;this.#drag=null;this.#set(previous)}});
  this.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#drag){const id=this.#drag.id,previous=this.#drag.previous;this.#drag=null;this.#set(previous);if(this.#dial.hasPointerCapture(id))this.#dial.releasePointerCapture(id)}});
  this.#form=this.#field.form;this.#form?.addEventListener('reset',this.#reset);
  this.#set(this.#preset??this.#initial);this.#preset=null;
 }
 disconnectedCallback(){this.#form?.removeEventListener('reset',this.#reset);this.#form=null}
 #reset=event=>{queueMicrotask(()=>{if(event.defaultPrevented)return;this.#mode='hour';const id=this.#drag?.id;this.#drag=null;if(id!==undefined&&this.#dial.hasPointerCapture(id))this.#dial.releasePointerCapture(id);this.#set(this.#initial)})};
 #last='09:30';
 #set(v){this.#state=v;this.#last=v;if(this.#field){this.#field.value=v;this.#render()}}
 #commit(v,source){const before=this.#last;this.#set(v);if(before!==v)this.dispatchEvent(new CustomEvent('koma-clock-change',{bubbles:true,detail:{value:v,source}}))}
 #preview(e){const r=this.#dial.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2;if(Math.hypot(x,y)<r.width*.12)return;const angle=(Math.atan2(x,-y)*180/Math.PI+360)%360;let [h,m]=parts(this.#state);if(this.#mode==='hour')h=Math.round(angle/30)%12+(h>=12?12:0);else m=Math.round(angle/6)%60;this.#state=format(h,m);this.#field.value=this.#state;this.#render()}
 #render(){const [h,m]=parts(this.#state);this.#hour.style.setProperty('--angle',((h%12)*30+m*.5)+'deg');this.#minute.style.setProperty('--angle',(m*6)+'deg');this.#am.setAttribute('aria-pressed',String(h<12));this.#pm.setAttribute('aria-pressed',String(h>=12));this.#modeButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===this.#mode)));this.#dial.dataset.mode=this.#mode;this.#output.textContent=this.#state+' local time'}
}
if(!customElements.get('koma-press-clock'))customElements.define('koma-press-clock',KomaPressClock);
