import "./build-plans.mjs";
// Generate readable HTML, plain-text handouts and the self-contained classroom kit.
// Run from this directory with Node 22+ and Python 3. Never include account links or inputs.
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const save=(file,content)=>writeFileSync('site/'+file,content);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link='https://ai-with-martin.vercel.app/';
const courses=[
  {
    slug:'coffee', sector:'Café', title:'Teach the next shift',
    intro:'Listen to a café owner’s routine. Turn it into a guide in English and Spanish, then rehearse a difficult pickup with a new hire.',
    try:'Start with the owner’s note. Switch languages, ask the trainer a question and try all three rounds.',
    use:'Use the same chat for all three prompts. Review the transcript and ask a bilingual teammate to verify the guide before anyone trains from it.',
    goal:'Give a teammate the owner’s note and ask them to teach the rule back in their own words. Listen for the evening class exception.',
    test:'Spot a translation mistake',
    facts:[['Owner','Close the pickup counter at 6 PM unless an evening class is running. In that case, ask the shift lead when to close.'],['Flawed draft','Cierra el mostrador de recogida a las 6 de la tarde.']],
    question:'A class is still going at six. What should the Spanish guide tell the trainee?',
    options:['Close at six','Ask the shift lead','Wait until seven'],correct:1,
    fix:'The draft says to close at six. It loses the exception. Repair the handbook, checklist and quiz together.',
    spanish:'Cierra el mostrador de recogida a las 6 de la tarde, salvo que haya una clase en curso a esa hora. En ese caso, pregunta a la persona a cargo del turno cuándo cerrar.',
    deliverable:'Hand a teammate a bilingual checklist. Ask them to role-play an ordinary closing and a closing during a class.'
  },
  {
    slug:'groom', sector:'Grooming salon', title:'Build a handoff app',
    intro:'Two dogs named Pip are coming in today. Start with the salon’s spreadsheet and build a small app that keeps their instructions separate.',
    try:'Open the original sheet. Return to the board, require pickup times and use a sample reply. Export the handoff to see what the next shift gets.',
    use:'Use a single ChatGPT conversation with Sites available. Aim for a 30-minute first build. Check the preview, keep access private and expect build time to vary.',
    goal:'Add a rule that fits your shop. Test on a missing detail, then fix it and check that the right visit comes off hold.',
    test:'Two Pips, one change',
    facts:[['P12 · First appointment','Use the reply confirming no bow. Then change the finish to “Blue bow” without confirming it.'],['P31 · Later appointment','This Pip has a confirmed red bow.']],
    question:'Which detail can go in the next shift’s confirmed instructions?',
    options:['P31’s red bow only','Both bows','P12’s blue bow only'],correct:0,
    fix:'Editing P12 cancels its old confirmation. Keep it on hold and leave the confirmed red bow on P31. Verify both in the download.',
    deliverable:'Show a second person the handoff, then ask them to recover the missing pickup time without changing a different dog.'
  },
  {
    slug:'pottery',sector:'Ceramics studio',title:'Fill a quiet afternoon',
    intro:'Could a weekday pottery class bring in new groups? Try an offer against ten fictional inquiries, then learn to research real organizations without guessing who wants to book.',
    try:'Adjust the day, size or project. Open a group, review the evidence and compare the draft with what you actually know.',
    use:'Try the sample offer first. Use ChatGPT Search for public research when you are ready. A promising lead still needs an owner’s review. This demo sends nothing.',
    goal:'Find one credible match and one tempting mismatch. Show the evidence for each and identify what a public page cannot establish.',
    test:'The tenth group',
    facts:[['Your offer','Tuesday at 2 PM. You have space for 12.'],['A group’s website','“Our team of ten gets together every month.” No day is listed.']],
    question:'Nine other groups already fit. Can you count this one as the tenth?',
    options:['Yes, they fit the room','No, the group is too large','Check the day first'],correct:2,
    fix:'Their schedule is unknown. Keep the row under Check. If they later say weekends only, skip this Tuesday offer. Nine verified matches beat a list padded to ten.',
    deliverable:'Leave with a blank research tracker, a group offer and a review process. Do not send an outreach draft during the workshop.'
  }
];

for (const [index,c] of courses.entries()){
  const {slug:s}=c;
  const {lesson:l}=await import('./site/'+s+'.mjs');
  const next=courses[(index+1)%courses.length];
  const instructions=l.steps.map(({title,body,prompt},i)=>[
    'STEP '+(i+1)+' · '+title,body,'Prompt',prompt
  ].join('\n\n')).join('\n\n');
  const facts=c.facts.map(([label,words])=>label+'\n'+words).join('\n\n');
  const key=c.options[c.correct]+'. '+c.fix+(c.spanish?'\n'+c.spanish:'');
  const takeaway=['AI WITH MARTIN    /    '+c.sector.toUpperCase(),c.title,link+s+'.html',c.intro,c.try,c.use,
    'Use fictional data. These samples do not connect to your business. Use approved, redacted examples only when adapting them. Review any draft before acting.',instructions,
    'PAIR EXERCISE · '+c.test, facts,c.question,c.options.join('   /   '),'ON YOUR OWN',l.challenge,'CHECK YOUR ANSWERS',key,l.answer,c.deliverable,
    'WHEN TO SKIP IT',l.skip,'FURTHER READING',l.sources.map(({label,url})=>label+'\n'+url).join('\n\n')].join('\n\n')+'\n';
  save(s+'.txt',takeaway);
  const prompts=l.steps.map(({title,body,prompt},i)=>`
      <details class="studentStep"${i===0?' open':''}>
        <summary><span><small>Step 0${i+1}</small>${esc(title)}</span></summary>
        <p>${esc(body)}</p>
        <textarea readonly spellcheck="false" aria-label="Prompt ${i+1}">${esc(prompt)}</textarea>
        <pre class="printPrompt">${esc(prompt)}</pre>
        <div class="copyStep"><button class="cta">Copy prompt ${i+1}</button><span role="status"></span></div>
      </details>`).join('');
  const page=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#fbf8ef">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src https://ai-with-martin.vercel.app/_vercel/insights/view; img-src 'self' data:; object-src 'none'; form-action 'none'; base-uri 'none'">
<title>${esc(c.title)} · AI with Martin</title>
<meta name="description" content="${esc(c.intro)}">
<meta property="og:image" content="${link}share.png">
<link rel="canonical" href="${link}${s}.html">
<link rel="icon" href="mark.svg">
<link rel="stylesheet" href="site.css">
<link rel="stylesheet" href="workshops.css">
<link rel="stylesheet" href="${s}.css">
<script type="module" src="learn.mjs"></script>
<script defer src="traffic.js"></script>
</head>
<body id="top" class="toolPage" data-session="${s}">
<a href="#play" class="skip">Skip to practice</a>
<header><div class="wrap"><a href="./" class="wordmark"><img src="mark.svg" width="40" height="40" alt="">AI with Martin</a>
<div class="toolNav"><a class="takeHome" href="${s}.txt" download>Get the lesson ↓</a><a href="./#workshops">← Workshops</a></div></div></header>
<main class="wrap">
  <div class="toolIntro">
    <div><div class="kicker">${c.sector} · Workshop 0${index+1}</div><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p></div>
    <img src="${s}.svg" width="260" height="154" alt="">
  </div>
  <div class="toolMenu"><a href="#play"><span>01</span> Try it</a><a href="#recipe"><span>02</span> In ChatGPT</a><a href="#challenge"><span>03</span> Test yourself</a><small>Fictional data · No live AI · Refresh to reset</small></div>
  <div id="play" tabindex="-1"></div>
  <noscript>Enable JavaScript for the demo or follow the steps below on paper.</noscript>
  <div class="demoHint"><p>${esc(c.try)}</p><a href="#recipe">How to do this in ChatGPT ↓</a></div>
  <section class="worksheet" id="recipe">
    <div class="lede"><div class="kicker"><i></i>Guided practice</div>
      <h2 class="subhead">Your turn in ChatGPT.</h2>
      <p>${esc(c.use)}</p>
      <p class="privacyNote">Use the fictional examples first. Keep private customer and employee details out of practice chats.</p>
      <div class="carry"><a href="${s}.txt" download>Download lesson ↓</a><button id="printClass">Print lesson</button></div>
    </div>
    <div class="stepList">${prompts}
    </div>
  </section>
  <section class="toolsCheck" id="challenge">
    <div class="checkCopy">
      <div class="kicker">Independent practice</div>
      <h2 class="subhead">Try a new situation.</h2>
      <p class="question">${esc(l.challenge)}</p>
      <details class="answerKey"><summary>Check your answer</summary><p>${esc(l.answer)}</p></details>
    </div>
    <div id="fresh">
      <h3>${esc(c.test)}</h3>
      ${c.facts.map(([label,text],i)=>'<blockquote><b>'+esc(label)+'</b><br><span'+(i&&c.spanish?' lang="es"':'')+'>'+esc(text)+'</span></blockquote>').join('')}
      <p id="ask"><b>${esc(c.question)}</b></p>
      <div role="group" aria-labelledby="ask">${c.options.map((option,i)=>'<button aria-pressed="false" data-answer="'+(i===c.correct)+'">'+esc(option)+'</button>').join('')}</div>
      <div class="answer" role="status"></div>
      <div class="feedback" hidden><p>${esc(c.fix)}</p>${c.spanish?'<p lang="es">'+esc(c.spanish)+'</p>':''}</div>
    </div>
  </section>
  <section class="sourceList">
    <div><b>Is this worth doing at your shop?</b><p>${esc(l.skip)}</p></div>
    <ul>${l.sources.map(({label,url})=>'<li><a href="'+esc(url)+'">'+esc(label)+' ↗</a></li>').join('')}</ul>
  </section>
  <div class="afterClass"><a href="./#workshops">← All workshops</a><a href="${next.slug}.html">Next · ${next.title} →</a></div>
</main>
<footer><div class="wrap"><small>Independent teaching materials by Martin Shin · New York City<br><span class="privacyNote">Vercel counts visits and referring sites. Worksheet entries stay in your browser.</span></small><a href="#top">Back to top ↑</a></div></footer>
</body>
</html>
`;
  save(s+'.html',page);
}
const host=['AI WITH MARTIN     /     TEACH ONE WORKSHOP',
  'Three 30-minute plans for small business owners. Pick one that matches the work your group wants to do. All case records are fictional. Anyone can use the examples without a login. Using ChatGPT separately requires feature access. Building in Sites uses Codex allowance and may take longer than the session.',
  'BEFORE PEOPLE ARRIVE','Open the example. Download or print its lesson. Set up pairs. The owner has the controls and a teammate checks the original. Use a separate conversation for each lesson. Never share employee or customer information. For a paper session, cover the answers until the group has decided.',
  ...courses.map(c=>[
    '––––––––––––––––––––––––––',c.title.toUpperCase(),link+c.slug+'.html',
    '00–04 · Ask how they handle this job and what they wish were easier. Agree on one way to check the result.',
    '04–09 · '+c.try,
    '09–20 · Follow the three prompts in the lesson. '+c.use+' If a feature is unavailable or a build takes longer, use the finished practice demo.',
    '20–26 · '+c.goal+' Swap roles. Try the independent exercise before looking at its key.',
    '26–30 · '+c.deliverable
  ].join('\n\n')),
  'TAKE HOME','Ask the owner to show the task to a teammate unprompted. Time setup plus review on an approved, redacted example. Keep the original method if it is safer, faster or more accurate. No measured business results are claimed.'].join('\n\n')+'\n';
save('host.txt',host);
execFileSync('python3',['pack-workshops.py'],{stdio:'inherit'});
