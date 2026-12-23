const counterRule = 'Close the pickup counter at 6 PM unless an evening class is running. In that case, ask the shift lead when to close.';
const regla = 'Cierra el mostrador de recogida a las 6 de la tarde, salvo que haya una clase en curso a esa hora. En ese caso, pregunta a la persona a cargo del turno cuándo cerrar.';
const languages = {
  en: {
    bar: 'Practice café', note: 'Owner’s note', play: 'Listen', stop: 'Stop', voice: 'Device voice · Sample script',
    unavailable: 'No local voice available. Read the note below.', download: 'Download both guides',
    transcript: [
      'When you open, read the handoff book and put the blue pickup sign by the window.',
      'For pickups, ask for the order number and match it to the bag label. If the numbers differ, hold the bag and get the shift lead.',
      counterRule,
      'When the counter closes, take down the sign and log unresolved orders in the book. If I missed a rule, ask the shift lead before promising anything.'
    ],
    tabs: ['Handbook','Ask','Practice'], tabLabel: 'Training activity',
    escalation: 'If the note doesn’t cover a request, ask the shift lead before promising anything.',
    guide: 'Your first shift', start: 'Opening', end: 'Closing', done: 'checked', reset: 'Reset',
    jobs: ['Read the handoff book.', 'Place the blue sign by the window.', 'Take down the sign.', 'Log unresolved orders in the book.'],
    service: 'Pickup rule', guideNote: 'Review this draft with the owner and a bilingual teammate before using it at work.',
    coach: 'Ask the trainer', tip: 'Choose a question. Each sample reply points back to the owner’s note.', reference: 'Note',
    questions: [
      ['Where does the sign go?', 'By the window when you open. Take it down at closing.', '1, 4'],
      ['Two numbers don’t match. Now what?', 'Keep the bag here and get the shift lead. Do not release the order.', '2'],
      ['What if a class is still going at six?', 'Ask the shift lead when to close the pickup counter. The note gives no replacement time.', '3'],
      ['Do we take orders out to the curb?', 'That detail is missing. Ask the shift lead before offering curbside service.', '4']
    ],
    act: 'Say your reply out loud. Then choose your next move.', round: 'Round', score: 'Score',
    scenes: [
      ['Customer', '“I’m here for order 26.” The bag says 62.', ['Hand over bag 62.', 'Hold the bag and get the shift lead.', 'Change the label to 26.'], 1, 'The numbers must match. Hold the bag and ask for help.', '2'],
      ['Coworker', '“It’s 6 PM and the evening class is still going. Shall we close pickup?”', ['Close at six as usual.', 'Stay open until seven.', 'Ask the shift lead when to close.'], 2, 'An evening class changes the rule. Only the shift lead can give you a closing time.', '3'],
      ['Customer', '“Can you bring my order out to my car?”', ['I’ll check with the shift lead first.', 'Yes, we do that every day.', 'No, we never do that.'], 0, 'The note says nothing about curbside service. Verify before saying yes or no.', '4']
    ],
    right: 'Correct.', wrong: 'Try this next time.', next: 'Next round', restart: 'Practice again',
    complete: 'Final score', debrief: 'Now explain the exception to a teammate without the guide. Have them check it against the note.'
  },
  es: {
    bar: 'Café de práctica', note: 'Nota de la dueña', play: 'Escuchar', stop: 'Detener', voice: 'Voz del dispositivo · Ejemplo',
    unavailable: 'No hay una voz local disponible. Lee la nota.', download: 'Descargar ambas guías',
    transcript: [
      'Al abrir, lee el cuaderno de turnos y pon el letrero azul de recogida junto a la ventana.',
      'Al entregar un pedido, pide el número y compáralo con la etiqueta de la bolsa. Si no coinciden, no entregues la bolsa y llama a la persona a cargo del turno.',
      regla,
      'Cuando cierres el mostrador, quita el letrero y anota los pedidos pendientes en el cuaderno. Si falta una regla, consulta a la persona a cargo del turno antes de prometer nada.'
    ],
    tabs: ['Guía','Consultas','Práctica'], tabLabel: 'Actividad de formación',
    escalation: 'Si la nota no cubre una petición, consulta a la persona a cargo del turno antes de prometer nada.',
    guide: 'Tu primer turno', start: 'Apertura', end: 'Cierre', done: 'tareas listas', reset: 'Reiniciar',
    jobs: ['Lee el cuaderno de turnos.', 'Pon el letrero azul junto a la ventana.', 'Quita el letrero.', 'Anota los pedidos pendientes en el cuaderno.'],
    service: 'Recogida', guideNote: 'Revisa este borrador con la dueña y alguien bilingüe del equipo antes de usarlo en el trabajo.',
    coach: 'Pregunta al equipo', tip: 'Elige una pregunta. Cada respuesta de ejemplo indica dónde comprobarla en la nota de la dueña.', reference: 'Nota',
    questions: [
      ['¿Dónde pongo el letrero?', 'Junto a la ventana al abrir. Quítalo al cerrar.', '1, 4'],
      ['Los números no coinciden. ¿Qué hago?', 'No entregues la bolsa. Avisa a la persona a cargo del turno.', '2'],
      ['¿Y si a las seis sigue la clase?', 'Pregunta a la persona a cargo del turno cuándo cerrar el mostrador. La nota no da otra hora.', '3'],
      ['¿Llevamos los pedidos hasta el auto?', 'La nota no lo aclara. Pregunta a la persona a cargo del turno antes de ofrecer ese servicio.', '4']
    ],
    act: 'Responde en voz alta. Luego elige qué hacer.', round: 'Ronda', score: 'Puntos',
    scenes: [
      ['Cliente', '«Vengo por el pedido 26». La bolsa dice 62.', ['Entrega la bolsa 62.', 'No entregues la bolsa y llama a la persona a cargo del turno.', 'Cambia la etiqueta a 26.'], 1, 'Los números deben coincidir. Guarda la bolsa y pide ayuda.', '2'],
      ['Compañero', '«Son las seis de la tarde y la clase sigue. ¿Cerramos el mostrador?»', ['Cierra a las seis como siempre.', 'Espera hasta las siete.', 'Pregunta a la persona a cargo del turno cuándo cerrar.'], 2, 'Hay una excepción cuando hay clase. Solo la persona a cargo del turno puede confirmar la hora de cierre.', '3'],
      ['Cliente', '«¿Me traes el pedido al auto?»', ['Primero voy a consultar a la persona a cargo del turno.', 'Sí, lo hacemos todos los días.', 'No, nunca lo hacemos.'], 0, 'La nota no menciona este servicio. Confirma antes de decir que sí o que no.', '4']
    ],
    right: 'Correcto.', wrong: 'Para la próxima.', next: 'Siguiente ronda', restart: 'Volver a practicar',
    complete: 'Resultado final', debrief: 'Ahora explica la excepción sin mirar la guía. Pide a alguien del equipo que la compruebe con la nota.'
  }
};

const sample = languages.en.transcript.map((line,i)=>(i+1)+'. '+line).join('\n');

export const lesson = {
  steps: [
    {
      title:'Turn a voice note into rules',
      body:'Start with this sample note. When you try your own, say the routine out loud or type it. Check that ChatGPT heard each time and exception correctly.',
      prompt:'Act as my café trainer. Use only this owner note. List each action, when it applies and any exceptions. Cite the note number for every rule. Identify one missing policy and ask a question instead of guessing. Stop for owner review.\n\n'+sample
    },
    {
      title:'Make a two-language shift guide',
      body:'Correct the rules first. Then ask a bilingual teammate to read the Spanish closing rule back to you in English. Does it match note 3?',
      prompt:'Use the owner note above and corrections I explicitly approved. Create a short shift guide in English and Spanish. Include opening and closing checkboxes, a pickup rule and when to refer a question to the shift lead. Pair each English instruction with its Spanish equivalent. Include exceptions in both languages and tie each instruction to a note number. Leave unsupported policies as questions. Mark this a draft.'
    },
    {
      title:'Practice a shift together',
      body:'Take turns playing the new hire. Type your answers or use Voice to speak. Check each correction against the owner’s note. Have a trainer watch the next run.',
      prompt:'Use the owner note as the answer key. Play a customer or coworker. Ask me to choose English or Spanish. Give three short scenarios, one at a time. Test a number mismatch, a closing exception and a request outside the guide. Wait for my answer before giving feedback. Award one point for each correct action, explain corrections with a note number and finish with my score out of three. Never invent a policy. This is rehearsal only.'
    }
  ],
  challenge:'The owner moves the regular pickup cutoff to 5 PM. Keep the class exception. Update both guides, then ask a trainee what to do at 5 PM when an evening class is running.',
  answer:'Both versions should say 5 PM, including “las 5 de la tarde” in Spanish. The trainee should ask the shift lead when to close. Any automatic extension or fixed replacement time would be a guess.',
  skip:'Use the existing handbook if it is current and easy to practice from. For questions the owner has not settled, ask first. Have a trainer observe real work even after a perfect practice score.',
  sources:[
    {label:'NYC restaurant training playbook',url:'https://nyc-business.nyc.gov/nycbusiness/business-services/recruitment-and-training/restaurant-onboarding-and-training-playbook/restaurant-onboarding-and-training-playbook--training'},
    {label:'OpenAI · Voice dictation',url:'https://help.openai.com/en/articles/12168547-voice-dictation-faq'},
    {label:'OpenAI · ChatGPT Voice',url:'https://help.openai.com/en/articles/20001274-chatgpt-voice'}
  ]
};

function handbook(t) {
  const tick=i=>'[ ] '+t.jobs[i];
  return [t.guide.toUpperCase(), t.guideNote, '', t.start, tick(0),tick(1),'',t.service,t.transcript[1],'',t.end,t.transcript[2],tick(2),tick(3),'',t.transcript[3],'',t.note,...t.transcript.map((s,i)=>(i+1)+'. '+s)].join('\n');
}

function downloadGuide() {
  const content='AI WITH MARTIN · WINDOW SEAT CAFÉ\nFictional practice · Ejemplo ficticio\n\n'+handbook(languages.en)+'\n\n––––––––––––––––––––––\n\n'+handbook(languages.es)+'\n';
  const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.download='cafe-guide-en-es.txt';
  link.href=url;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

export function mount(root){
  const box=document.createElement('div');
  box.className='coffee';
  root.replaceChildren(box);
  let lang='en', tab=0, ask=0, round=0, selected=-1, score=0;
  const checked=new Set();
  const el=s=>box.querySelector(s);
  const btn=(action,body,props='')=>'<button type="button" data-action="'+action+'" '+props+'>'+body+'</button>';
  const synth=window.speechSynthesis;
  let speaking=null;
  function stop(){
    if(!speaking)return;
    speaking=null;
    synth.cancel();
    el('[data-action="listen"]').textContent='▶  '+languages[lang].play;
  }
  function listen(){
    const t=languages[lang];
    if(speaking){stop();return}
    const fallback=()=>{stop();el('.cf-voice').textContent=t.unavailable};
    const voice=synth?.getVoices().find(v=>v.localService && v.lang.toLowerCase().startsWith(lang));
    if(!voice || !window.SpeechSynthesisUtterance || synth.speaking){fallback();return}
    const utterance=new SpeechSynthesisUtterance(t.transcript.join(' '));
    utterance.voice=voice;
    utterance.lang=voice.lang;
    speaking=utterance;
    el('[data-action="listen"]').textContent='■  '+t.stop;
    el('.cf-voice').textContent=t.voice;
    utterance.onend=()=>{
      if(speaking!==utterance)return;
      speaking=null;
      el('[data-action="listen"]').textContent='▶  '+t.play;
    };
    utterance.onerror=()=>{if(speaking===utterance)fallback()};
    try{synth.speak(utterance)}catch{fallback()}
  }
  function guide(t){
    const job=i=>'<label><input type="checkbox" data-task="'+i+'" '+(checked.has(i)?'checked':'')+'><span>'+t.jobs[i]+'</span></label>';
    return '<div class="cf-title"><h3>'+t.guide+'</h3>'+btn('reset',t.reset)+'</div>'+
      '<div class="cf-progress"><progress aria-label="'+t.done+'" value="'+checked.size+'" max="4"></progress><span role="status">'+checked.size+'/4 '+t.done+'</span></div>'+
      '<h4>'+t.start+'</h4>'+job(0)+job(1)+'<h4>'+t.service+'</h4><p>'+t.transcript[1]+'</p>'+
      '<h4>'+t.end+'</h4><p class="cf-rule">'+t.transcript[2]+'</p>'+job(2)+job(3)+'<p>'+t.escalation+'</p>'+
      '<p class="cf-small">'+t.guideNote+'</p>';
  }
  function trainer(t){
    const item=t.questions[ask];
    return '<h3>'+t.coach+'</h3><p>'+t.tip+'</p><div class="cf-options">'+
      t.questions.map(([q],i)=>btn('q'+i,q,'aria-pressed="'+(i===ask)+'"')).join('')+
      '</div><div class="cf-feedback" role="status"><b>'+t.reference+' '+item[2]+'</b><p>'+item[1]+'</p></div>';
  }
  function practice(t){
    const [who,scenario,options,correct,reason,ref]=t.scenes[round], picked=selected>=0, last=round===2;
    const feedback=picked?'<div class="cf-feedback" role="status"><b>'+(selected===correct?t.right:t.wrong)+' · '+t.reference+' '+ref+'</b><p>'+reason+'</p>'+
      (last?'<strong>'+t.complete+' · '+score+'/3</strong><p>'+t.debrief+'</p>':'')+'</div>'+
      btn(last?'restart':'next',last?t.restart:t.next+' →','class="cf-next"'):'';
    return '<div class="cf-title"><h4>'+t.round+' '+(round+1)+'/3</h4><b>'+t.score+' · '+score+'/3</b></div>'+
      '<p>'+t.act+'</p><div class="cf-speech"><b>'+who+'</b><p>'+scenario+'</p></div><div class="cf-options">'+
      options.map((o,i)=>btn('a'+i,(picked && correct===i?'✓ ':selected===i?'× ':'')+o,
        picked?'disabled class="'+(correct===i?'cf-good':selected===i?'cf-bad':'')+'"':'')).join('')+'</div>'+feedback;
  }
  function draw(focus=''){
    const t=languages[lang];
    box.lang=lang;
    const toggle=(a,label,on)=>btn(a,label,'aria-pressed="'+on+'"');
    box.innerHTML='<div class="cf-bar"><b><span aria-hidden="true">✳</span> Window Seat Café</b><div class="cf-switch" role="group" aria-label="Language / Idioma">'+
      toggle('en','English',lang==='en')+toggle('es','Español',lang==='es')+'</div></div>'+
      '<div class="cf-grid"><div class="cf-source"><div class="cf-eyebrow">'+t.bar+'</div><h3>'+t.note+'</h3>'+
      '<div class="cf-audio">'+btn('listen','▶  '+t.play)+'<span class="cf-voice" role="status">'+t.voice+'</span></div>'+
      '<ol>'+t.transcript.map(s=>'<li>'+s+'</li>').join('')+'</ol></div>'+
      '<section class="cf-panel"><div class="cf-tabs" role="group" aria-label="'+t.tabLabel+'">'+t.tabs.map((v,i)=>toggle('tab'+i,v,tab===i)).join('')+
      '</div><div class="cf-view">'+[guide,trainer,practice][tab](t)+'</div></section></div>'+
      '<div class="cf-bottom">'+btn('download',t.download+' ↓')+'</div>';
    if(focus)el('[data-action="'+focus+'"]')?.focus({preventScroll:true});
  }
  box.addEventListener('change',e=>{
    if(!e.target.matches('[data-task]'))return;
    const i=Number(e.target.dataset.task);
    if(e.target.checked)checked.add(i);else checked.delete(i);
    el('progress').value=checked.size;
    el('.cf-progress span').textContent=checked.size+'/4 '+languages[lang].done;
  });
  box.addEventListener('click',e=>{
    const a=e.target.closest('button')?.dataset.action;
    if(!a)return;
    if(a==='download'){downloadGuide();return}
    if(a==='listen'){listen();return}
    stop();
    let focus=a;
    if(a==='en'||a==='es')lang=a;
    else if(a.startsWith('tab'))tab=Number(a.at(-1));
    else if(a==='reset')checked.clear();
    else if(a.startsWith('q'))ask=Number(a.at(-1));
    else if(a.startsWith('a')&&selected===-1){
      selected=Number(a.at(-1));
      if(selected===languages[lang].scenes[round][3])score++;
      focus=round===2?'restart':'next';
    }else if(a==='next'||a==='restart'){
      if(a==='restart'){round=0;score=0}else round++;
      selected=-1;focus='a0';
    }
    draw(focus);
    if(a.startsWith('q')){
      const reply=el('.cf-feedback');
      if(reply.getBoundingClientRect().bottom>innerHeight)reply.scrollIntoView({block:'nearest'});
    }
    if(focus!==a){
      const region=el(focus==='a0'?'.cf-panel':'.cf-next');
      const bounds=region.getBoundingClientRect();
      if(bounds.top<document.querySelector('header').getBoundingClientRect().bottom||bounds.bottom>innerHeight)region.scrollIntoView({block:focus==='a0'?'start':'nearest'});
    }
  });
  if(synth)synth.getVoices();
  window.addEventListener('pagehide',stop);
  draw();
}
