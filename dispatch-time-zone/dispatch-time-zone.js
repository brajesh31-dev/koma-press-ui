const HOUR=3_600_000;
const MINUTE=60_000;
const DAY=24*HOUR;
const FORMATTERS=new Map();
const allowed=new Set(['UTC','America/New_York','Europe/London','Asia/Tokyo','Asia/Kathmandu','Australia/Lord_Howe','Pacific/Auckland']);

function clockFormatter(zone){
 if(!allowed.has(zone))throw new RangeError('Choose a supported IANA time zone.');
 if(!FORMATTERS.has(zone)){
  FORMATTERS.set(zone,new Intl.DateTimeFormat('en-CA',{
   timeZone:zone,calendar:'gregory',numberingSystem:'latn',year:'numeric',month:'2-digit',day:'2-digit',
   hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  }));
 }
 return FORMATTERS.get(zone);
}
function parts(epoch,zone){
 const values=Object.fromEntries(clockFormatter(zone).formatToParts(epoch).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
 const wall=Date.UTC(+values.year,+values.month-1,+values.day,+values.hour,+values.minute);
 return {date:`${values.year}-${values.month}-${values.day}`,clock:`${values.hour}:${values.minute}`,wall};
}
function inputEpoch(date,clock){
 const d=/^(20\d\d)-(\d\d)-(\d\d)$/.exec(date);
 const t=/^(\d\d):(\d\d)$/.exec(clock);
 if(!d||!t)throw new RangeError('Choose a date from 2000–2099 and a local time.');
 const midnight=Date.UTC(+d[1],+d[2]-1,+d[3]);
 if(new Date(midnight).toISOString().slice(0,10)!==date||+t[1]>23||+t[2]>59)throw new RangeError('Choose a valid date and local time.');
 return midnight+(+t[1]*60 + +t[2])*MINUTE;
}
function utcOffset(minutes){
 const absolute=Math.abs(minutes);
 const pad=n=>String(n).padStart(2,'0');
 return `UTC${minutes>=0?'+':'−'}${pad(Math.floor(absolute/60))}:${pad(absolute%60)}`;
}
/**
 * Resolve a wall time with the runtime IANA data, rather than imposing a
 * fixed offset. Enumerate nearby offsets, and round-trip each UTC candidate.
 */
export function convertLocalTime({date,clock,origin,destination}){
 const naive=inputEpoch(date,clock);
 clockFormatter(destination);
 const offsets=new Set();
 // These supported IANA zones and the limited year range have transitions
 // far more than an hour apart. Sampling both sides finds either regime.
 for(let t=naive-36*HOUR;t<=naive+36*HOUR;t+=HOUR)offsets.add(parts(t,origin).wall-t);
 return [...offsets].flatMap(offset=>{
  const epoch=naive-offset;
  if(parts(epoch,origin).wall!==naive)return [];
  const local=parts(epoch,destination);
  return [{
   instant:new Date(epoch).toISOString(),originOffset:utcOffset(offset/MINUTE),
   destinationOffset:utcOffset((local.wall-epoch)/MINUTE),
   date:local.date,clock:local.clock,dayOffset:Math.round((Date.parse(local.date)-Date.parse(date))/DAY)
  }];
 }).sort((a,b)=>a.instant.localeCompare(b.instant));
}
const mounted=new WeakSet();
export function mountDispatchTimeZone(panel){
 if(mounted.has(panel))return;
 const form=panel.querySelector('form'),duplicate=panel.querySelector('.dt-dupe'),result=panel.querySelector('[data-result]');
 if(!form||!duplicate||!result)return;
 mounted.add(panel);
 const choice=[...duplicate.querySelectorAll('input[type=radio]')];
 const message=panel.querySelector('[data-message]');
 const input=key=>form.elements.namedItem(key).value;
 let key='';
 function render(){
  const model={date:input('date'),clock:input('clock'),origin:input('origin'),destination:input('destination')};
  const current=JSON.stringify(model);
  if(key!==current){choice.forEach(option=>{option.checked=false});key=current;}
  result.hidden=true;duplicate.hidden=true;
  choice.forEach(option=>{option.disabled=true});
  let values;
  try {values=convertLocalTime(model);}
  catch(error){message.textContent=error instanceof RangeError?error.message:'This browser could not read the time zone.';return;}
  if(!values.length){
   message.textContent='This local time does not exist at the origin because its clock moves forward. Try another time.';
   return;
  }
  let selected=values[0];
  if(values.length>1){
   duplicate.hidden=false;
   choice.forEach((option,index)=>{
    option.disabled=false;
    duplicate.querySelector(`[data-occurrence="${option.value}"]`).textContent=
     `${index===0?'Earlier':'Later'} (${values[index].originOffset})`;
   });
   const choiceValue=input('occurrence');
   if(!choiceValue){message.textContent='Two real times match the departure clock. Select Earlier or Later.';return;}
   selected=values[choiceValue==='earlier'?0:1];
  }
  message.textContent=`Converted to ${form.elements.destination.selectedOptions[0].textContent.trim()}`;
  const time=result.querySelector('[data-time]');
  time.textContent=`${selected.date} · ${selected.clock}`;
  time.dateTime=selected.instant;
  result.querySelector('[data-offset]').textContent=selected.destinationOffset;
  result.querySelector('[data-day]').textContent=selected.dayOffset===1?'Next day':selected.dayOffset===-1?'Previous day':
   selected.dayOffset===0?'Same day':`${Math.abs(selected.dayOffset)} days ${selected.dayOffset>0?'later':'earlier'}`;
  result.hidden=false;
 }
 form.addEventListener('input',render);
 form.addEventListener('submit',event=>event.preventDefault());
 form.addEventListener('reset',event=>requestAnimationFrame(()=>{
  if(!event.defaultPrevented){key='';render();}
 }));
 render();
}
if(typeof document!=='undefined')document.querySelectorAll('[data-time-zone-panel]').forEach(mountDispatchTimeZone);
