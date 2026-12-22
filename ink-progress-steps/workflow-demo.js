import './ink-progress-steps.js';
const tracker=document.querySelector('koma-ink-progress-steps');
const next=document.querySelector('[data-next]');
const skip=document.querySelector('[data-skip]');
const undo=document.querySelector('[data-undo]');
let steps=[
 {id:'manuscript',label:'Manuscript',description:'Pages signed off.',status:'complete'},
 {id:'spot-ink',label:'Spot ink',description:'One extra color pass.',status:'current',optional:true},
 {id:'proof',label:'Final proof',description:'Inspect the folded copy.',status:'upcoming'},
 {id:'bind',label:'Bind copies',description:'Gather and bind the run.',status:'upcoming'}
];
const stack=[];
function display(motion=''){
 tracker.dataset.motion=motion;
 tracker.steps=steps;
 const active=steps.find(x=>x.status==='current');
 next.disabled=!active;skip.disabled=!active?.optional;undo.disabled=!stack.length;
}
function move(status){
 const i=steps.findIndex(x=>x.status==='current');
 if(i<0||(status==='skipped'&&!steps[i].optional))return;
 const focused=document.activeElement;
 stack.push(steps);
 const following=steps.findIndex((x,index)=>index>i&&x.status==='upcoming');
 steps=steps.map((x,index)=>index===i?{...x,status}:index===following?{...x,status:'current'}:x);
 display('forward');
 // If the action just became disabled, leave keyboard users on the remaining valid path.
 if((next.disabled&&focused===next)||(skip.disabled&&focused===skip)){
  (next.disabled?undo:next).focus({preventScroll:true});
 }
}
next.addEventListener('click',()=>move('complete'));
skip.addEventListener('click',()=>move('skipped'));
undo.addEventListener('click',()=>{
 if(!stack.length)return;
 const focused=document.activeElement;
 steps=stack.pop();display('reverse');
 if(undo.disabled&&focused===undo)next.focus({preventScroll:true});
});
display();
