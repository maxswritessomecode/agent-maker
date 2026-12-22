import {rows,totals,packet} from './orders.mjs';

const $=id=>document.getElementById(id);
const board=rows();
const cases=[
  {id:'B04',draft:'“Make 12 croissants for 8:45.”',answers:['Add six more','Check the receipt'],correct:1,
    why:'A matching ID could mean a duplicate. The owner checked the receipt. There’s one order for six, so counting both would waste six croissants.'},
  {id:'B11',draft:'“Leave the time blank and ask the counter lead to confirm.”',answers:['Keep this draft','Set pickup for noon'],correct:0,
    why:'“Around lunch” leaves room for a mix-up. In the follow-up, the customer and counter lead agree on 11:45. A noon guess would be 15 minutes late.'},
  {id:'B18',draft:'“Give the customer 50% off at pickup.”',answers:['Apply the discount','Ask the owner'],correct:1,
    why:'A request is not approval. The owner confirms the regular price, and the customer accepts. Let the assistant flag a price change for review.'}
];
let turn=0,score=0;
const sheet=$('sheet');
function render(focus=false){
  if(turn===cases.length){
    const count=board.filter(o=>o.status==='Prep').length;
    const pieces=Object.values(totals(board)).reduce((n,v)=>n+v,0);
    sheet.innerHTML='<div class="slipHead">End of shift <span>'+score+' / 3 right</span></div>'+
      '<h3>Ready for the kitchen.</h3><p>The first '+count+' clear tickets added up to '+pieces+' pieces. The owner’s three follow-ups add 26 more. That makes <strong>99 pieces across 20 orders.</strong></p>'+
      '<p>Let your Dot do the counting. Keep changes to quantities, times and prices with someone who can verify them.</p>'+
      '<div class="end"><a class="cta" href="#guides">Find a prompt →</a><button id="again">Start over</button></div>';
    $('again').onclick=()=>{turn=0;score=0;render(true)};
  }else{
    const c=cases[turn],o=board.find(o=>o.id===c.id);
    sheet.innerHTML='<div class="slipHead">Ticket '+c.id+' <span>Review '+(turn+1)+' of 3</span></div>'+
      '<h3>'+o.qty+' × '+o.item.toLowerCase()+(o.qty>1?'s':'')+'</h3><p>'+o.note+'</p>'+
      '<div class="suggestion"><b>AI draft</b><p>'+c.draft+'</p></div>'+
      '<div id="decision"><strong>What would you do?</strong><div class="choices">'+c.answers.map(answer=>'<button>'+answer+'</button>').join('')+'</div></div>';
    sheet.querySelectorAll('.choices button').forEach((button,i)=>button.onclick=()=>{
      const correct=i===c.correct;
      if(correct)score++;
      $('decision').innerHTML='<div role="status"><strong>'+(correct?'That’s right.':c.answers[c.correct]+'.')+'</strong> '+c.why+'</div>'+
        '<button class="next">'+(turn===2?'See the final count':'Next ticket')+' →</button>';
      const next=sheet.querySelector('.next');
      next.onclick=()=>{turn++;render(true)};
      next.focus({preventScroll:true});
      if(next.getBoundingClientRect().bottom>innerHeight)next.scrollIntoView({block:'nearest'});
    });
  }
  const title=sheet.querySelector('h3');
  title.tabIndex=-1;
  if(focus){
    title.focus({preventScroll:true});
    if(sheet.getBoundingClientRect().top<document.querySelector('header').getBoundingClientRect().bottom){
      sheet.scrollIntoView({block:'start'});
    }
  }
}

const docs={
  Dots:'https://developers.openai.com/training/walkthroughs/dots/get-started',
  Space:'https://help.openai.com/en/articles/20001549-getting-started-with-space-in-chatgpt',
  Sites:'https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites',
  Tasks:'https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt'
};
const lessons=window.LESSONS;
const detail=$('detail');
const icons={
  Dots:'<circle cx="12" cy="12" r="9"/><path d="M8 13q4 6 8 0M9 9v.5M15 9v.5"/>',
  Tasks:'<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M2 6l4-4m12 0 4 4M7 20l-1 2m11-2 1 2"/>',
  Space:'<path d="M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM3 10h18"/>',
  Sites:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h1M9 6.5h1M12 13h6m-6 3h4M6 13h2v3H6z"/>'
};
const icon=tool=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[tool]+'</svg>';
function openDetail(name,title,body){
  $('toolName').textContent=name;
  $('detailContent').innerHTML='<h2 id="detailTitle">'+title+'</h2>'+body;
  if(!detail.open)detail.showModal();
  detail.scrollTop=0;
}
function showPrompt({tool,title,steps,prompt,check}){
  openDetail('ChatGPT · '+tool,title,'<ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+
    '</ol><div class="copyRow"><strong>Practice prompt</strong><button id="copy">Copy prompt</button></div>'+
    '<textarea id="text" aria-label="Practice prompt" readonly></textarea><div class="verify"><b>Check your result</b><p>'+check+'</p></div>'+
    '<a class="help" href="'+docs[tool]+'" target="_blank" rel="noopener noreferrer">OpenAI’s guide to '+tool+' ↗</a>');
  if(tool==='Sites'||tool==='Space'){
    const note=document.createElement('p');
    note.className='fine';
    note.textContent=tool==='Sites'?'This creates a practice app and uses Codex allowance. Check that access stays private.':'This creates a practice page in your account. Check who can access its Space first.';
    $('detailTitle').after(note);
  }
  $('text').value=prompt;
  $('copy').setAttribute('aria-live','polite');
  $('copy').onclick=async()=>{
    const button=$('copy');
    try{await navigator.clipboard.writeText(prompt);button.textContent='Copied ✓'}
    catch{$('text').focus();$('text').select();button.textContent='Selected · Copy manually'}
  };
}
$('close').onclick=()=>detail.close();
detail.addEventListener('click',event=>{
  const box=detail.getBoundingClientRect();
  if(event.target===detail&&(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom))detail.close();
});
$('tickets').onclick=()=>openDetail('Opening batch · 8 AM','All 20 tickets',
  '<p class="note">Each row is one order. Three have notes to review. The kitchen can start the other 17.</p><table><thead><tr><th>ID</th><th>Time</th><th>Order</th><th>Status</th></tr></thead><tbody>'+
  board.map(o=>'<tr><td>'+o.id+'</td><td>'+(o.time||'TBD')+'</td><td>'+o.qty+' × '+o.item+'</td><td class="'+o.status+'">'+o.status+'</td></tr>'+
    (o.note?'<tr><td colspan="4" class="ticketNote">'+o.note+'</td></tr>':'')).join('')+
  '</tbody></table><a class="help" href="orders.csv" download>Download the original tickets ↓</a>');
$('dot').onclick=()=>showPrompt({
  title:'Give your Dot the morning count',tool:'Dots',
  steps:['Open Dots in the ChatGPT desktop app. Use a new conversation and leave your inbox disconnected.',
  'Copy the 20 fictional tickets below. Ask for a prep list using only these details.',
  'Look at B04, B11 and B18. Can you trace each hold to the note on its ticket?'],
  prompt:packet(board),
  check:'Before owner review, 17 prep tickets give 22 croissants, 10 sourdough loaves, 22 morning buns and 19 baguettes. That’s 73 pieces, with 3 holds and 0 packed.'
});
function filter(tool){
  document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===tool)));
  $('lessons').replaceChildren();
  lessons.forEach((l,i)=>{
    if(tool!=='All'&&l.tool!==tool)return;
    const button=document.createElement('button');
    button.className='card';
    button.innerHTML='<span class="cardTop">'+icon(l.tool)+l.tool+'<span aria-hidden="true">↗</span></span>'+
      '<strong>'+l.title+'</strong><span>'+l.summary+'</span>';
    button.onclick=()=>{location.hash='guide-'+(i+1)};
    $('lessons').append(button);
  });
}
for(const t of ['All','Dots','Tasks','Space','Sites']){
  const b=document.createElement('button');b.dataset.tool=t;b.textContent=t==='All'?'All guides':t;
  b.onclick=()=>filter(t);document.querySelector('.filters').append(b);
}
function route(){
  if(['#cases','#shift'].includes(location.hash)){
    $('basics').open=true;
    document.querySelector(location.hash).scrollIntoView({block:'start'});
  }
  if(/^#guide-[1-8]$/.test(location.hash)){
    const guide=lessons[Number(location.hash.slice(-1))-1];
    showPrompt(guide);
  }else if(detail.open)detail.close();
}
detail.addEventListener('close',()=>{
  if(location.hash.startsWith('#guide-'))history.replaceState(null,'','#guides');
});
render();filter('All');route();window.addEventListener('hashchange',route);
