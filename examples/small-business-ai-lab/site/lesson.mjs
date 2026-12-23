import {calculator,setupCalculator} from './catering.mjs';
import {lessons} from './lesson-data.mjs';

const id=new URL(location.href).searchParams.get('shop');
const job=lessons.find(l=>l.id===id)||lessons[0];
const index=lessons.indexOf(job);
const next=lessons[index+1];
const byId=id=>document.getElementById(id);
const lines=notes=>notes.map(([name,line])=>name+' — '+line).join('\n');
const records=(name,notes)=>`<aside class="slip"><h3>${name}</h3><dl>${notes.map(([who,says])=>
  `<div><dt>${who}</dt><dd>${says}</dd></div>`).join('')}</dl></aside>`;
const choice=(key,legend,options)=>`<div class="pick" id="${key}" role="group" aria-labelledby="${key}Title">
  <h2 tabindex="-1" id="${key}Title">${legend}</h2>
  ${options.map(([label])=>`<button type="button" aria-pressed="false">${label}</button>`).join('')}
  <p class="reason" role="status"></p></div>`;
const chapter=(number,title)=>`<div class="stepLabel"><span>0${number}</span> ${title}</div>`;
const forward=(target,text)=>`<button class="cta" data-forward="${target}">${text} <span aria-hidden="true">↓</span></button>`;
const copy=(key,label)=>`<div class="copyLesson"><button type="button" data-copy="${key}">${label}</button><span role="status"></span><textarea aria-label="Text to copy" readonly hidden></textarea></div>`;

document.title=job.headline+' · AI with Martin';
// Only authored examples enter this template. Visitor text stays in the textarea.
byId('lesson').innerHTML=`
  <div class="wrap lessonLead">
    <div><div class="kicker">Lesson ${index+1} of 3 · ${job.skill}</div>
    <h1>${job.headline}</h1><p>${job.scene}</p>
      ${job.id==='cafe'?'<a class="plainLink" href="#quote">Try the quote calculator ↓</a>':''}</div>
    <img src="${job.art}.svg" width="260" height="154" alt="">
  </div>
  <div class="wrap lessonInfo"><span>Practice here with sample replies. No sign-in needed.</span>
   <a href="first-lessons.txt" download>Practice on paper ↓</a></div>
  <section class="wrap stage split" id="decision" tabindex="-1" aria-labelledby="guessTitle">
    ${records(job.record,job.notes)}
    <div>${chapter(1,'Your call')}${choice('guess',job.decision,job.picks)}
      <div id="guessNext" hidden>${forward('ask','See how I’d ask')}</div>
    </div>
  </section>
  <section class="tint" id="ask" hidden tabindex="-1" aria-labelledby="askTitle">
    <div class="wrap stage split">
      <div>${chapter(2,'Ask ChatGPT')}<h2 id="askTitle">What would you type?</h2>
        <p>You might start with something like this.</p><p class="firstQuestion">“${job.first}”</p><p>${job.why}</p>
        <details><summary>First time using ChatGPT?</summary>
          <p>Choose “Copy question and notes.” <a class="chatLink" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Open ChatGPT ↗</a> and choose New chat. Paste into the message box and press Send. Then come back to compare. You can also say your question out loud using dictation on your device.</p>
          <p>Prefer to stay here? Read the practice reply and see what you’d change.</p>
        </details>
      </div>
      <div class="exchange">
        <h3>I’d ask it this way</h3><p>${job.request}</p>
        <details><summary>See the notes that go with it</summary><p class="notesText" id="included"></p></details>
        ${copy('request','Copy question and notes')}
        ${forward('fix','Read a practice reply')}
      </div>
    </div>
  </section>
  <section class="wrap stage" id="fix" hidden tabindex="-1" aria-labelledby="fixPickTitle">
    <div class="split">
      <div>${chapter(3,'Check the reply')}
        <div class="draft"><h3>Practice reply · Find the mistake</h3><p>${job.draft}</p></div>
        <details><summary>Look back at the original notes</summary><p class="notesText" id="againNotes"></p></details>
      </div>
      <div>${choice('fixPick',job.catch,job.options)}</div>
    </div>
    <div id="repair" hidden tabindex="-1" class="split">
      <div><h3>Here’s what I’d say back</h3><p class="aside">If you got the same mistake, try this in the same chat.</p><p class="firstQuestion">${job.pushback}</p>${copy('repair','Copy follow-up')}</div>
      <div><h3>A better reply</h3><p>${job.repaired}</p>${job.secondLanguage?'<p lang="es">'+job.secondLanguage+'</p>':''}
        <p>${job.lesson}</p>${forward('solo','Try one on your own')}</div>
    </div>
  </section>
  <section class="tint" id="solo" hidden tabindex="-1" aria-labelledby="soloTitle">
    <div class="wrap stage">
      <div class="split">
        <div>${chapter(4,'On your own')}<h2 id="soloTitle">${job.soloTitle}</h2><p>${job.solo}</p>
          ${records('This time',job.fresh)}
        </div>
        <div class="scratch">
          <label for="mine">How would you ask?</label>
          <p id="hint">Write it like you’d ask a coworker. You can try it in a new chat or work it out here. Use just the sample details.</p>
          <textarea id="mine" aria-describedby="hint" rows="4" maxlength="1800" placeholder="Type your question here…"></textarea>
          <p class="hint" id="reminder" role="status"></p>
          ${copy('mine','Copy my question and notes')}
          <label class="paperOption"><input id="paper" type="checkbox"> I tried it on paper or in ChatGPT.</label>
          ${forward('key','See what to check')}
        </div>
      </div>
      <div id="key" class="key" tabindex="-1" hidden>
        <h3>How did yours turn out?</h3><p>${job.key}</p>
        <p>Read your answer back. Which of these did you catch?</p>
        ${job.checks.map(q=>`<label><input type="checkbox"> ${q}</label>`).join('')}
        <button id="retry" class="plainLink">Go back to my question ↑</button>
      </div>
    </div>
  </section>
  <section class="wrap stage split" hidden id="take" aria-labelledby="takeTitle">
    <div>${chapter(5,'Back at work')}<h2 id="takeTitle">Try it on a job you know.</h2><p>${job.field}</p>
      <p>Would you use this again? Count the time you spent checking it, too.</p>
      <a class="plainLink" href="${job.next[1]}">${job.next[0]} →</a>
    </div>
    <div class="pocket"><h3>Keep this for next time</h3><p>${job.keep}</p>
      ${copy('keep','Copy starter question')}
      <button class="plainLink" id="save">Save my practice sheet ↓</button>
      <small>Includes your question and the checks you marked.</small>
    </div>
  </section>
  <div class="wrap onward" id="continue" hidden>
    <a class="plainLink" href="./#learn">See all lessons</a>
    <a class="cta" href="${next?'lesson.html?shop='+next.id:'./#moreLessons'}">${next?'Next up · '+next.shop:'Choose your next job'} <span aria-hidden="true">→</span></a>
  </div>
  ${job.id==='cafe'?calculator(copy):''}`;

const sample=job.context+'\n'+lines(job.notes);
byId('included').textContent=sample;
byId('againNotes').textContent=sample;
const mine=byId('mine');
function go(el){
  el.focus({preventScroll:true});
  el.scrollIntoView({block:'start',behavior:'instant'});
}
function bind(id,options,answer,reveal){
  const group=byId(id);
  const buttons=[...group.querySelectorAll('button')];
  const reason=group.querySelector('.reason');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const match=i===answer;
    reason.textContent=options[i][1]+(match?'':' Try again.');
    reason.classList.toggle('right',match);
    byId(reveal).hidden=!match;
    if(match&&id==='fixPick'){
      byId(reveal).focus({preventScroll:true});
      reason.scrollIntoView({block:'start',behavior:'instant'});
    }
    else (match?byId(reveal):reason).scrollIntoView({block:'nearest',behavior:'instant'});
  });
}
bind('guess',job.picks,job.correct,'guessNext');
bind('fixPick',job.options,job.evidence,'repair');

function remind(){
  byId('reminder').textContent='Write a question first, or tick the box if you’ve tried it elsewhere.';
  mine.focus();
  byId('reminder').scrollIntoView({block:'nearest',behavior:'instant'});
}
mine.oninput=()=>{
  byId('reminder').textContent='';
  byId('key').hidden=byId('take').hidden=byId('continue').hidden=true;
  byId('key').querySelectorAll('input').forEach(input=>input.checked=false);
  const fallback=byId('solo').querySelector('.copyLesson textarea');
  fallback.value='';fallback.hidden=true;
  byId('solo').querySelector('.copyLesson span').textContent='';
};
for(const button of document.querySelectorAll('[data-forward]'))button.onclick=()=>{
  const target=byId(button.dataset.forward);
  if(target.id==='key'){
    if(!mine.value.trim()&&!byId('paper').checked)return remind();
    byId('reminder').textContent='';
    byId('take').hidden=byId('continue').hidden=false;
  }
  target.hidden=false;go(target);
};
byId('retry').onclick=()=>{
  byId('key').hidden=byId('take').hidden=byId('continue').hidden=true;
  byId('paper').checked=false;mine.oninput();go(mine);
};
const texts={
  request:()=>job.request+'\n\n'+sample,
  repair:()=>job.pushback,
  mine:()=>mine.value.trim()+'\n\n'+lines(job.fresh),
  keep:()=>job.keep
};
if(job.id==='cafe')texts.quote=setupCalculator();
for(const button of document.querySelectorAll('[data-copy]'))button.onclick=async()=>{
  if(button.dataset.copy==='mine'&&!mine.value.trim()){
    remind();byId('reminder').textContent='Type a question here first so there’s something to copy with the notes.';return;
  }
  const message=texts[button.dataset.copy]();
  const status=button.nextElementSibling,field=status.nextElementSibling;
  try{
    await navigator.clipboard.writeText(message);
    status.textContent='Copied ✓';field.hidden=true;
  }catch{
    field.hidden=false;field.value=message;field.focus();field.select();
    status.textContent='Text selected. Choose Copy on your device.';
  }
};
byId('save').onclick=()=>{
  const marked=[...byId('key').querySelectorAll('input')].map((box,i)=>(box.checked?'[x] ':'[ ] ')+job.checks[i]);
  const text=['AI with Martin · '+job.shop,job.skill,job.soloTitle,lines(job.fresh),
    'My question',mine.value.trim()||'I tried it elsewhere.','What to check',job.key,marked.join('\n'),
    'Next time',job.keep,job.field,'https://ai-with-martin.vercel.app/lesson.html?shop='+job.id].join('\n\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  link.download=job.id+'-practice.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
