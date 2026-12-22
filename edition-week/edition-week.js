const day=86400000;
const week=7*day;
export const firstYear=1900;
export const lastYear=2199;
let serial=0;
const weekdays=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const monthDay=new Intl.DateTimeFormat("en",{month:"short",day:"numeric",timeZone:"UTC"});
const safeYear=year=>Number.isInteger(year)&&year>=firstYear&&year<=lastYear;
const dateString=stamp=>new Date(stamp).toISOString().slice(0,10);
const weekCode=(year,number)=>String(year)+"-W"+String(number).padStart(2,"0");

function firstMonday(year){
  const jan4=Date.UTC(year,0,4);
  const offset=(new Date(jan4).getUTCDay()+6)%7;
  return jan4-offset*day;
}

export function isoWeeksInYear(year){
  if(!safeYear(year))throw new RangeError("Supported ISO years are "+firstYear+"–"+lastYear+".");
  return (firstMonday(year+1)-firstMonday(year))/week;
}

export function isoWeekRange(year,number){
  if(!safeYear(year)||!Number.isInteger(number)||number<1||number>isoWeeksInYear(year))return null;
  const start=firstMonday(year)+(number-1)*week;
  return Array.from({length:7},(_,i)=>dateString(start+i*day));
}

function parse(value){
  const match=typeof value==="string"&&/^(\d{4})-W(\d{2})$/.exec(value);
  if(!match)return null;
  const year=Number(match[1]),number=Number(match[2]),dates=isoWeekRange(year,number);
  return dates?{year,number,dates}:null;
}

export class KomaEditionWeek extends HTMLElement {
  static observedAttributes=["name"];
  #current;
  #initial;
  #year;
  #week;
  #prev;
  #next;
  #range;
  #calendar;
  #announcement;
  #error;
  #hidden;
  #form;
  #onReset=event=>queueMicrotask(()=>{
    if(!event.defaultPrevented&&this.isConnected)this.#set(this.#initial,"reset",false);
  });

  connectedCallback(){
    if(!this.#year)this.#init();
    this.#form=this.closest("form");
    this.#form?.addEventListener("reset",this.#onReset);
  }

  disconnectedCallback(){
    this.#form?.removeEventListener("reset",this.#onReset);
    this.#form=null;
  }

  attributeChangedCallback(){
    if(this.#hidden)this.#hidden.name=this.getAttribute("name")||"editionWeek";
  }

  #init(){
    const uid="koma-edition-week-"+ ++serial;
    this.#initial=parse(this.getAttribute("value"))||parse("2020-W53");
    this.innerHTML=`
      <section class="edition-week-control" aria-labelledby="${uid}-heading">
        <header><div><p class="edition-week-kicker">ISO 8601 / MONDAY–SUNDAY</p><h2 id="${uid}-heading">Week record</h2></div><output class="edition-week-code" aria-label="Selected ISO week"></output></header>
        <div class="edition-week-fields">
          <div><label for="${uid}-year">Week-year</label><input id="${uid}-year" type="number" inputmode="numeric" step="1" min="${firstYear}" max="${lastYear}" required aria-describedby="${uid}-error"></div>
          <div><label for="${uid}-week">Week number</label><input id="${uid}-week" type="number" inputmode="numeric" step="1" min="1" max="53" required aria-describedby="${uid}-error"></div>
          <div class="edition-week-step"><button type="button" data-prev>Previous week</button><button type="button" data-next>Next week</button></div>
        </div>
        <p id="${uid}-error" class="edition-week-error" role="status" aria-live="polite"></p>
        <p class="edition-week-range"></p>
        <ol class="edition-week-days" aria-label="Dates in this ISO week"></ol>
        <input type="hidden" name="">
      </section>`;
    this.#year=this.querySelector("#"+uid+"-year");
    this.#week=this.querySelector("#"+uid+"-week");
    this.#prev=this.querySelector("[data-prev]");
    this.#next=this.querySelector("[data-next]");
    this.#range=this.querySelector(".edition-week-range");
    this.#calendar=this.querySelector(".edition-week-days");
    this.#announcement=this.querySelector(".edition-week-code");
    this.#error=this.querySelector("[role=status]");
    this.#hidden=this.querySelector('input[type="hidden"]');
    this.#hidden.name=this.getAttribute("name")||"editionWeek";
    this.#year.defaultValue=String(this.#initial.year);
    this.#week.defaultValue=String(this.#initial.number);
    for(const field of [this.#year,this.#week])field.addEventListener("input",()=>this.#validate());
    this.#prev.addEventListener("click",()=>this.#nudge(-1));
    this.#next.addEventListener("click",()=>this.#nudge(1));
    this.#set(this.#initial,"initial",false);
  }

  get value(){
    const current=this.#current||parse(this.getAttribute("value"))||parse("2020-W53");
    return weekCode(current.year,current.number);
  }

  set value(value){
    const current=parse(value);
    if(!current)throw new RangeError("Use a valid ISO week in YYYY-Www form.");
    if(!this.#year)this.setAttribute("value",value);
    else this.#set(current,"api",false);
  }

  get dates(){
    return [...(this.#current||parse(this.value)).dates];
  }

  #validity(yearError,weekError){
    this.#year.setCustomValidity(yearError);
    this.#week.setCustomValidity(weekError);
    this.#year.setAttribute("aria-invalid",String(Boolean(yearError)));
    this.#week.setAttribute("aria-invalid",String(Boolean(weekError)));
    const text=yearError||weekError;
    if(this.#error.textContent!==text)this.#error.textContent=text;
    const locked=Boolean(text);
    this.#prev.disabled=locked||(this.#current.year===firstYear&&this.#current.number===1);
    this.#next.disabled=locked||(this.#current.year===lastYear&&this.#current.number===isoWeeksInYear(lastYear));
  }

  #validate(){
    const year=this.#year.valueAsNumber,number=this.#week.valueAsNumber;
    if(!safeYear(year)){
      this.#week.max="53";
      this.#validity("Enter an ISO week-year from "+firstYear+" to "+lastYear+".","");
      return;
    }
    const max=isoWeeksInYear(year);
    this.#week.max=String(max);
    const dates=isoWeekRange(year,number);
    if(!dates){
      this.#validity("",year+" has "+max+" ISO weeks. Enter a whole number from 1 to "+max+".");
      return;
    }
    this.#set({year,number,dates},"input",true,false);
  }

  #nudge(direction){
    const {year,number}=this.#current;
    let y=year,n=number+direction;
    if(n<1){y--;if(!safeYear(y))return;n=isoWeeksInYear(y);}
    else if(n>isoWeeksInYear(y)){y++;n=1;}
    const dates=isoWeekRange(y,n);
    if(!dates)return;
    this.#set({year:y,number:n,dates},direction<0?"previous":"next",true);
  }

  #set(current,source,emit,writeControls=true){
    const previous=this.#current?this.value:null;
    this.#current=current;
    this.#week.max=String(isoWeeksInYear(current.year));
    if(writeControls){
      this.#year.value=String(current.year);
      this.#week.value=String(current.number);
    }
    this.#hidden.value=this.value;
    this.#validity("","");
    if(previous!==this.value||!this.#calendar.children.length) {
      this.#render();
      if(emit)this.dispatchEvent(new CustomEvent("koma-edition-week-change",{bubbles:true,detail:{value:this.value,dates:this.dates,source}}));
    }
  }

  #render(){
    const dates=this.#current.dates;
    this.#announcement.value=this.value;
    this.#range.textContent=dates[0]+" through "+dates.at(-1);
    const doc=this.ownerDocument;
    this.#calendar.replaceChildren(...dates.map((date,i)=>{
      const cell=doc.createElement("li");
      const head=doc.createElement("strong");
      head.textContent=weekdays[i];
      const dateNode=doc.createElement("time");
      dateNode.dateTime=date;
      dateNode.textContent=monthDay.format(new Date(date+"T00:00:00.000Z"));
      cell.append(head,dateNode);
      return cell;
    }));
  }
}
if(!customElements.get("koma-edition-week"))customElements.define("koma-edition-week",KomaEditionWeek);
