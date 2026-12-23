import {cases, prompt, records} from './cases.mjs';

const $ = id => document.getElementById(id);
const url = new URL(location.href);
const current = cases.find(c=>c.id===url.searchParams.get('job')) || cases[0];
const next = cases[(cases.indexOf(current)+1)%cases.length];
let changed = url.searchParams.get('v')==='2';
let copyAttempt=0;
const node=(tag,text,cls)=>{
  const n=document.createElement(tag);
  n.textContent=text;
  if(cls)n.className=cls;
  return n;
};
document.title=current.title+' · AI with Martin';
$('industry').textContent=current.label+'  /  Fictional case';
$('illustration').src=current.id+'.svg';
$('title').textContent=current.title;
$('intro').textContent=current.intro;
$('guide').textContent=current.guide;
$('compare').textContent=current.compare;
$('question').textContent=current.decision;
$('switchLabel').textContent=current.change;
$('fit').textContent=current.fit;
$('skip').textContent=current.skip;
$('why').textContent=current.evidence;
for(const [name,href] of current.links){
  const a=node('a',name+' ↗');
  a.href=href;
  const li=node('li','');li.append(a);$('links').append(li);
}
$('blank').value=prompt(current,false,true);
$('nextCase').href='case.html?job='+next.id;
$('nextCase').textContent='Next case · '+next.label+' →';

function version(focus=false){
  copyAttempt++;
  $('toggle').setAttribute('aria-checked',String(changed));
  $('round').textContent=changed?'Round 2 of 2':'Round 1 of 2';
  $('changeNote').textContent=changed ? current.changed+' Read the highlighted line and choose again.' : 'After you answer, flip this switch to try a second version.';
  $('records').replaceChildren(...records(current,changed).map(r=>{
    const li=node('li','',r.changed?'altered':'');
    const detail=node('div','');
    detail.append(node('b',r.title+(r.changed?' · Changed':'')),node('p',r.text));
    li.append(node('span',r.label),detail);
    return li;
  }));
  $('result').hidden=true;
  $('result').replaceChildren();
  $('choices').replaceChildren(...current.options.map((option,i)=>{
    const b=node('button','');
    b.append(node('span',String(i+1)),node('span',option));
    b.addEventListener('click',()=>answer(i));
    return b;
  }));
  $('example').value=prompt(current,changed);
  $('sampleStatus').textContent='';
  $('promptPreview').open=false;
  if(focus){
    $('choices').firstElementChild.focus({preventScroll:true});
    document.querySelector('.call').scrollIntoView({block:'start'});
  }
}

function alternate(){
  changed=!changed;
  if(changed)url.searchParams.set('v','2');
  else url.searchParams.delete('v');
  history.replaceState(null,'',url);
  version();
  const edited=$('records').children[current.records.findIndex(r=>r.length>2)];
  // Keep the edited record and the keyboard focus together on short screens.
  const panel=document.querySelector('.experiment');
  const available=innerHeight-document.querySelector('header').offsetHeight-30;
  const bottom=$('toggle').getBoundingClientRect().bottom;
  const fitsFrom=element=>bottom-element.getBoundingClientRect().top<=available;
  if(!fitsFrom(edited))edited.tabIndex=-1;
  (fitsFrom(edited)?$('toggle'):edited).focus({preventScroll:true});
  const target=matchMedia('(min-width:781px)').matches&&fitsFrom(panel)?panel:edited;
  target.scrollIntoView({block:'start'});
}
$('toggle').onclick=alternate;
function answer(i){
  const v=current.versions[Number(changed)];
  const result=$('result');
  const correct=i===v.correct;
  [...$('choices').children].forEach((b,j)=>{
    b.disabled=true;
    if(j===v.correct)b.classList.add('right');
    else if(i===j)b.classList.add('miss');
    if(j===v.correct || i===j){
      const note=i===j?(correct?'Your choice · Correct':'Your choice'):'Correct answer';
      b.lastElementChild.prepend(node('small',note,'answerNote'));
    }
  });
  const heading=node('h3',v.verdict);
  heading.tabIndex=-1;
  const label=correct?'You got it.':'Review option '+(v.correct+1)+'.';
  const pick='You chose '+(i+1)+'.';
  heading.setAttribute('aria-label',pick+' '+label+' '+v.verdict);
  const facts=node('dl','');
  for(const [item,ref] of v.checks)facts.append(node('dt',item),node('dd',ref));
  const redo=node('button','Retry','retry');
  redo.onclick=()=>version(true);
  const variation=node('button',changed?'Try the original case':'Change one fact →','cta');
  variation.onclick=alternate;
  const row=node('div','','buttons');
  row.append(variation,redo);
  result.replaceChildren(node('span',pick+' ','pick'),node('b',label,'label'),heading,node('p',v.reasoning),
    node('b','Check against the records','factTitle'),facts,
    node('b',current.note),node('blockquote',v.draft),node('p',v.trap),row);
  result.hidden=false;
  heading.focus({preventScroll:true});
  if(result.getBoundingClientRect().bottom>innerHeight)result.scrollIntoView({block:'start'});
}

async function copy(field,status){
  const attempt=++copyAttempt;
  try {
    await navigator.clipboard.writeText($(field).value);
    if(copyAttempt===attempt)$(status).textContent=field==='blank'?'Copied. Fill in the brackets in your notes first.':'Copied. Paste into a new ChatGPT chat.';
  } catch {
    if(copyAttempt!==attempt)return;
    if(field==='example')$('promptPreview').open=true;
    $(field).focus();$(field).select();
    $(status).textContent='Text selected. Use your device’s Copy command.';
  }
}
$('sample').onclick=()=>copy('example','sampleStatus');
$('template').onclick=()=>copy('blank','templateStatus');
version();
