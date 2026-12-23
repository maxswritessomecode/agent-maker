import {galleryScenario} from './bake.mjs';

const flow=document.querySelector('.storyFlow');
const chapters=[...flow.querySelectorAll('.chapter')];
const options=flow.querySelector('.storyOptions');
const byId=id=>document.getElementById(id);
const choices={
  later:[
    'Bake 12 for the second van alongside the first 132. Three more batches finish the other 144 by 7. All 288 fit if the baker can keep that pace.',
    '“Would the 7:30 van work for all 36 pastries? I’ll confirm once I’ve checked with the baker.”'
  ],
  earlier:[
    'One extra batch gets all 168 onto the first van. Before you promise it, check that the baker, the dough and the oven can all be ready at 4:40.',
    '“We’d need an earlier start for the 6:30 van. Let me check with the baker before I promise that.”'
  ],
  original:[
    'At the usual start time you have room for only 12 more on the first van. Keep the gallery’s order on hold until you agree on another plan.',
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

// Arriving from the last lesson should show the follow-on jobs.
function moreLessons(){
  if(location.hash==='#moreLessons')byId('moreLessons').open=true;
}
window.addEventListener('hashchange',moreLessons);
moreLessons();
