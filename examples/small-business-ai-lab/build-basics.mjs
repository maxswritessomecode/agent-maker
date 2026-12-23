import {writeFileSync,readFileSync} from 'node:fs';
import {topics,help} from './site/basics.mjs';
const site=file=>new URL('site/'+file,import.meta.url);
const home=readFileSync(site('index.html'),'utf8');
const brand=home.match(/<a class="brand".*?<\/a>/)[0].replace('#top','./');
const head=home.slice(0,home.indexOf('  <title>'));
const out=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} <span aria-hidden="true">↗</span></a>`;
const jump=topics.map(({id,label},i)=>`<a href="#${id}" data-topic="${id}"><span>0${i+1}</span>${label}</a>`).join('');
function card(t,i){
  const connected=!!t.apps;
  const next=topics[i+1];
  const steps=t.steps||[
    'Open '+t.apps.map(([name,id])=>out('https://chatgpt.com/plugins/'+id,name)).join(' or ')+'. You can also find it in <strong>Settings → Plugins</strong>.',
    'Choose <strong>Install plugin</strong> if shown, then <strong>Connect</strong> if asked. Sign in with your work account. Read what it can see and do before you agree.',
    'In a new chat, type <strong>@</strong>, select the app and paste the example below.'
  ];
  const examples=[t.prompt,t.other].filter(Boolean).map((prompt,k)=>`<div class="example">
    <div class="micro">${t.other?t.apps[k][0]:'Try this'}</div><p id="text-${i}-${k}">${prompt}</p>
    <button class="textBtn" data-copy="text-${i}-${k}" hidden>Copy example</button><span role="status"></span>
  </div>`).join('');
  return `<article id="${t.id}" aria-labelledby="t-${i}" tabindex="-1">
    <div class="cap"><span class="kicker">0${i+1} / ${t.label}</span><a href="#topics">All topics ↑</a></div>
    <h2 id="t-${i}">${t.title}</h2><p>${t.tip}</p>
    <ol>${steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
    ${examples}
    <p class="verify"><strong>Check it.</strong> ${t.check}</p>
    <div class="end">${out(help[t.id]||help.apps,'OpenAI instructions')}
      <a href="${next?'#'+next.id:'#topics'}">${next?'Next · '+next.label+' →':'Back to topics ↑'}</a>
    </div>
  </article>`;
}
const html=head+`  <title>ChatGPT basics for small businesses · AI with Martin</title>
  <meta name="description" content="Try a first chat, schedule a reminder and connect email, calendars, Stripe, Square, Mailchimp or Canva. Six quick guides and examples you can copy.">
  <link rel="canonical" href="https://ai-with-martin.vercel.app/basics.html">
  <link rel="icon" href="mark.svg">
  <link rel="stylesheet" href="press.css">
  <link rel="stylesheet" href="basics.css">
  <script defer src="tips.js"></script>
  <script defer src="traffic.js"></script>
</head>
<body id="top">
  <a class="skip" href="#topics">Skip to topics</a>
  <header><div class="wrap mast">${brand}
    <nav aria-label="Main"><a href="./#queue">Print queue</a><a href="library.html#learn">Workshops</a><a href="./#martin">About me</a></nav>
    <button id="printGuide" class="outline" hidden>Print tips <span aria-hidden="true">↓</span></button>
  </div></header>
  <main class="wrap manual">
    <section id="topics">
      <div class="kicker"><i></i> The quick guide · Web</div>
      <h1>ChatGPT <em>basics.</em></h1>
      <p>Pick something you’d like to try. Keep this page open and follow along in ${out('https://chatgpt.com/','ChatGPT')}.</p>
      <nav aria-label="Choose a topic">${jump}</nav>
      <a class="helpLink" href="#access">Can’t find a setting? ↓</a>
    </section>
    <div class="pages">${topics.map(card).join('\n')}
      <section id="access"><h3>Can’t find a setting?</h3>
        <p>Try ChatGPT on the web. What you see depends on your plan, region and work settings. If your team manages access, ask the person who set up your account. You can always practice with the made-up order in <a href="#first">First chat</a>.</p>
        <p><strong>Before connecting an app</strong>, check what data it can access. A request like “don’t send” won’t change those permissions. To stop future access, open <strong>Settings → Plugins</strong>, choose the app and use the account menu to disconnect. Earlier chats may still contain the information.</p>
        ${out(help.settings,'How to manage connected accounts')}
      </section>
    </div>
  </main>
  <footer><div class="wrap"><small>Martin Shin · Independent teaching project · Instructions checked December 2026.<br>These buttons copy text or open a guide. You decide what to connect inside ChatGPT.</small><a href="#topics">Back to topics ↑</a></div></footer>
</body>
</html>
`;
writeFileSync(site('basics.html'),html);
