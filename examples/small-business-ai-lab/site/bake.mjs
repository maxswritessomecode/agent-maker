const records = `Wednesday • Standing orders, in individual pieces
Stop | Van | Plain croissants | Chocolate croissants
A Orchard | 06:30 | 36 | 18
B Hudson | 06:30 | 18 | 18
C Pearl | 06:30 | 18 | 12
D Essex | 07:30 | 30 | 18
E Canal | 07:30 | 18 | 18
F Mercer | 07:30 | 24 | 12

Tuesday • Changes for Wednesday
09:12 Hudson, email H17 — We're hosting the board. Can we get 36 plain instead of the 18, same chocolates?
09:47 Hudson, H18 — Correction, I counted the partners twice. Make that 30 plain total. Still 18 chocolate.
10:02 Order desk, ticket B — Confirmed H18 for this Wednesday only.
10:16 Sales inbox — Fwd H17. Did anyone see this? (No new order.)
11:48 Mercer — Add another dozen chocolate starting NEXT week.
12:16 Gallery, event G — Any chance of two dozen plain and a dozen chocolate for the early van tomorrow? Need all three dozen together. Let me know if we have to take the second van. No booking or delivery change confirmed.

Shift sheet
One oven, first load 05:00. Four trays per 20-minute slot including turnaround. Both products use the same cycle. Up to 12 of one kind per tray. Partial trays OK. Same-kind pieces for two vans can share a tray. All dough is ready. Allow 30 minutes after each slot for cooling and packing before dispatch. No other bottlenecks assumed.`;

export const brief = {
  sources:[
    {label:'Mille-Feuille NYC · standing orders and changes',url:'https://www.millefeuille-nyc.com/wholesale'},
    {label:'Eli’s Bread · late orders and order units',url:'https://www.elisbreadnyc.com/how-to-faq'},
    {label:'FlexiBake · production sheets',url:'https://support.flexibake.com/knowledge-base/set-up-the-schedule-production-bakers-sheet'}
  ],
  prompt:`Prepare a one-page production plan for the opener from these fictional records. Make a change log with source IDs. Separate replacements, forwards, future changes and unconfirmed requests. Never add an unconfirmed order to the base plan.

${records}

Give me a packing list by stop and van with both varieties and subtotals. Calculate the latest oven-out times. Round up separately by variety for the first van and for the combined morning. Schedule loads from the first slot, earliest van first. Include minutes for packing. Check the schedule totals against the stop list.

Compare three cases side by side. Leave G off, fit all of G on the first van, or try all of G on the second. Show any missed deadline, the tray deficit and the latest possible first load if we want the early option. Draft one question for G. Mark any unconfirmed alternative as a proposal. Do not contact customers or edit orders.`,
  check:'Choose Leave off for the 252 confirmed pieces. Use H18 once. B gets 30 plain, not 36 or 48. The first van needs 84 plain and 48 chocolate, or 11 trays. The second adds 72 and 48. That makes 252 pieces on 21 trays. Trying Gallery on the first van brings that run to 14 trays against 12 available by 06:00. An earlier 04:40 start would work on paper. On the second van, Gallery brings the morning to exactly 24 trays by 07:00. Confirm the later slot with G and the packer before booking.',
  use:'Use your own order IDs in place of customer names. Remove addresses and private messages. Keep the original export, dated changes and staff confirmations separate. Check the extracted quantities against your order system. This worksheet assumes two compatible products, no proofing delays and two fixed dispatches. If your production software already covers dispatch timing, compare only the exceptions.'
};
const base=[[36,18],[30,18],[18,12],[30,18],[18,18],[24,12]];
const stops=['Orchard','Hudson','Pearl','Essex','Canal','Mercer','Gallery'];
const total=xs=>xs.reduce((n,v)=>n+v,0);
const time=n=>n<0?'Previous day':(n>=1440?'Day +'+Math.floor(n/1440)+' ':'')+String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const label=i=>'ABCDEFG'[i];
const minutes=t=>t.valueAsNumber/60000;
// A tray never mixes varieties. Fill any spare spaces with later orders of the same kind.
export function plan(orders,first=300,racks=4,capacity=12,cycle=20,pack=30,departures=[390,450]){
  const byVan=[0,1].map(w=>[0,1].map(k=>total(orders.filter(o=>o.wave===w).map(o=>o.qty[k]))));
  const combined=byVan[0].map((v,i)=>v+byVan[1][i]);
  const gates=[byVan[0],combined].map((items,i)=>{
    const trays=total(items.map(q=>Math.ceil(q/capacity)));
    const deadline=departures[i]-pack;
    return {items,trays,deadline,slots:Math.max(0,Math.floor((deadline-first)/cycle))*racks,latest:trays?deadline-Math.ceil(trays/racks)*cycle:Infinity};
  });
  const trays=[];
  for(let k=0;k<2;k++){
    for(let start=0;start<combined[k];start+=capacity){
      trays.push({kind:k,pieces:Math.min(capacity,combined[k]-start),early:start<byVan[0][k]});
    }
  }
  trays.sort((a,b)=>Number(b.early)-Number(a.early));
  const loads=[];
  for(let i=0;i<trays.length;i+=racks){
    const batch=trays.slice(i,i+racks);
    const start=first+loads.length*cycle;
    loads.push({start,out:start+cycle,ready:start+cycle+pack,early:batch.some(t=>t.early),
      count:batch.length,items:[0,1].map(k=>total(batch.filter(t=>t.kind===k).map(t=>t.pieces)))});
  }
  return {gates,byVan,combined,loads,latest:Math.min(...gates.map(g=>g.latest)),ok:gates.every(g=>g.trays<=g.slots)};
}

export function galleryScenario(key){
  const wave=key==='later'?1:0,first=key==='earlier'?280:300;
  const orders=base.map((qty,i)=>({wave:i<3?0:1,qty}));
  orders.push({wave,qty:[24,12]});
  return {wave,first,result:plan(orders,first)};
}

export function mount(root){
  const vans=['06:30','07:30'];
  const qty=(v,label,min=0,max=99)=>'<input type="number" aria-label="'+label+'" required min="'+min+'" max="'+max+'" value="'+v+'">';
  const cells=(arr,tag='td')=>'<tr>'+arr.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>';
  const table=(head,body,caption)=>'<table aria-label="'+caption+'"><thead>'+cells(head,'th')+'</thead><tbody>'+body.map(r=>cells(r)).join('')+'</tbody></table>';
  const $=s=>root.querySelector(s);
  root.innerHTML=`<div class="bake">
   <div class="b-notes"><button class="b-blank" type="button">Use a blank sheet</button><details><summary>Read the standing orders and six messages</summary><pre></pre></details></div>
   <div class="b-desk">
    <div class="b-request"><div><strong>12:16 PM · Gallery</strong><p>“Any chance of two dozen plain and a dozen chocolate for the early van tomorrow?”</p></div>
    <div class="b-options" role="group" aria-label="Try Gallery on a van"><button data-wave="0">First van</button><button data-wave="1">Second van</button><button data-wave="2">Leave off</button></div></div>
    <div class="b-summary" aria-live="polite" aria-atomic="true"></div>
    <div class="b-columns">
     <section class="b-sheet"><h3>Pack by stop</h3><p>A–F stay on their routes. Change G above.</p>
       <form><div class="b-grid"><div>Stop</div><div>Plain</div><div>Choc.</div><div>Van</div>
       ${[...base,[24,12]].map(([a,b],i)=>'<div><b>'+label(i)+'</b> <span>'+stops[i]+'</span></div>'+qty(a,label(i)+' plain')+qty(b,label(i)+' chocolate')+'<div class="b-van">'+(i===6?'':vans[i<3?0:1])+'</div>').join('')}</div>
       <details class="b-settings"><summary>Oven and packing assumptions</summary>
        <p>One oven. Both products are ready for the first load. A tray holds one variety, shared across stops. A cycle includes turnaround.</p>
        <label>First load <input type="time" aria-label="First load" value="05:00" required></label>
        <label>First van <input type="time" aria-label="First van" value="06:30" required></label>
        <label>Second van <input type="time" aria-label="Second van" value="07:30" required></label>
        ${[['Trays per load',4,1,12],['Pieces per tray',12,1,48],['Cycle (min)',20,5,60],['Cool and pack (min)',30,1,90]].map(([name,v,min,max])=>'<label>'+name+qty(v,name,min,max)+'</label>').join('')}
       </details></form>
     </section>
     <section class="b-sheet b-plan"><h3>Oven schedule</h3><div class="b-loads"></div></section>
    </div>
    <div class="b-foot"><div><b>Production sheet</b><p>Includes loads, packing slips and open questions.</p></div><button class="b-download">Save plan ↓</button><button class="b-reset">Reset</button></div>
   </div>
  </div>`;
  $('.b-notes pre').textContent=records;
  const key=new URLSearchParams(location.search).get('plan');
  const preset=galleryScenario(key);
  let wave=preset.wave,download='',blank=false;
  if(key==='earlier'){
    $('.b-settings').open=true;
    $('input[type=time]').value=time(preset.first);
  }
  const form=$('form');
  function update(){
    root.querySelectorAll('[data-wave]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.wave)===wave)));
    const inputs=[...root.querySelectorAll('.b-grid input')];
    const clocks=[...root.querySelectorAll('input[type=time]')];
    const [first,...departures]=clocks.map(minutes);
    vans[0]=clocks[1].value;vans[1]=clocks[2].value;
    root.querySelectorAll('.b-van').forEach((v,i)=>v.textContent=vans[i<3?0:i<6?1:wave]||'Hold');
    const summary=$('.b-summary'),schedule=$('.b-loads');
    const invalid=[...form.querySelectorAll('input')].find(el=>!el.validity.valid);
    const print=document.querySelector('#report');
    const badTimes=clocks.some(t=>!t.validity.valid)||first>=departures[0]||departures[0]>=departures[1];
    $('.b-download').disabled=!!invalid||badTimes;
    if(badTimes){
      summary.textContent='Enter the first load and both departures in order on the same day.';
      schedule.textContent=summary.textContent;download='';print.textContent=summary.textContent;return;
    }
    if(invalid){
      summary.textContent='Enter a whole number from '+invalid.min+' to '+invalid.max+' for '+invalid.getAttribute('aria-label')+'.';
      schedule.textContent='Waiting for a valid count.';print.textContent=summary.textContent;download='';return;
    }
    const orders=stops.map((name,i)=>({name:blank?'':name,wave:i===6?wave:(i<3?0:1),qty:inputs.slice(2*i,2*i+2).map(e=>Number(e.value))}));
    const [racks,capacity,cycle,pack]=[...root.querySelectorAll('.b-settings input[type=number]')].map(e=>Number(e.value));
    const calculate=rows=>plan(rows,first,racks,capacity,cycle,pack,departures);
    const r=calculate(orders);
    const G=blank?'Stop G':'Gallery';
    const extra=orders[6].qty;
    const alternative=wave===0&&!r.ok&&total(extra)>0&&calculate([...orders.slice(0,6),{...orders[6],wave:1}]).ok;
    const ask=total(extra)===0?'':wave===2?G+' is outside the plan. Confirm capacity before adding it.':
      (!r.ok&&!alternative?'Hold the request. The current schedule misses a departure. Check available oven time with the opener.':
        'Draft for '+G+' · “Would the '+vans[alternative?1:wave]+' van work for all '+extra[0]+' plain and '+extra[1]+' chocolate? We still need to confirm your order.”');
    const {ok,gates,combined,loads,byVan}=r;
    const miss=gates.findIndex(g=>g.trays>g.slots);
    const latest=Number.isFinite(r.latest)?time(r.latest):'No load needed';
    const diff=ok?0:gates[miss].trays-gates[miss].slots;
    const title=!total(combined)?'No pieces scheduled':ok?'Both deadlines fit':vans[miss]+' van misses by '+diff+' tray'+(diff===1?'':'s');
    const suggestion=!ok?(r.latest<0?'These quantities need more capacity than this shift can provide.':'First load needed by '+latest+'. '+(alternative?'Try the second van.':'Review the start time or the load size.')):wave===2||!total(extra)?G+' is off the packing list.':G+' is a request. Confirm the van before booking.';
    const totals=total(combined)+' pieces · '+gates[1].trays+' trays · '+loads.length+' loads';
    summary.innerHTML='<div class="b-verdict"><div><h3>'+title+'</h3><p>'+suggestion+'</p></div><strong>'+totals+'</strong></div>'+
      '<div class="b-gates">'+gates.map((g,i)=>'<div class="'+(g.trays>g.slots?'b-late':'')+'"><b>'+time(g.deadline)+' oven cutoff · '+(i?'Both vans':'First van')+'</b><span>'+g.trays+' trays needed / '+g.slots+' available</span><progress aria-label="'+vans[i]+' capacity used" max="'+Math.max(g.slots,g.trays,1)+'" value="'+g.trays+'"></progress></div>').join('')+'</div>';
    const rows=loads.map(l=>[time(l.start),l.items[0],l.items[1],l.count,time(l.ready)+(l.ready>departures[l.early?0:1]?' ✕':'')]);
    const head=['Load','Plain','Choc.','Trays','Packed'];
    const small=rows.slice(0,12);
    schedule.innerHTML='<p>'+time(first)+' start · '+racks+' trays × '+capacity+' pieces · '+cycle+' min per load · '+pack+' min to pack</p>'+
      (rows.length?table(head,small,'Loads in oven order'):'')+(rows.length>12?'<p>Showing the first 12 loads. See the download for all loads.</p>':'')+
      '<p>✕ Misses a van. Pack earlier stops first. Partly filled trays can carry the same pastry for later stops.</p>'+
      '<h4>Van checks</h4>'+table(['Van','Plain','Choc.','Pieces'],byVan.map((q,i)=>[vans[i],...q,total(q)]),'Packing totals')+
      '<p>Compare each count with the orders. Changes reset on refresh.</p>'+(ask?'<p class="b-ask">'+ask+'</p>':'');
    const edited=[...form.querySelectorAll('input')].some(e=>e.value!==e.defaultValue);
    download=['MORNING PRODUCTION   /   '+(ok?'REVIEW BEFORE RELEASE':'HOLD — DEADLINE MISSED'),
      blank?'Shop worksheet · Map A–F to order IDs privately.':edited?'Edited worksheet. Verify all figures against the current ledger.':'Wednesday sample. B uses H18 once. H17 was superseded. Mercer changes next week only.',
      'G · '+extra[0]+' plain, '+extra[1]+' chocolate · '+(wave===2||!total(extra)?'Excluded':'Proposed '+vans[wave]+' only. Await approval before adding G to a van.'),title,totals,suggestion,
      'Oven starts '+time(first)+' · '+racks+' trays per load · '+capacity+' pieces per tray · '+cycle+' min cycle · '+pack+' min cool and pack',
      ...gates.map((g,i)=>(i?'Both vans':'First van')+' · oven cutoff '+time(g.deadline)+' · '+g.trays+' trays / '+g.slots+' slots'),
      '', 'OVEN   /   crosses mark a missed deadline',head.join('\t'),...rows.map(row=>row.join('\t')),
      ...byVan.flatMap((q,i)=>['',(ok?'DRAFT':'HOLD')+' · PACK FOR '+vans[i]+'   /   '+total(q)+' pieces',...orders.map((o,j)=>o.wave===i&&total(o.qty)?'[ ] '+label(j)+' '+o.name+(j===6?' (pending)':'')+' · '+o.qty[0]+' plain · '+o.qty[1]+' chocolate':'').filter(Boolean),'Check · '+q[0]+' plain, '+q[1]+' chocolate']),
      '',ask,'', 'Opener __________________     Packer __________________'].join('\n')+'\n';
    print.textContent=download;
  }
  form.oninput=update;
  form.onsubmit=e=>e.preventDefault();
  root.querySelectorAll('[data-wave]').forEach(b=>b.onclick=()=>{wave=Number(b.dataset.wave);update()});
  function mode(empty){
    blank=empty;wave=blank?2:0;form.reset();
    if(blank)for(const el of root.querySelectorAll('.b-grid input'))el.value='0';
    $('.b-notes details').hidden=blank;
    $('.b-blank').textContent=blank?'Restore example':'Use a blank sheet';
    $('.b-request strong').textContent=blank?'Your worksheet · Two departures':'12:16 PM · Gallery';
    $('.b-request p').textContent=blank?'Use codes A–F for six confirmed orders. G is optional. Try its timing below. Set departure times under Oven and packing assumptions.':'“Any chance of two dozen plain and a dozen chocolate for the early van tomorrow?”';
    root.querySelectorAll('.b-grid span').forEach(e=>e.hidden=blank);
    $('.b-settings').open=blank;
    update();
  }
  $('.b-blank').onclick=()=>mode(!blank);
  $('.b-reset').onclick=()=>mode(blank);
  $('.b-download').onclick=()=>{
    if(!download)return;
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([download],{type:'text/plain;charset=utf-8'}));
    a.download='morning-production.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  update();
}
