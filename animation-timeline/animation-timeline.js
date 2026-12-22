const duration=4400;
const art=new URL("./platform-gate-reveal.webp",import.meta.url).href;
let uidCounter=0;
const format=ms=>(Math.round(ms)/1000).toFixed(3)+" s";

export class KomaAnimationTimeline extends HTMLElement{
  #tracks=[];
  #time=0;
  #run=false;
  #frame=null;
  #origin=0;
  #slider;
  #timecode;
  #play;
  #status;
  #stage;
  #visibility=()=>{
    if(this.ownerDocument.hidden)this.pause();
  };

  connectedCallback(){
    if(!this.#slider)this.#init();
    this.ownerDocument.addEventListener("visibilitychange",this.#visibility);
  }

  disconnectedCallback(){
    this.ownerDocument.removeEventListener("visibilitychange",this.#visibility);
    if(this.#frame!==null)cancelAnimationFrame(this.#frame);
    this.#frame=null;
    this.#run=false;
    if(this.#play)this.#updateButton();
  }

  #init(){
    const uid="koma-animation-timeline-"+ ++uidCounter;
    this.innerHTML=`
      <section class="koma-timeline-deck" aria-label="Platform reveal animation">
        <header class="koma-timeline-deck-head"><h2>Platform reveal</h2><span>STUDY / 4.400 S</span></header>
        <div class="koma-timeline-stage" aria-hidden="true">
          <span class="koma-timeline-registration"></span>
          <figure class="koma-timeline-panel"><img alt="" decoding="async" draggable="false"></figure>
          <span class="koma-timeline-blade"></span>
          <p class="koma-timeline-caption">First light<br><em>at the gate.</em></p>
        </div>
        <div class="koma-timeline-controls">
          <button type="button" data-play>Play</button>
          <button type="button" data-reset>Reset timeline</button>
          <output class="koma-timeline-clock" for="${uid}-scrub" aria-live="off"></output>
        </div>
        <label for="${uid}-scrub">Animation position</label>
        <input type="range" id="${uid}-scrub" min="0" max="${duration}" step="1" value="0">
        <ol class="koma-timeline-cues" aria-label="Animation phases">
          <li><button type="button" data-time="0">Start <small>0.000 s</small></button></li>
          <li><button type="button" data-time="800">Ink reveal <small>0.800 s</small></button></li>
          <li><button type="button" data-time="2400">Caption set <small>2.400 s</small></button></li>
          <li><button type="button" data-time="${duration}">Final frame <small>4.400 s</small></button></li>
        </ol>
        <p class="koma-timeline-status" role="status" aria-live="polite"></p>
      </section>`;
    this.#slider=this.querySelector("input[type=range]");
    this.#timecode=this.querySelector("output");
    this.#play=this.querySelector("[data-play]");
    this.#status=this.querySelector("[role=status]");
    this.#stage=this.querySelector(".koma-timeline-stage");
    this.querySelector("img").src=art;
    const tracks=[
      [".koma-timeline-panel",[
        {offset:0,clipPath:"inset(0 100% 0 0)",transform:"translateX(-18px)"},
        {offset:.11,clipPath:"inset(0 100% 0 0)",transform:"translateX(-18px)",easing:"cubic-bezier(.21,.69,.24,1)"},
        {offset:.44,clipPath:"inset(0 0% 0 0)",transform:"translateX(0px)"},
        {offset:1,clipPath:"inset(0 0% 0 0)",transform:"translateX(0px)"}
      ]],
      [".koma-timeline-blade",[
        {offset:0,left:"0%",opacity:0},
        {offset:.1,left:"0%",opacity:0},
        {offset:.11,left:"0%",opacity:1,easing:"cubic-bezier(.21,.69,.24,1)"},
        {offset:.44,left:"100%",opacity:1},
        {offset:.46,left:"100%",opacity:0},
        {offset:1,left:"100%",opacity:0}
      ]],
      [".koma-timeline-caption",[
        {offset:0,opacity:0,transform:"translateY(9px) rotate(-2deg)"},
        {offset:.49,opacity:0,transform:"translateY(9px) rotate(-2deg)",easing:"cubic-bezier(.2,.73,.31,1)"},
        {offset:.64,opacity:1,transform:"translateY(0px) rotate(0deg)"},
        {offset:1,opacity:1,transform:"translateY(0px) rotate(0deg)"}
      ]]
    ];
    this.#tracks=tracks.map(([selector,frames])=>{
      const animation=this.querySelector(selector).animate(frames,{duration,fill:"both"});
      animation.pause();
      animation.currentTime=0;
      return animation;
    });
    this.#play.addEventListener("click",()=>this.#run?this.pause():this.play());
    this.querySelector("[data-reset]").addEventListener("click",()=>{
      this.seek(0);
      this.#status.textContent="Timeline reset.";
    });
    this.#slider.addEventListener("input",()=>this.seek(this.#slider.valueAsNumber));
    this.#slider.addEventListener("keydown",event=>{
      const by={ArrowLeft:-100,ArrowDown:-100,ArrowRight:100,ArrowUp:100,PageDown:-1000,PageUp:1000}[event.key];
      if(by===undefined)return;
      event.preventDefault();
      this.seek(this.#time+by);
    });
    for(const button of this.querySelectorAll("[data-time]"))button.addEventListener("click",()=>this.seek(Number(button.dataset.time)));
    this.#render(0);
  }

  get currentTime(){return Math.round(this.#time);}
  get playing(){return this.#run;}
  get duration(){return duration;}

  seek(milliseconds){
    if(!this.#slider||!Number.isFinite(milliseconds))return false;
    this.#halt();
    this.#render(Math.max(0,Math.min(duration,milliseconds)));
    this.#status.textContent="Paused at "+format(this.#time)+".";
    return true;
  }

  play(){
    if(!this.#slider||this.#run)return false;
    if(this.#time>=duration)this.#render(0);
    this.#run=true;
    this.#origin=performance.now()-this.#time;
    this.#frame=requestAnimationFrame(this.#step);
    this.#status.textContent="Animation playing.";
    this.#updateButton();
    return true;
  }

  pause(){
    if(!this.#run)return false;
    this.#halt();
    this.#status.textContent="Paused at "+format(this.#time)+".";
    return true;
  }

  #halt(){
    this.#run=false;
    if(this.#frame!==null)cancelAnimationFrame(this.#frame);
    this.#frame=null;
    this.#updateButton();
  }

  #step=now=>{
    if(!this.#run)return;
    this.#frame=null;
    const elapsed=Math.max(0,Math.min(duration,now-this.#origin));
    this.#render(elapsed);
    if(elapsed>=duration){
      this.#halt();
      this.#status.textContent="Animation finished.";
    }else{
      this.#frame=requestAnimationFrame(this.#step);
    }
  };

  #updateButton(){
    const label=this.#run?"Pause":this.#time>=duration?"Replay":"Play";
    if(this.#play.textContent!==label)this.#play.textContent=label;
    if(this.#stage.dataset.playing!==String(this.#run))this.#stage.dataset.playing=String(this.#run);
  }

  #render(milliseconds){
    this.#time=milliseconds;
    for(const track of this.#tracks)track.currentTime=milliseconds;
    const rounded=this.currentTime;
    this.#slider.value=String(rounded);
    this.#slider.setAttribute("aria-valuetext",format(rounded)+" of "+format(duration));
    this.#timecode.value=format(rounded)+" / "+format(duration);
    this.#updateButton();
  }
}
if(!customElements.get("koma-animation-timeline"))customElements.define("koma-animation-timeline",KomaAnimationTimeline);
