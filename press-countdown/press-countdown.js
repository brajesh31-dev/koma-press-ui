export function durationSeconds(value){return Number.isInteger(value)&&value>=1&&value<=3600?value:null}
export function createCountdown(now=()=>performance.now()){
 let total=30000,left=total,deadline=null,mode='ready';
 function state(){if(deadline!==null){left=Math.max(0,deadline-now());if(left===0){deadline=null;mode='complete'}}return {mode,duration:total,remaining:left}}
 return {state,configure(sec){if(durationSeconds(sec)===null)return false;total=sec*1000;left=total;deadline=null;mode='ready';return true},start(){state();if(mode==='ready'||mode==='paused'){deadline=now()+left;mode='running'}return state()},pause(){const s=state();if(s.mode==='running'){deadline=null;mode='paused'}return state()},reset(){left=total;deadline=null;mode='ready';return state()}};
}
function stamp(ms){const seconds=Math.ceil(ms/1000);return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`}
const mounts=new WeakMap();
export function mountPressCountdown(root){if(mounts.has(root))return mounts.get(root);const $=s=>root.querySelector(s),seconds=$('[data-seconds]'),out=$('[data-remaining]'),stateOut=$('[data-state]'),progress=$('[data-progress]'),toggle=$('[data-toggle]'),reset=$('[data-reset]'),status=$('[data-status]'),clock=createCountdown(),abort=new AbortController(),on=(el,ev,fn)=>el.addEventListener(ev,fn,{signal:abort.signal});let frame=0,completed=false;
 const emit=action=>root.dispatchEvent(new CustomEvent('koma-press-countdown',{bubbles:true,detail:{action,...clock.state()}}));
 function render(){const s=clock.state();out.textContent=stamp(s.remaining);stateOut.textContent=s.mode==='complete'?'Complete':s.mode.charAt(0).toUpperCase()+s.mode.slice(1);progress.max=s.duration;progress.value=s.remaining;root.style.setProperty('--remaining',String(s.remaining/s.duration));root.dataset.mode=s.mode;seconds.disabled=s.mode!=='ready';toggle.textContent=s.mode==='running'?'Pause':s.mode==='paused'?'Resume':s.mode==='complete'?'Complete':'Start';toggle.disabled=s.mode==='complete'||durationSeconds(seconds.valueAsNumber)===null;if(s.mode==='complete'&&!completed){completed=true;status.textContent='Time is up.';emit('end')}}
 function tick(){render();if(clock.state().mode==='running')frame=requestAnimationFrame(tick)}
 function stopTick(){cancelAnimationFrame(frame);frame=0}
 on(seconds,'input',()=>{if(clock.configure(seconds.valueAsNumber)){seconds.removeAttribute('aria-invalid');completed=false;status.textContent='Duration set.'}else{seconds.setAttribute('aria-invalid','true');status.textContent='Enter 1–3600 whole seconds.'}render()});
 on(toggle,'click',()=>{const s=clock.state();if(s.mode==='running'){clock.pause();stopTick();status.textContent='Paused.';render();emit('pause')}else if(s.mode==='ready'||s.mode==='paused'){clock.start();status.textContent='Counting down.';stopTick();tick();emit('start')}});
 on(reset,'click',()=>{stopTick();clock.reset();seconds.value=String(clock.state().duration/1000);seconds.removeAttribute('aria-invalid');completed=false;status.textContent='Timer reset.';render();seconds.focus();emit('reset')});
 const destroy=()=>{clock.pause();stopTick();abort.abort();mounts.delete(root)};on(window,'pagehide',e=>{if(e.persisted){clock.pause();stopTick();render()}else destroy()});const api={state:clock.state,destroy};mounts.set(root,api);render();return api}
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-press-countdown]'))mountPressCountdown(root);
