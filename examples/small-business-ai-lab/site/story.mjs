import {galleryScenario} from './bake.mjs';

const flow=document.querySelector('.storyFlow');
const chapters=[...flow.querySelectorAll('.chapter')];
const options=flow.querySelector('.storyOptions');
const byId=id=>document.getElementById(id);
const choices={
  later:[
    'The 7:30 van gives you one more hour in the kitchen. All 288 pastries fit, with no spare trays. Check with the baker before confirming.',
    '“Would the 7:30 van work for all 36 pastries? I’ll confirm once I’ve checked with the baker.”'
  ],
  earlier:[
    'The extra cycle fits all 168 pastries on the first van. Before you offer it, check whether the baker, the dough and the oven can all be ready at 4:40.',
    '“We’d need an earlier start for the 6:30 van. Let me check with the baker before I promise that.”'
  ],
  original:[
    'Only 144 of the 168 pastries would be ready. Keep the request on hold. The gallery needs the whole order together.',
    '“We can’t fit all 36 on our usual 6:30 run. Would a later departure work for you?”'
  ]
};
function choose(key){
  const {first,wave,result}=galleryScenario(key);
  const [note,reply]=choices[key];
  const count=i=>result.byVan[i].reduce((a,b)=>a+b,0)+' pastries';
  for(const button of options.children)button.setAttribute('aria-pressed',String(button.dataset.plan===key));
  byId('departure').textContent=result.ok?(wave?'7:30 van':'6:30 van'):'On hold';
  byId('firstLoad').textContent=Math.floor(first/60)+':'+String(first%60).padStart(2,'0')+' am';
  byId('firstCount').textContent=count(0)+(result.ok?'':' needed');
  byId('secondCount').textContent=count(1);
  byId('decisionNote').textContent=note;
  byId('draftReply').textContent=reply;
  byId('openPlan').href='bake.html?plan='+key+'#play';
}
for(const button of options.children)button.onclick=()=>choose(button.dataset.plan);
choose('later');
options.hidden=false;

// Follow native scrolling. On compact screens, print and reduced motion the
// documents stay in the reading order without any sticky transitions.
const wide=matchMedia('screen and (min-width:950px) and (min-height:710px) and (prefers-reduced-motion:no-preference)');
let active=-1,queued=false;
function sync(){
  queued=false;
  if(!wide.matches)return;
  const mid=(innerHeight+document.querySelector('header').offsetHeight)/2;
  let current=0;
  chapters.forEach((c,i)=>{if(c.firstElementChild.getBoundingClientRect().top<=mid)current=i});
  if(current!==active){
    chapters.forEach((c,i)=>c.classList.toggle('current',i===current));
    active=current;
  }
}
function onScroll(){
  if(!queued&&wide.matches){queued=true;requestAnimationFrame(sync)}
}
function layout(){
  flow.classList.toggle('linked',wide.matches);
  sync();
}
wide.addEventListener('change',layout);
window.addEventListener('resize',onScroll);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('pageshow',layout);
layout();
