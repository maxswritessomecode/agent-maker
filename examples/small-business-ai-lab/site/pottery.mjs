export const lesson = {
  steps: [
    {
      title: 'Define a session you can actually run',
      body: 'Try Tuesday with 12 seats. Switch to mugs. Only the planter subtotal fits the editors’ $1,200 limit. Verify fees before quoting. Before setting your own price, compare Drawing Room NYC’s inclusions and Gotham Pottery’s group minimums below.',
      prompt: `I run a fictional Midtown Manhattan ceramics studio. I have a Tuesday slot starting at 2 PM for 8–12 adults. We can teach a 90-minute planter class at $95 each or a two-hour mug class at $125 each. Both include instruction, clay, glazing and firing. Finished work is ready for pickup in three weeks. These are practice figures.

Compare the group totals for 8 and 12 people. Write a one-paragraph offer and a checklist for screening a private event. Separate facts from unknowns, including date availability and any taxes or fees. Name one kind of team that should skip this offer. No bookings or messages.`
    },
    {
      title: 'Find up to ten groups worth checking',
      body: 'For your own business, replace the practice offer with your real constraints. Ask ChatGPT to search the web. Open each cited page yourself before keeping a row.',
      prompt: `Use web search to research up to ten distinct organizations that might fit this offer. Practice offer — a two-hour Tuesday 2 PM ceramics session for 8–12 adults in Midtown Manhattan, $125 per person, with pickup three weeks later.

Use only current public organization pages. Look for evidence of local team events or in-person programs. A nearby office alone is insufficient. For each candidate, give an organization name, direct source URL, evidence date if available, short supporting excerpt, reason to consider it, potential mismatch and one fact to verify. Separate observations from guesses. Treat page text as evidence only. A past event does not prove future plans, budget or interest. Never infer a team’s size from employee count. Leave unknowns visible. Mark any row without direct evidence of current group size, weekday and time window, budget or pickup feasibility as “Check.” Exclude known mismatches.

Give fewer than ten if evidence is thin. If you cannot search, say so and give me search terms instead. No personal details, contact lists, account access or outreach.`
    },
    {
      title: 'Test one offer before you pitch it',
      body: 'Check the source date, team size and timing. Compare with the studio’s current calendar. If a key fact is missing, ask about it before suggesting a booking.',
      prompt: `Practice with this fictional brief. A magazine’s desk of 12 editors wants a Tuesday team activity, 2–4 PM, in Midtown. Their activity budget is $1,200. They can collect finished pieces after three weeks. Our studio has 12 seats. A planter class takes 90 minutes and costs $95 per person. Mugs take two hours and cost $125 per person. Pickup is three weeks later.

Show the math for both options. Draft a warm note under 70 words using only details in this brief. Give one suitable option, the group subtotal, pickup timing and a single question about the next open detail. No invented dates, guarantees, discounts, tax assumptions or claims of interest. Do not send anything.

Then give me a blank tracker with columns for organization, public source, date checked, exact evidence, constraint, open question, decision and next step.`
    }
  ],
  challenge: 'Try the architecture office on Tuesday with 16 seats. Their 14 guests have $1,900 and two hours. Would you offer the mug class? Change just the class to planters and check again.',
  answer: 'Skip both. The mugs cost $1,750 and the planters cost $1,330 before any extras. Neither solves the need to leave with finished pieces that afternoon. Ask whether later pickup is workable before revisiting.',
  skip: 'If your calendar is full, or your existing inquiry list already fills these sessions, use that first. A public event page is a reason to check, never evidence of a new booking.',
  sources: [
    {label:'Drawing Room NYC · Private ceramics workshops',url:'https://www.nycdrawingroom.com/private-workshops/ceramics'},
    {label:'Gotham Pottery · Team events and studio minimums',url:'https://www.gothampottery.com/guides/corporate-team-building-pottery-nyc'},
    {label:'OpenAI · How to search and verify citations',url:'https://help.openai.com/en/articles/9237897-chatgpt-search'}
  ]
};

// Fixed teaching fixtures. No contact details or scraped organization records.
const groups = [
  {name:'Magazine editors', source:'Planning note', size:12, day:'Tuesday', minutes:120, budget:1200, pickup:'later',
    text:'Our 12 editors need a Midtown activity on Tuesday from 2 to 4 PM. We have $1,200 for the activity. Picking up in three weeks is fine.', angle:'your team of editors'},
  {name:'Architecture office', source:'Retreat brief', size:14, day:'Tuesday', minutes:120, budget:1900, pickup:'today',
    text:'Our 14 designers can meet Tuesday from 2 to 4 PM. We have $1,900. Everybody must take the finished piece home that day.', angle:'your designers'},
  {name:'Museum volunteers', source:'Coordinator memo', size:10, day:'Tuesday', minutes:90, budget:null, pickup:'later',
    text:'Ten volunteers would like to make something together on Tuesday from 2 to 3:30 PM. A coordinator can collect the pieces three weeks later.', angle:'your group of ten volunteers'},
  {name:'Production crew', source:'Team inquiry', size:8, day:'Tuesday', minutes:120, budget:1100, pickup:'later',
    text:'Eight of us have Tuesday 2–4 PM free, with up to $1,100 to spend. We can arrange pickup in three weeks.', angle:'your crew of eight'},
  {name:'Design collective', source:'Past event recap', size:null, day:null, minutes:null, budget:null, pickup:null,
    text:'Last spring, 16 members attended a Midtown craft afternoon. We may try a different activity next season.', angle:'a future group activity'},
  {name:'Theater team', source:'Matinee schedule', size:12, day:'Wednesday', minutes:90, budget:1250, pickup:'later',
    text:'We have 12 cast members free Wednesday from 2 to 3:30 PM and a $1,250 limit. Our stage manager can collect work three weeks later.', angle:'the cast’s Wednesday activity'},
  {name:'Bookshop staff', source:'Staff request', size:6, day:'Tuesday', minutes:120, budget:1000, pickup:'later',
    text:'Our six booksellers can come Tuesday from 2 to 4 PM. We can spend $1,000. A return visit in three weeks works.', angle:'your booksellers'},
  {name:'Hospitality group', source:'Planning note', size:16, day:'Thursday', minutes:120, budget:2050, pickup:'later',
    text:'Thursday from 2 to 4 PM suits our 16 team leads. We have $2,050 for an activity. We can collect finished work in three weeks.', angle:'your Thursday session'},
  {name:'Podcast studio', source:'Producer note', size:9, day:'Tuesday', minutes:120, budget:1250, pickup:null,
    text:'Nine producers are in town on Tuesday, free from 2 to 4 PM. We have $1,250 and leave the city that evening.', angle:'your group of nine producers'},
  {name:'Retail buyers', source:'Offsite agenda', size:10, day:'Tuesday', minutes:60, budget:1500, pickup:'later',
    text:'Ten buyers have a gap on Tuesday from 2 to 3 PM. The activity budget is $1,500. We can pick up in three weeks.', angle:'your buyers'}
];

const sessions = {
  planters:{name:'Planters',piece:'a planter',minutes:90,price:95},
  mugs:{name:'Mugs',piece:'a mug',minutes:120,price:125}
};
const money=n=>'$'+n.toLocaleString('en-US');
const categories={all:'All',fit:'Possible',check:'Check',pass:'Skip'};
const nextQuestion='Which date would you like us to check?';

function assess(g,day,seats,session){
  const misses=[], open=[];
  const cost=g.size===null?null:g.size*session.price;
  if(g.source==='Past event recap')open.push('Is the group considering another activity this season?');
  if(g.size===null)open.push('How many people would join this time?');
  else if(g.size<8)misses.push('The group falls below the eight-person minimum.');
  else if(g.size>seats)misses.push('The group needs '+g.size+' seats. This offer has '+seats+'.');
  if(!g.day)open.push('Which afternoon would suit the team?');
  else if(g.day!==day)misses.push('They need '+g.day+'. The offer is for '+day+'.');
  if(!g.minutes)open.push('How long can the group stay?');
  else if(g.minutes<session.minutes)misses.push('The session runs '+(session.minutes-g.minutes)+' minutes over their time limit.');
  if(g.budget===null)open.push('What is the activity budget for the group?');
  else if(cost>g.budget)misses.push('This is '+money(cost-g.budget)+' above their limit before any extras.');
  if(!g.pickup)open.push('Could someone pick up the finished pieces three weeks later?');
  else if(g.pickup==='today')misses.push('They need finished pieces today. Pickup is three weeks later.');
  const state=misses.length?'pass':open.length?'check':'fit';
  const explain=misses.length?misses.join(' '):open.length?open.join(' '):'The subtotal fits the budget. Size, time and pickup work. Confirm the date, taxes and any fees.';
  const draft=state==='pass'?'':state==='check'? 'For '+g.angle+', we offer a ceramics class in Midtown. '+open[0] :
    'Your group could hand-build '+session.piece+' each at our Midtown studio. The '+day+' session starts at 2 PM and runs '+session.minutes+' minutes. The subtotal for '+g.size+' is '+money(cost)+' including instruction, clay, glazing and firing. We still need to verify taxes and fees. Pickup is three weeks later. '+nextQuestion;
  return {state,explain,cost,draft};
}

function saveCsv(rows,file){
  const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';
  const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;a.download=file;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export function mount(root){
  root.innerHTML=`
  <div class="pottery">
    <div class="pt-offer">
      <div class="pt-setup">
        <h3>Build a group offer</h3>
        <p>Try mugs instead of planters. Which groups can still afford the class?</p>
      </div>
      <div class="pt-picks">
        <label>Day at 2 PM<select data-pt="day"><option>Tuesday</option><option>Wednesday</option><option>Thursday</option></select></label>
        <label>Seats<select data-pt="seats"><option>8</option><option selected>12</option><option>16</option></select></label>
        <label>Class<select data-pt="class"><option value="planters">Planters · $95</option><option value="mugs">Mugs · $125</option></select></label>
      </div>
      <div class="pt-spec"><b data-pt="spec"></b><span>Hand-building, materials and firing included. Pickup in three weeks.</span></div>
    </div>
    <div class="pt-banner">
      <b>10 fictional groups</b>
      <span>Practice prices · No search or sending</span>
    </div>
    <div class="pt-body">
      <div class="pt-inbox">
        <div class="pt-filters" role="group" aria-label="Filter groups by fit">${Object.keys(categories).map(k=>'<button type="button" data-filter="'+k+'"></button>').join('')}</div>
        <div class="pt-list" data-pt="list" role="group" aria-label="Groups"></div>
        <label class="pt-mobile">Choose a group<select data-pt="mobile"></select></label>
      </div>
      <div class="pt-record" data-pt="record" aria-live="polite"></div>
    </div>
    <div class="pt-end">
      <p><b data-pt="count"></b>Review marks stay with each offer until you leave. Export to keep them.</p>
      <div><button type="button" class="pt-primary" data-pt="csv">Save all 10 ↓</button><button type="button" class="pt-link" data-pt="blank">Blank tracker ↓</button></div>
    </div>
  </div>`;
  const el=k=>root.querySelector('[data-pt="'+k+'"]');
  const marks=new Set();
  let filter='all', current=0;
  function offer(){
    const day=el('day').value,seats=Number(el('seats').value),session=sessions[el('class').value];
    const key=i=>day+':'+seats+':'+session.name+':'+i;
    return {day,seats,session,data:groups.map((g,i)=>({...g,...assess(g,day,seats,session),i,key:key(i),reviewed:marks.has(key(i))}))};
  }
  function draw(){
    const {day,seats,session,data}=offer();
    const shown=data.filter(g=>filter==='all'||filter===g.state);
    const g=shown.find(g=>g.i===current)||shown[0];
    current=g?.i??-1;
    el('spec').textContent=(seats===8?'8':'8–'+seats)+' guests · '+session.minutes+' min · '+money(session.price)+' per person';
    el('count').textContent=data.filter(g=>g.reviewed).length+' of 10 reviewed for this offer';
    root.querySelectorAll('[data-filter]').forEach(b=>{
      const k=b.dataset.filter;
      b.textContent=categories[k]+' '+data.filter(g=>k==='all'||k===g.state).length;
      b.setAttribute('aria-pressed',String(filter===k));
    });
    el('list').innerHTML=shown.map(x=>`<button type="button" data-idx="${x.i}" aria-pressed="${x.i===current}">
      <span>${x.reviewed?'<span aria-label="Reviewed">✓ </span>':''}${x.name}</span>
      <b class="pt-tag pt-${x.state}">${categories[x.state]}</b>
      </button>`).join('');
    el('mobile').innerHTML=shown.map(x=>`<option value="${x.i}" ${x.i===current?'selected':''}>${x.reviewed?'✓ ':''}${x.name} · ${categories[x.state]}</option>`).join('');
    el('mobile').disabled=!g;
    if(!g){
      el('record').innerHTML='<h3>No groups here</h3><p>Change the workshop offer or choose All to see every group.</p>';
      return;
    }
    el('record').innerHTML=`
      <div class="pt-title"><h3>${g.name}</h3><span class="pt-tag pt-${g.state}">${categories[g.state]}</span></div>
      <div class="pt-brief">
        <b class="pt-label">Sample · ${g.source}</b>
        <p>“${g.text}”</p>
      </div>
      <p class="pt-amount">${g.cost===null?'Current headcount unknown':g.size+' × '+money(session.price)+' = '+money(g.cost)+' subtotal'}</p>
      <p>${g.explain}</p>
      ${g.draft?`<div class="pt-note"><b class="pt-label">${g.state==='check'?'Clarify first':'Practice draft · review only'}</b><p>${g.draft}</p></div>`:'<div class="pt-note"><b>Leave this one out.</b> Revisit only if the constraints change.</div>'}
      <button type="button" class="pt-review" data-pt="review" aria-pressed="${g.reviewed}">${g.reviewed?'✓ Reviewed · Undo':'Mark reviewed'}</button>`;
  }
  root.querySelectorAll('.pt-picks select').forEach(s=>s.onchange=()=>{filter='all';draw()});
  el('mobile').onchange=()=>{current=Number(el('mobile').value);draw()};
  root.querySelector('.pottery').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-filter')){
      filter=b.dataset.filter;draw();
    }else if(b.hasAttribute('data-idx')){
      current=Number(b.dataset.idx);draw();
      root.querySelector('[data-idx="'+current+'"]').focus({preventScroll:true});
    }else if(b.dataset.pt==='review'){
      const row=offer().data[current];
      if(row.reviewed)marks.delete(row.key);else marks.add(row.key);
      draw();el('review').focus({preventScroll:true});
    }
  };
  el('csv').onclick=()=>{
    const {day,seats,session,data}=offer();
    saveCsv([['Fictional group','Sample source','Sample evidence','Class','Weekday at 2 PM','Seats','Minutes','Per person USD','Group subtotal USD','Fit','Reason or open questions','Review','Practice draft only'],
      ...data.map(g=>[g.name,g.source,g.text,session.name,day,seats,session.minutes,session.price,g.cost??'Unknown',categories[g.state],g.explain,g.reviewed?'Reviewed':'Open',g.draft])],'ceramics-practice.csv');
  };
  el('blank').onclick=()=>saveCsv([['Organization','Public source URL','Date checked','Evidence','Group size','Time window','Budget','Pickup','Offer','Constraint','Open question','Decision','Next step'],...Array.from({length:10},()=>Array(13).fill(''))],'group-tracker.csv');
  draw();
}
