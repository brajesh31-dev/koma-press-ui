export function formatElapsed(ms){const ticks=Math.floor(Math.max(0,ms)/10),centis=ticks%100,seconds=Math.floor(ticks/100)%60,minutes=Math.floor(ticks/6000);return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(centis).padStart(2,'0')}`}
export function createStopwatch(now=()=>performance.now()){
 let base=0,start=null,laps=[];
 const elapsed=()=>base+(start===null?0:Math.max(0,now()-start));
 const state=()=>({running:start!==null,elapsed:elapsed(),laps:laps.map(l=>({...l}))});
 return {state,start(){if(start===null)start=now();return state()},pause(){if(start!==null){base=elapsed();start=null}return state()},lap(){if(start===null||laps.length>=20)return null;const total=elapsed(),previous=laps.at(-1)?.total??0;const record={number:laps.length+1,segment:total-previous,total};laps.push(record);return {...record}},reset(){base=0;start=null;laps=[];return state()}};
}
const mounts=new WeakMap();
export function mountPressStopwatch(root){if(mounts.has(root))return mounts.get(root);const $=s=>root.querySelector(s),clock=createStopwatch(),time=$('[data-time]'),stateOut=$('[data-state]'),toggle=$('[data-toggle]'),lap=$('[data-lap]'),reset=$('[data-reset]'),body=$('[data-laps]'),empty=$('[data-empty]'),status=$('[data-status]'),abort=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:abort.signal});let frame=0;
 function render(){const s=clock.state();time.textContent=formatElapsed(s.elapsed);root.style.setProperty('--hand-angle',`${(s.elapsed%60000)/60000*360}deg`);root.dataset.running=String(s.running);stateOut.textContent=s.running?'Running':s.elapsed?'Paused':'Ready';toggle.textContent=s.running?'Pause':s.elapsed?'Resume':'Start';lap.disabled=!s.running||s.laps.length>=20}
 function rows(){const s=clock.state();body.replaceChildren(...s.laps.map(l=>{const tr=document.createElement('tr');for(const value of [l.number,formatElapsed(l.segment),formatElapsed(l.total)]){const td=document.createElement('td');td.textContent=String(value);tr.append(td)}return tr}));empty.hidden=s.laps.length>0}
 function emit(action){root.dispatchEvent(new CustomEvent('koma-press-stopwatch',{bubbles:true,detail:{action,...clock.state()}}))}
 function stopTick(){cancelAnimationFrame(frame);frame=0}function tick(){render();if(clock.state().running)frame=requestAnimationFrame(tick)}
 on(toggle,'click',()=>{if(clock.state().running){clock.pause();stopTick();status.textContent='Paused.';render();emit('pause')}else{clock.start();status.textContent='Timing run.';stopTick();tick();emit('start')}});
 on(lap,'click',()=>{const l=clock.lap();if(!l)return;rows();render();status.textContent='Lap '+l.number+' recorded.';emit('lap')});
 on(reset,'click',()=>{clock.reset();stopTick();rows();render();status.textContent='Stopwatch reset.';toggle.focus();emit('reset')});
 const destroy=()=>{clock.pause();stopTick();abort.abort();mounts.delete(root)};on(window,'pagehide',e=>{if(e.persisted){clock.pause();stopTick();render()}else destroy()});const api={state:clock.state,destroy};mounts.set(root,api);render();rows();return api}
if(typeof document!=='undefined')for(const root of document.querySelectorAll('[data-press-stopwatch]'))mountPressStopwatch(root);
