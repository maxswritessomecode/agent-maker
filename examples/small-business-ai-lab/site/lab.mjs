import {rows,totals,packet} from './orders.mjs';

const $=id=>document.getElementById(id);
const board=rows();
const cases=[
  {id:'B04',draft:'“Make 12 croissants for 8:45.”',answers:['Add six more','Check the receipt'],correct:1,
    why:'Two notes with the same ticket number could be the same order. The owner checked the receipt. There’s one order for six, so counting both would waste six croissants.'},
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
      '<p>Let ChatGPT do the counting. Keep changes to quantities, times and prices with someone who can verify them.</p>'+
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
  $('guideActions').replaceChildren();
  $('detailContent').innerHTML='<h2 id="detailTitle">'+title+'</h2>'+body;
  if(!detail.open)detail.showModal();
  $('detailContent').scrollTop=0;
}
function showPrompt({trade,tool,title,summary,steps,prompt,check}){
  const note=tool==='Sites'?'This builds a practice site in your account and uses some of your Codex limit. Check that it stays private.':
    tool==='Space'?'This creates a practice page in your account. Check who has access to your Space first.':'';
  openDetail(trade+' · '+(tool==='ChatGPT'?tool:'ChatGPT '+tool),title,
    '<p class="guideScene">'+summary+'</p><h3>Try it yourself</h3><ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+'</ol>'+
    (note?'<p class="fine">'+note+'</p>':'')+
    '<details class="message"><summary>Read the full message</summary><textarea id="text" aria-label="Practice prompt" readonly></textarea></details>'+
    '<section class="verify" id="answerKey" hidden><b>Check your answer</b><p>'+check+'</p></section>'+
    (docs[tool]?'<a class="help" href="'+docs[tool]+'" target="_blank" rel="noopener noreferrer">OpenAI’s guide to '+tool+' ↗</a>':''));
  $('guideActions').innerHTML='<button id="copy" aria-live="polite">Copy prompt</button>'+
    '<button id="checkAnswer" aria-controls="answerKey" aria-expanded="false">Check answer</button>';
  const answer=$('answerKey');
  $('checkAnswer').onclick=()=>{
    answer.hidden=!answer.hidden;
    $('checkAnswer').setAttribute('aria-expanded',String(!answer.hidden));
    $('checkAnswer').textContent=answer.hidden?'Check answer':'Hide answer';
    if(!answer.hidden)answer.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  $('text').value=prompt;
  $('copy').onclick=async()=>{
    const button=$('copy');
    try{await navigator.clipboard.writeText(prompt);button.textContent='Copied ✓'}
    catch{
      $('text').parentElement.open=true;
      $('text').focus();$('text').select();button.textContent='Selected · Copy manually';
    }
  };
  const panel=$('text').parentElement;
  panel.ontoggle=()=>{
    if(panel.open)panel.scrollIntoView({block:'nearest',behavior:'instant'});
  };
}
$('tryMail').hidden=false;
$('tryMail').onclick=()=>showPrompt({
  trade:'Bakery',tool:'ChatGPT',title:'What goes on Hudson’s tray?',
  summary:'A coworker forwarded an old email. Your baker needs one final count before starting the dough.',
  steps:['Copy the example below. It includes the three emails and the note from your counter.','Paste it into a new ChatGPT chat. No access to your inbox is needed.','Match the answer to the order your staff confirmed at 10:02.'],
  prompt:`How many of each kind should we bake for Hudson? Show me the message that settles it. Use only these fictional notes. Explain what to do with the forwarded email. Don’t send anything.

Wednesday standing order for Hudson, 18 plain and 18 chocolate croissants.
Tuesday, 9:12 AM, Hudson email. Can we get 36 plain instead of the 18, same chocolates?
9:47 AM, Hudson correction. I counted the partners twice. Make that 30 plain total. Still 18 chocolate.
10:02 AM, counter note. Confirmed the 9:47 change for this Wednesday only.
10:16 AM, coworker forwarding the 9:12 email. Did anyone see this?`,
  check:'Bake 30 plain and 18 chocolate, 48 in all. The counter confirmed Hudson’s correction. The forwarded email repeats an earlier request. Don’t add a second order or change next week’s count.'
});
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
  trade:'Bakery',title:'What can we start baking?',tool:'Dots',
  summary:'The baker needs a count now. Can you separate clear orders from the ones that need a call?',
  steps:['Copy the example below. It includes all 20 tickets.',
  'Paste it into ChatGPT or give it to a Dot, an assistant in the desktop app. Leave your inbox disconnected.',
  'Find the three orders that need a second look. What does each ticket say?'],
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
    button.innerHTML='<span class="cardTop">'+icon(l.tool)+l.trade+'<span aria-hidden="true">↗</span></span>'+
      '<strong>'+l.title+'</strong><span>'+l.summary+'</span>';
    button.onclick=()=>{location.hash='guide-'+(i+1)};
    $('lessons').append(button);
  });
}
const filters={All:'All jobs',Dots:'Check records',Tasks:'Weekly reviews',Space:'Team notes',Sites:'Build a tool'};
for(const t of Object.keys(filters)){
  const b=document.createElement('button');b.dataset.tool=t;b.textContent=filters[t];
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
  if(location.hash.startsWith('#guide-')){
    history.replaceState(null,'','#guides');
    if(document.activeElement===document.body)$('guides').scrollIntoView({block:'start'});
  }
});
render();filter('All');route();window.addEventListener('hashchange',route);
