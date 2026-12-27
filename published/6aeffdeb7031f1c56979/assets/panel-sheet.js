import {$} from '../../../published/b01814da7941011e5574/assets/ui.js';

const modes=['map','standard','detail'];
const labels=['地図優先','標準','詳細'];
const phone=window.matchMedia('(max-width:620px)');
const main=document.querySelector('main');
const grip=$('sheetGrip');
const preference='kyoto.guide.sheet.v1';
function readPreference(){
  try{const n=modes.indexOf(localStorage.getItem(preference));return n<0?0:n;}
  catch{return 0;}
}
let preferred=readPreference();
let at=1, drag=null, blockClick=false;

function set(next,announce=false){
  at=Math.max(0,Math.min(2,next));
  main.dataset.sheet=modes[at];
  main.classList.toggle('expanded',at===2);
  $('handle').setAttribute('aria-expanded',at===2);
  $('handle').setAttribute('aria-label',at===2?'地図を広げる':'案内を広げる');
  grip.setAttribute('aria-label','案内の高さ: '+labels[at]+'。上下キーで変更');
  $('sheetMode').textContent=labels[at];
  if(announce){
    preferred=at;
    try{localStorage.setItem(preference,modes[at]);}catch{}
  }
  if(announce)$('sheetStatus').textContent='案内の高さ: '+labels[at];
}
export function showMapSheet(){
  if(phone.matches)set(0);
}
export function opensSheet(on){
  if(phone.matches)set(on?2:preferred);
  else{
    main.classList.toggle('expanded',on);
    $('handle').setAttribute('aria-expanded',on);
    $('handle').setAttribute('aria-label',on?'地図を広げる':'案内を広げる');
  }
}
export function setupSheet(){
  set(phone.matches?preferred:1);
  $('sheetMap').addEventListener('click',()=>{
    showMapSheet();
    $('sheetStatus').textContent='地図優先';
    requestAnimationFrame(()=>requestAnimationFrame(()=>($('paper').hidden?$('street'):$('paper')).focus({preventScroll:true})));
  });
  phone.addEventListener('change',()=>set(phone.matches?preferred:1));
  grip.addEventListener('click',e=>{
    if(blockClick&&e.detail!==0){blockClick=false;return;}
    set((at+1)%modes.length,true);
  });
  grip.addEventListener('keydown',e=>{
    const next={ArrowUp:at+1,ArrowDown:at-1,Home:0,End:2}[e.key];
    if(next===undefined)return;
    e.preventDefault();set(next,true);
  });
  grip.addEventListener('pointerdown',e=>{
    if(!phone.matches||!e.isPrimary||e.button!==0)return;
    blockClick=false;
    grip.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  });
  grip.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const delta=e.clientY-drag.y;
    grip.style.setProperty('--nudge',Math.max(-9,Math.min(9,delta/5))+'px');
  });
  const finish=(e,cancel=false)=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dy=e.clientY-drag.y, dx=e.clientX-drag.x;
    drag=null;grip.style.removeProperty('--nudge');
    if(!cancel&&Math.abs(dy)>=24&&Math.abs(dy)>Math.abs(dx)){
      blockClick=true;set(at+(dy<0?1:-1),true);
    }
  };
  grip.addEventListener('pointerup',e=>finish(e));
  grip.addEventListener('pointercancel',e=>finish(e,true));
  grip.addEventListener('lostpointercapture',e=>finish(e,true));
}
