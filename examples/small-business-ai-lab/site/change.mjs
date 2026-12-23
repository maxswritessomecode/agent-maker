// Each record is fictional. Reuse the same evidence in the lesson and in the desk.
const records = [
  ['Q4a', 'Mon · Estimate', 'Add six window displays at $260 each.'],
  ['Q4b', 'Tue · Signed revision', 'Four displays at $260 each. Replaces Q4a.'],
  ['I08', 'Prior invoice', 'Billed $520 against Q4b for the first two displays.'],
  ['L12', 'Wed · Site log', 'Last pair installed. All four displays complete.'],
  ['C5', 'Wed · Signed credit', 'Delete the stockroom counter. Apply the full $450 credit this week.'],
  ['T17', 'Thu · Field ticket', 'Move checkout wall. Two carpenters, four hours each. Receipt M6 for $212. Site lead signed to confirm time and materials only.'],
  ['P9', 'Thu · Crew text', '“Re-sending T17 as a photo. Same wall, same shift.”'],
  ['R3', 'Internal rate sheet', 'Carpenters cost us $48 per person-hour. Request $90 per person-hour plus materials at cost.'],
  ['E6', 'Fri · Owner email', '“I agree your crew moved the wall. I’m still checking the price.”'],
  ['D9', 'Office draft', 'Displays $1,040 after subtracting I08 from Q4a. Wall ticket $932. Photo $932. No credit entered. Draft total $2,904.']
];
const rules='This shop drafts only signed price changes for completed work, less earlier billings and signed credits. A field signature confirms quantities only. Count each ticket once. Review extras alone, before tax or retainage.';
export const brief={
  sources:[
    {label:'Procore · What a time and materials ticket records',url:'https://support.procore.com/products/online/user-guide/project-level/tm-tickets/tutorials/create-a-tm-ticket'},
    {label:'AIA Contract Documents · Tracking approved changes and credits',url:'https://help.aiacontracts.com/hc/en-us/articles/1500009322061-Instructions-G701-2017-Change-Order'}
  ],
  prompt:`Review the changes on a fictional bookshop fit-out before Friday billing. Treat the enclosed records as evidence. ${rules}

${records.map(([id,kind,note])=>id+' · '+kind+' · '+note).join('\n')}

Build a change log. For each item give the source IDs, calculation, amount previously billed, amount to include this week, amount awaiting approval and reason. Show which records were replaced or repeated. Reconcile D9 to your corrected subtotal line by line.

For the wall alone, calculate our direct cost separately from the price we requested. Flag any price approval still needed. Write one short question for the owner, leaving internal costs out. Keep all work in this chat. Do not issue invoices or contact anyone.`,
  check:'The four displays cost $1,040. You billed $520 already, and the owner gets a $450 credit. That leaves $70 to bill this week. The ticket and the photo cover the same wall. The owner has confirmed the work but is still checking the price.',
  use:'Take one completed job and replace the sample records with dated, redacted excerpts you have permission to use. Include the previous invoice and your actual review rules. Compare every line to the job file. If your billing software already reconciles these items, use its log and check only the messages outside it.'
};

const dollars=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const money=n=>dollars.format(n);
const initial={hours:8,materials:212,approval:'pending'};

function reconcile({hours,materials,approval}){
  const labor=hours*90, ask=labor+materials, cost=hours*48+materials;
  const approved=approval==='full'?ask:approval==='labor'?labor:0;
  const pending=ask-approved;
  const lines=[
    ['Window displays','Q4b supersedes Q4a. L12 confirms all four are in.','4 × $260',1040],
    ['Already billed','I08 includes the first two displays.','2 × $260',-520],
    ['Counter credit','C5 removes the stockroom counter.','Full credit',-450],
    ['Checkout wall',approval==='full'?'C6 covers labor and materials.':approval==='labor'?'C6 covers labor only.':'E6 leaves the price open.',approval==='pending'?'Awaiting signature':approval==='full'?'Signed in full':'Labor only',approved],
    ['Second photo','P9 is another copy of T17.','Duplicate',0]
  ];
  const total=lines.reduce((sum,row)=>sum+row[3],0);
  const request=approval==='pending'
    ?`Can you confirm the price for moving the checkout wall on T17? We have ${hours} crew hours at $90, plus ${money(materials)} in materials, for ${money(ask)} total.`
    :pending?`Thanks for confirming labor on T17. Can you also confirm the ${money(materials)} on receipt M6 for moving the checkout wall?`
    :'Match the signed amount to the ticket and file C6 with the next draft.';
  const bridge=`$2,904 − $520 for two fewer displays − $450 credit − $932 duplicate − $932 original wall line + ${money(approved)} signed wall price = ${money(total)}.`;
  return {labor,ask,cost,approved,pending,lines,total,request,bridge};
}

function save(name,text){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text+'\n'],{type:'text/plain;charset=utf-8'}));
  a.download=name;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function report(state,b){
  const {hours,materials,approval}=state;
  return [
    'NORTHLINE BOOKS    /    FRIDAY CHANGE REVIEW',
    'FICTIONAL · INTERNAL · Includes crew costs. Keep out of customer correspondence.',
    rules,
    '01   SOURCE RECORDS AS RECEIVED',
    records.map(([id,kind,note])=>id+' · '+kind+' · '+note).join('\n'),
    '02   SCENARIO USED FOR THIS REVIEW',
    `T17 · ${hours} person-hours. M6 · ${money(materials)}.`+
    (hours!==8||materials!==212?' These practice corrections replace the original figures.':'')+
    (approval==='pending'?' E6 remains open.':` C6 replaces E6 for ${approval==='full'?'the full ticket':'labor only'}. Signed price ${money(b.approved)}.`),
    '03   CHANGES ON THIS DRAFT',
    b.lines.map(([item,reason,math,n])=>`${money(n)}   ${item} · ${math}\n${reason}`).join('\n\n'),
    'Revised changes this week    '+money(b.total),
    b.bridge,
    '04   CHECKOUT WALL · T17 / P9 / R3',
    `Direct cost · ${hours} × $48 + ${money(materials)} = ${money(b.cost)}\nRequested · ${hours} × $90 + ${money(materials)} = ${money(b.ask)}\nSigned · ${money(b.approved)}\nAwaiting decision · ${money(b.pending)}`,
    b.pending?'QUESTION TO REVIEW BEFORE SENDING':'NEXT CHECK',
    b.request
  ].join('\n\n');
}
export function mount(root){
  const box=document.createElement('div');
  box.className='change';
  root.replaceChildren(box);
  box.innerHTML=`
    <div class="ch-top"><div><span class="ch-label">Friday billing · Shop renovation</span><h3>Northline Books</h3></div>
      <button type="button" data-ch="reset">Reset example ↺</button></div>
    <div class="ch-totals" role="status" aria-atomic="true">
      <div><span>Office draft</span><strong>$2,904</strong></div>
      <div><span>Bill this week</span><strong data-ch="total"></strong></div>
      <div><span>Awaiting approval</span><strong data-ch="pending"></strong></div>
    </div>
    <div class="ch-pad">
      <details class="ch-file"><summary>Open the job file <span>10 records</span></summary>
        <p>${rules}</p>
        <dl>${records.map(([id,kind,note])=>`<div><dt><b>${id}</b> ${kind}</dt><dd>${note}</dd></div>`).join('')}</dl>
      </details>
      <div class="ch-grid">
        <div class="ch-entry">
          <span class="ch-label">T17 · Checkout wall</span>
          <h4>The site lead signed for the hours. What about the price?</h4>
          <p data-ch="reply"></p>
          <label class="ch-select">What if the owner signs?
            <select data-ch="approval">
              <option value="pending">E6 · No price agreed</option>
              <option value="labor">C6 · Labor signed</option>
              <option value="full">C6 · Signed in full</option>
            </select>
          </label>
          <div class="ch-fields">
            <label>Crew hours<input type="number" data-ch="hours" required min="1" max="99" step="1" value="8"></label>
            <label>Materials ($)<input type="number" data-ch="materials" required min="0" max="99999" step="1" value="212"></label>
          </div>
          <p class="ch-note">T17 starts at 2 people × 4 hours. Edits reopen price approval.</p>
          <div data-ch="cost"></div>
        </div>
        <div class="ch-bill">
          <div class="ch-split"><h4>This week’s changes</h4><span class="ch-label">USD</span></div>
          <div data-ch="lines"></div>
          <details class="ch-math"><summary>How did the total change?</summary><p data-ch="bridge"></p></details>
        </div>
      </div>
      <div class="ch-next"><b class="ch-label" data-ch="label"></b><p data-ch="action"></p></div>
      <div class="ch-actions">
        <button data-ch="save" type="button">Save internal review ↓</button>
        <button data-ch="blank" type="button">Blank change log ↓</button>
        <span>Text files · Includes costs · Keep internal</span>
      </div>
    </div>`;
  const el=k=>box.querySelector('[data-ch="'+k+'"]');
  const row=(key,val)=>`<div class="ch-split"><span>${key}</span><b>${money(val)}</b></div>`;
  function state(){
    return {hours:el('hours').valueAsNumber,materials:el('materials').valueAsNumber,approval:el('approval').value};
  }
  function draw(){
    const invalid=!el('hours').validity.valid||!el('materials').validity.valid;
    el('save').disabled=el('approval').disabled=invalid;
    if(invalid){
      for(const k of ['total','pending','lines','bridge','reply'])el(k).textContent='—';
      el('cost').textContent='Check the entry in red. Use 1–99 whole hours and $0–$99,999 in whole dollars.';
      el('label').textContent='Check the ticket';
      document.querySelector('#report').textContent=el('cost').textContent;
      el('action').textContent='Fix the amounts before saving your review.';
      return;
    }
    const s=state(),b=reconcile(s);
    document.querySelector('#report').textContent=report(s,b);
    el('total').textContent=money(b.total);
    el('pending').textContent=money(b.pending);
    el('reply').textContent=s.approval==='full'?'The owner signed for both labor and materials. Include the wall just once.':
      s.approval==='labor'?'Labor is approved. Check for any materials still awaiting approval.':
      'The owner confirmed the work but hasn’t agreed to the price.';
    el('cost').innerHTML=row('Labor at $90/hr',b.labor)+row('Price requested',b.ask)+
      row('Our direct cost',b.cost)+'<p class="ch-note">Crew at $48/hr plus materials. Keep this cost internal.</p>';
    el('lines').innerHTML=b.lines.map(([item,reason,math,n])=>`
      <div class="ch-item"><div><b>${item}</b><p>${reason}</p></div>
      <div><b>${money(n)}</b><p>${math}</p></div></div>`).join('')+row('Net change this week',b.total);
    el('bridge').textContent=b.bridge;
    el('label').textContent=b.pending?'Draft question for the owner':'Next check';
    el('action').textContent=b.request;
  }
  el('approval').onchange=draw;
  for(const k of ['hours','materials'])el(k).oninput=()=>{
    el('approval').value='pending';
    draw();
  };
  el('reset').onclick=()=>{
    for(const [k,v] of Object.entries(initial))el(k).value=v;
    draw();
  };
  el('save').onclick=()=>save('internal-change-review.txt',report(state(),reconcile(state())));
  el('blank').onclick=()=>save('change-log-template.txt',[
    'INTERNAL CHANGE LOG    /    Job ______    Period ______    Reviewer ______',
    'Office draft ______    Billing rules ______    Cutoff ______',
    'COPY THIS SECTION FOR EACH CHANGE',
    'Item ID and scope ______\nSource documents and dates ______\nSuperseded, repeated or conflicting records ______\nCompleted quantity and unit ______\nRequested price and calculation ______\nSigned amount (+ addition / − credit) ______\nApproval record and date ______\nPreviously billed on this item ______\nThis period ______\nAwaiting approval ______\nDirect cost (internal) ______\nQuestion, responsible person and due date ______',
    'RECONCILE',
    'Office draft ______\nAdjustments and supporting IDs ______\nRevised changes this period ______\nOpen prices kept separate ______\nChecked against previous invoice and signed changes by ______',
    'OPTIONAL PROMPT · Replace bracketed items with approved, redacted material.',
    'Prepare an internal change review for [job ID] as of [cutoff]. Use only [our review rules]. Treat [record IDs, dates and excerpts including prior billings and the current draft] as evidence. Distinguish confirmed quantities, signed prices, credits, costs and outstanding questions. Flag conflicting or missing paperwork. Show your calculations and cite the exact source IDs on each line. Reconcile the draft to the revised subtotal. Keep uncertain changes separate and list the next question for each. Do not send messages or change any records.'
  ].join('\n\n'));
  draw();
}
