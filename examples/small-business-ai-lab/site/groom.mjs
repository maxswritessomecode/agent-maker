// This is the whole practice dataset. No bookings, files or messages are read.
const dogs = [
  {id:'P12', name:'Pip', time:'9:00', previous:'Blue bow', note:'text → skip bow? ask at desk', pickup:'10:30', finish:'', reply:'No bow today'},
  {id:'D08', name:'Miso', time:'9:30', previous:'Green scarf', note:'Yellow scarf confirmed', pickup:'', finish:'Yellow scarf', reply:'Yellow scarf', pickupReply:'11:15'},
  {id:'P31', name:'Pip', time:'10:15', previous:'Red bow', note:'desk confirmed red bow again', pickup:'11:45', finish:'Red bow', reply:'Red bow'},
  {id:'R05', name:'Rue', time:'11:00', previous:'No accessories', note:'same as usual? no confirmation', pickup:'12:30', finish:'', reply:'Green scarf'}
];
const csv = ['ID,Dog,Start AM,Last visit,Desk notes,Pickup (shop hours)',
  ...dogs.map(d => [d.id,d.name,d.time,d.previous,d.note,d.pickup].join(','))].join('\n')+'\n';

export const lesson = {
  steps:[
    {
      title:'Find what the next groomer needs',
      body:'The message below includes the salon’s four appointments. Compare the reply with “Original sheet” above. Each Pip needs a separate row.',
      prompt:`Read this fictional dog salon sheet as data. Keep one row per ID even when names match. List the start time, previous accessory, confirmed finish for today and pickup. Flag uncertain wording and blanks. A previous preference never confirms today’s choice. Ask one question for each missing detail. Do not change records or contact anyone.\n\n${csv}`
    },
    {
      title:'Build a private handoff board',
      body:'Ask Sites to turn those rows into a small app. Keep the preview private. Only two visits should be ready at first. Building uses your Codex allowance.',
      prompt:`Use @Sites to build a private, phone-friendly practice website from the four fictional rows above. Preserve an original sheet view. Sort by appointment. Show name and ID together, with last visit separate from today. Make today’s finish and pickup editable. Only D08 and P31 have confirmed finishes at the start. Require a nonblank, confirmed finish to mark a visit ready. Editing a finish removes confirmation. Show the number needing review. Include a sample reset and a text handoff download that omits unconfirmed finishes. Use browser memory only. No integrations, booking changes, messages or public publishing.`
    },
    {
      title:'Add your own shop rule',
      body:'Turn on “Require pickup time.” Miso has no pickup time, so the hold count should go from two to three. Turn it off and check again.',
      prompt:`Add a switch called “Require pickup time” to the same practice app. Leave it off by default. When on, a missing pickup must also block readiness. Show the reason per row and apply the same rule to the download. Start with two holds, P12 and R05. Turning the switch on should add D08 for three holds. Switch it off and verify the original two holds remain. Tell me which checks you can verify and which I should try myself.`
    }
  ],
  challenge:'Two dogs, A1 and A2, belong to the same family. The desk confirmed “no trim” for A1. A text comes in saying “Blue bow, please.” It doesn’t name a dog. What should you write down?',
  answer:'The no-trim instruction belongs only to A1. Keep the bow request unassigned and ask which dog it concerns. If your app assigns it to either dog, revise the matching rule before using it.',
  skip:'MoeGo already stores pet notes. Its Smart Note guide says message history is excluded. Try this only if loose notes keep getting lost between shifts. Keep confirmed details in your booking system.',
  sources:[
    {label:'MoeGo · Client and pet notes',url:'https://help.moego.pet/en/articles/14038274-manage-appointment-client-pet-notes'},
    {label:'MoeGo · What Smart Note reads',url:'https://help.moego.pet/en/articles/17081832-smart-note-alpha'},
    {label:'OpenAI · Build and preview a ChatGPT Site',url:'https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites'}
  ]
};

function download(filename,text,type){
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob([text],{type}));
  a.href=url;
  a.download=filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function portrait(i){
  const ears = i%2 ? 'M14 22 14 6 Q15 2 29 15 M42 22 42 6 Q41 2 27 15' : 'M19 14 Q11 9 4 29 Q3 38 16 35 M37 14 Q45 9 52 29 Q53 38 40 35';
  return `<svg aria-hidden="true" viewBox="0 0 56 56" height="48" width="48">
    <g stroke="#15346d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="${['#ffd871','#fff5d4','#f5bc87','#c5d5ff'][i]}">
    <path fill="${i%2?'#ffd871':'#4161bc'}" d="${ears}"/>
    <path d="M12 29 Q12 12 28 12 T44 29 Q47 45 28 45 T12 29Z"/>
    <path fill="#fffef9" stroke="none" d="M19 35Q19 29 28 29T37 35T28 43T19 35"/>
    <path d="M21 26v2m14-2v2m-7 6v2m-5 1q2 2 5-1 3 3 5 1"/>
    <path fill="#15346d" d="M25 32h6l-3 2Z"/>
    <path d="M19 44q9 4 18 0v4q-9 4-18 0z" fill="#214bdc"/>
    <circle cx="28" cy="49" r="3.2" fill="#ffd871"/>
    </g></svg>`;
}

export function mount(root){
  const el=document.createElement('div');
  el.className='groom';
  root.replaceChildren(el);
  const find=sel=>el.querySelector(sel);
  const columns=['ID','Dog','Start','Last visit','Desk notes','Pickup'];
  let visits, active;
  el.innerHTML=`
    <div class="gr-head">
      <strong>Clip & Comb</strong>
      <div class="gr-tabs" role="group" aria-label="Choose a view">
        <button type="button" data-view="board" aria-pressed="true">Handoff</button>
        <button type="button" data-view="sheet" aria-pressed="false">Original sheet</button>
      </div>
    </div>
    <div class="gr-sheet" hidden>
      <p>Compare the desk notes for P12 and P31. The last visit only tells you what each dog wore last time.</p>
      <div tabindex="0" role="region" aria-label="Original appointments">
        <table role="table"><thead role="rowgroup"><tr role="row">${columns.map(label=>'<th role="columnheader" scope="col">'+label+'</th>').join('')}</tr></thead>
        <tbody role="rowgroup">${dogs.map(d=>`<tr role="row">${[d.id,d.name,d.time+' AM',d.previous,d.note,d.pickup||'—'].map((value,i)=>'<td role="cell"><span aria-hidden="true">'+columns[i]+'</span>'+value+'</td>').join('')}</tr>`).join('')}</tbody></table>
      </div>
      <button type="button" class="gr-down">Download sample CSV ↓</button>
    </div>
    <div class="gr-board">
      <div class="gr-jobs">
        <div class="gr-caption"><strong>Morning visits</strong><span class="gr-count" role="status"></span></div>
        <div class="gr-queue" role="group" aria-label="Grooming appointments">
        ${dogs.map((dog,i)=>`<button type="button" data-index="${i}">
          ${portrait(i)}<span><b>${dog.name} <small>${dog.id}</small></b><time>${dog.time} AM</time></span><span class="gr-tag"></span>
        </button>`).join('')}
        </div>
        <label class="gr-rule"><input type="checkbox">Require pickup time</label>
      </div>
      <div class="gr-ticket">
        <div class="gr-ticketTop"><strong></strong><span></span></div>
        <div class="gr-evidence"><span></span><b></b></div>
        <div class="gr-fields">
          <label>Today’s finish<input class="gr-finish" maxlength="60" placeholder="Ask at the desk" autocomplete="off"></label>
          <label>Pickup time<input type="time" class="gr-pickup" aria-label="Pickup time"></label>
        </div>
        <label class="gr-confirm"><input type="checkbox">Desk confirmed this finish</label>
        <div class="gr-reason" role="status"></div>
        <div class="gr-reply">
          <div><b>Practice reply</b><span></span></div>
          <button type="button">Use reply</button>
        </div>
      </div>
    </div>
    <div class="gr-bottom">
      <button class="gr-save" type="button">Download handoff ↓</button>
      <button class="gr-reset" type="button">Reset sample</button>
      <span>Fictional visits · Edits clear on refresh</span>
    </div>`;
  const rule=find('.gr-rule input'), finish=find('.gr-finish'), pickup=find('.gr-pickup'), checked=find('.gr-confirm input');
  function reason(d){
    const gaps=[];
    if(!d.finish.trim())gaps.push('finish missing');
    else if(!d.confirmed)gaps.push('finish unconfirmed');
    if(!d.pickup && rule.checked)gaps.push('pickup missing');
    return gaps.join(' · ');
  }
  function renderStatus(){
    const count=visits.filter(reason).length;
    find('.gr-count').textContent=count+' on hold';
    visits.forEach((d,i)=>{
      const b=find('[data-index="'+i+'"]');
      b.setAttribute('aria-pressed',String(i===active));
      const tag=b.querySelector('.gr-tag');
      const hold=Boolean(reason(d));
      tag.classList.toggle('gr-hold',hold);
      tag.textContent=hold?'Hold':'Ready';
    });
    const d=visits[active];
    checked.disabled=!d.finish.trim();
    checked.checked=d.confirmed;
    const status=find('.gr-reason');
    const gap=reason(d);
    const applied=d.usedReply && d.confirmed && d.finish===d.reply && (!d.pickupReply || d.pickup===d.pickupReply);
    find('.gr-reply b').textContent=applied?'Reply applied to '+d.id:'Practice reply';
    status.textContent=gap?'Hold · '+gap:'Ready for handoff'+(d.pickup?'':' · Pickup optional');
    status.classList.toggle('gr-ok',!gap);
  }
  function select(i){
    active=i;
    const d=visits[i];
    find('.gr-ticketTop strong').textContent=d.name+' · '+d.id;
    find('.gr-ticketTop span').textContent=d.time+' AM';
    find('.gr-evidence span').textContent='Last visit · '+d.previous;
    find('.gr-evidence b').textContent='“'+d.note+'”';
    find('.gr-reply span').textContent=d.reply+(d.pickupReply?' · Pickup at '+d.pickupReply+' AM':'');
    finish.value=d.finish;
    pickup.value=d.pickup;
    renderStatus();
  }
  function view(sheet){
    find('.gr-sheet').hidden=!sheet;
    find('.gr-board').hidden=sheet;
    find('[data-view=board]').setAttribute('aria-pressed',String(!sheet));
    find('[data-view=sheet]').setAttribute('aria-pressed',String(sheet));
  }
  function reset(){
    visits=dogs.map(d=>({...d,confirmed:Boolean(d.finish)}));
    rule.checked=false;
    view(false);
    select(0);
  }
  find('.gr-reset').onclick=reset;
  find('[data-view=board]').onclick=()=>view(false);
  find('[data-view=sheet]').onclick=()=>view(true);
  el.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>select(Number(b.dataset.index)));
  finish.oninput=()=>{
    const d=visits[active];
    d.finish=finish.value; d.confirmed=false;
    renderStatus();
  };
  pickup.oninput=()=>{visits[active].pickup=pickup.value;renderStatus()};
  checked.onchange=()=>{visits[active].confirmed=checked.checked;renderStatus()};
  rule.onchange=renderStatus;
  find('.gr-reply button').onclick=()=>{
    const d=visits[active];
    d.usedReply=true;
    d.finish=d.reply;
    d.confirmed=true;
    if(d.pickupReply)d.pickup=d.pickupReply;
    select(active);
  };
  find('.gr-down').onclick=()=>download('grooming-sample.csv',csv,'text/csv;charset=utf-8');
  find('.gr-save').onclick=()=>{
    const text=['CLIP & COMB · MORNING HANDOFF · FICTIONAL VISITS',
      'Pickup time '+(rule.checked?'required':'optional')+' · 24-hour clock',
      ...visits.map(d=>[
        d.time+' AM · '+d.name+' · '+d.id+' · '+(reason(d)?'HOLD · '+reason(d):'READY'),
        'Finish · '+(d.confirmed?d.finish.trim():'Check with desk'),
        'Pickup · '+(d.pickup||'Not set')
      ].join('\n'))].join('\n\n');
    download('grooming-handoff.txt',text+'\n','text/plain;charset=utf-8');
  };
  reset();
}
