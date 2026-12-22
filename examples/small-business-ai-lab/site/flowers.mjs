// The supplier terms, recipes and correspondence are fictional.
const notes = [
  ['Mon 9:10 · Signed order 42', '14 low bowls for dinner. Three bud vases on each of six cocktail tables. Blush roses only unless the client signs off on a color change.'],
  ['Tue 3:20 · Signed revision B', 'Four more dinner tables. One bowl each, so 18 bowls in total. Cocktail tables stay as planned.'],
  ['Wed 8:05 · Planner text', 'Could we add six more bud vases at check-in? I still need to run that by the couple.'],
  ['Wed 8:30 · Cooler check', 'Set aside for this job after inspection — 9 blush roses, 5 white lisianthus, no lavender stock, 11 ruscus stems. No peach roses.'],
  ['Wed 8:45 · Grower email', 'Thursday pickup. Blush roses limited to four bunches. Can also offer two bunches of peach at the new price. Let me know by noon today. No holds.']
];
const varieties = [
  // Flower, bowl stems, bud vase stems, usable stems, pack, max bunches, price in dollars
  ['Blush rose',6,1,9,25,4,45],
  ['White lisianthus',3,1,5,10,12,24],
  ['Lavender stock',4,0,0,10,12,14.50],
  ['Ruscus',5,1,11,10,18,9.50],
  ['Peach rose',0,0,0,25,2,49.25]
];

export const brief = {
  sources:[
    {label:'Mayesh · Confirm bunch sizes with the grower',url:'https://help.mayesh.com/how-many-stems-come-in-a-bunch'},
    {label:'Curate · Recipe quantities and purchase units',url:'https://help.curate.co/en/articles/7903210-components'},
    {label:'Curate · Shopping lists, substitutions and CSV export',url:'https://help.curate.co/en/articles/6829869-shopping-list'}
  ],
  prompt:`I run a wedding flower studio. Reconcile the following job file into a draft purchase worksheet for the buyer and a short client question. Nothing may be sent, reserved or ordered. Keep supplier costs out of the client draft.

${notes.map(([when,body])=>when+'\n'+body).join('\n\n')}

Designer's recipe and grower's quote in USD
Flower | stems per bowl | stems per bud vase | stems per bunch | max bunches | price per bunch
${varieties.map(([name,bowl,bud,,pack,cap,price])=>[name,bowl,bud,pack,cap,price.toFixed(2)].join(' | ')).join('\n')}
Peach would replace missing blush stems one for one. It is a proposal only.

Use the last signed quantities. Record which messages you excluded and why. Pool stems per variety across both designs. Add 10% extra for damage, round up to whole stems once per variety and deduct only usable stems assigned to this job. Round up to full bunches and enforce every supplier limit. Separate a gap in the actual designs from a gap in the reserve. Show each line's math, surplus or shortage, and the capped merchandise subtotal before fees and tax.

Price a separate option for the smallest number of peach bunches that covers the remaining blush gap including reserve. Show what still needs approval or confirmation, who should follow up and when. Never assume a proposed substitution is approved or that the grower has reserved it. Flag missing facts rather than filling them in.`,
  check:'Revision B sets 18 bowls. Keep 18 bud vases until the six extras are approved. The designs need 126 blush roses or 139 with reserve. Nine on hand and four bunches of 25 leave 30 missing, including 17 needed for the designs. Buy sheet before any swap — 4 blush, 8 lisianthus, 8 stock and 11 ruscus bunches for $592.50. Two proposed peach bunches add $98.50, bringing the draft to $691.00. Confirm the color and grower availability before noon.',
  use:'Use a project code. Replace all five notes, both recipes, usable inventory, prices, cutoff, pack sizes and limits with approved, redacted records. Verify the worksheet against the wholesaler’s current quote. If Curate already creates your shopping list, use the prompt to find changes in messages that haven’t made it into the signed plan.'
};

const usd = cents => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const ceilDiv = (n,d) => Math.ceil(n/d);
function line(row,base,target){
  const [name,bowl,bud,stock,pack,cap,price]=row;
  const need=ceilDiv(Math.max(0,target-stock),pack);
  const buy=Math.min(need,cap);
  const have=stock+buy*pack;
  return {name,bowl,bud,stock,pack,cap,price,base,target,need,buy,
    gap:Math.max(0,target-have),direct:Math.max(0,base-have),
    spare:Math.max(0,have-target),cost:Math.round(price*100)*buy};
}
function compute(rows,bowls,buds,extra,swap){
  const lines=rows.slice(0,4).map(row=>{
    const count=bowls*row[1]+buds*row[2];
    return line(row,count,ceilDiv(count*(100+extra),100));
  });
  const first=lines[0];
  const alternate=line(rows[4],first.direct,first.gap);
  const subtotal=lines.reduce((sum,x)=>sum+x.cost,0);
  const option=swap&&first.gap>0&&alternate.buy>0;
  const active=option?[alternate,...lines.slice(1)]:lines;
  return {lines,alternate,subtotal,option,total:subtotal+(option?alternate.cost:0),
    short:active.reduce((sum,x)=>sum+x.gap,0),direct:active.reduce((sum,x)=>sum+x.direct,0)};
}

const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const field=(key,label,value,min,max,step=1,context='')=>
  `<label>${label}<input type="number" inputmode="${step===1?'numeric':'decimal'}" data-fl="${key}" aria-label="${context}${label}" min="${min}" max="${max}" step="${step}" value="${value}" required></label>`;
function editor([name,bowl,bud,stock,pack,cap,price],i){
  const unit=(n,label,v,min=0,max=999)=>field(i+'-'+n,label,v,min,max,1,name+' · ');
  return `<fieldset><legend>${name}${i===4?' · alternate for blush only':''}</legend>
    ${i===4?'':unit(1,'Per bowl',bowl)+unit(2,'Per bud vase',bud)+unit(3,'On hand',stock,0,9999)}
    ${unit(4,'Stems/bunch',pack,1)}${unit(5,'Max bunches',cap)}
    ${field(i+'-6','$/bunch',price.toFixed(2),0,9999,0.01,name+' · ')}</fieldset>`;
}

function renderLine(x){
  const values=[x.base,x.target,x.stock,x.buy+' × '+x.pack,usd(x.cost),
    x.gap?x.gap+' short':x.spare?x.spare+' over':'Exact'];
  return `<div class="fl-line" role="row"><b role="rowheader">${x.name}</b>`+
    values.map((v,i)=>`<span role="cell" data-hint="${headings[i+1]}"${i===5&&x.gap?' class="fl-short"':''}>${v}</span>`).join('')+'</div>';
}
const headings=['Variety','Recipe','With extra','On hand','Bunches × stems','Subtotal','Balance'];

function saveOrder(plan,bowls,buds,extra,status){
  const {lines,alternate,subtotal,option,total,short,direct}=plan;
  const rows=[
    ['INTERNAL DRAFT','Check signed counts and supplier availability before ordering'],
    ['Count basis',status],
    ['Bowls',bowls,'Bud vases',buds,'Extra %',extra],
    ['Pass','Variety','Per bowl','Per bud vase','Design need','Target incl reserve','On hand','Stems per bunch','Bunches needed','Max bunches','Draft bunches','USD per bunch','Line USD','Short incl reserve','Short for design','Surplus over target'],
    ...[...lines,...(lines[0].gap?[alternate]:[])].map((x,i)=>[
      i===4?(option?'What-if only / approval required':'Alternative excluded'):'Original colors',
      x.name,i===4?'':x.bowl,i===4?'':x.bud,x.base,x.target,x.stock,x.pack,x.need,x.cap,x.buy,x.price.toFixed(2),(x.cost/100).toFixed(2),x.gap,x.direct,x.spare]),
    ['Original colors USD',(subtotal/100).toFixed(2)],
    ['Scenario',option?'Assumes peach approval / verify in writing':'Original colors only'],
    ['Scenario subtotal before fees and tax USD',(total/100).toFixed(2)],
    ['Scenario missing stems incl reserve',short,'Of these needed for design',direct],
    ['Method','Pool both recipes per variety. Round up after extra. Deduct usable stems. Round to full bunches and cap.'],
    ['Peach rule','One peach per missing blush stem including reserve. Never add a second reserve. Peach line only describes the blush gap.'],
    ['Buyer check','Verify quantities and deadline. Confirm supplier availability and any substitutions in writing. Nothing has been ordered.']
  ];
  const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob(['\ufeff'+csv+'\r\n'],{type:'text/csv;charset=utf-8'}));
  a.download='flower-buy-sheet-draft.csv';a.href=url;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
}

export function mount(root){
  const box=document.createElement('div');
  box.className='flowers';
  root.replaceChildren(box);
  box.innerHTML=`
    <div class="fl-top">
      <div><b>Reception flowers</b><h3>Wholesale order sheet</h3></div>
      <svg aria-hidden="true" viewBox="0 0 140 85" width="140" height="85">
        <g stroke="#bbd6ac" stroke-width="2" fill="none"><path d="M72 90Q68 54 28 21M72 90Q82 53 128 36M72 90L77 21"/></g>
        <path fill="#9bc396" d="M69 76Q25 92 5 48Q50 49 69 76M80 76Q100 48 139 60Q121 88 80 76M74 62Q42 45 50 4Q80 20 74 62M91 59Q81 15 117 0Q118 39 91 59"/>
        <g fill="#ffb9bd"><circle cx="27" cy="26" r="16"/><circle cx="42" cy="31" r="13"/><circle cx="34" cy="42" r="14"/><circle cx="18" cy="37" r="11"/></g>
        <g fill="#ffdfb3"><circle cx="115" cy="33" r="14"/><circle cx="106" cy="44" r="13"/><circle cx="123" cy="47" r="12"/></g>
        <path fill="#ffe9d3" d="M77 7Q99 8 94 26Q109 45 87 48Q69 64 61 43Q42 34 59 21Q57 1 77 7"/>
        <g fill="#c55356"><circle cx="30" cy="32" r="7"/><circle cx="115" cy="40" r="6"/><circle cx="76" cy="30" r="10"/></g>
      </svg>
    </div>
    <div class="fl-body">
      <details class="fl-sources"><summary>Read the five messages behind this order</summary>
        ${notes.map(([when,body])=>`<p><b>${when}</b> ${esc(body)}</p>`).join('')}
      </details>
      <div class="fl-plan">
        <div class="fl-actions" role="group" aria-label="Compare sample counts">
          <button type="button" data-fl="original">Original</button>
          <button type="button" data-fl="signed">Signed revision</button>
          <button type="button" data-fl="request">+6 requested</button>
        </div>
        <div class="fl-inputs">${field('bowls','Bowls',18,0,999)}${field('buds','Bud vases',18,0,999)}${field('extra','Extra %',10,0,100)}</div>
      </div>
      <p data-fl="version"></p>
      <details class="fl-terms"><summary>Edit recipes, cooler counts and supplier limits</summary>
        <p>Enter stems per arrangement and usable stems on hand. Prices are in USD per whole bunch. Peach replaces blush one for one.</p>
        ${varieties.map(editor).join('')}
      </details>
      <p data-fl="error" role="alert" hidden></p>
      <div data-fl="result">
        <div role="table" aria-label="Original colors before any substitution" class="fl-table">
          <div class="fl-head" role="row">${headings.map(x=>'<span role="columnheader">'+x+'</span>').join('')}</div>
          <div data-fl="lines" role="rowgroup"></div>
        </div>
        <p class="fl-small">Balance compares stems on hand plus the capped purchase with the recipe including extra. Each variety rounds up separately.</p>
        <div data-fl="option">
          <p data-fl="gap"></p>
          <label class="fl-swap"><input type="checkbox" data-fl="swap"><span data-fl="proposal"></span></label>
          <p data-fl="ask"></p>
        </div>
      </div>
      <div class="fl-end">
        <div aria-live="polite" aria-atomic="true"><span data-fl="summary"></span><strong data-fl="total"></strong></div>
        <div><button type="button" data-fl="reset">Reset example</button><button type="button" data-fl="csv">Download draft CSV ↓</button></div>
      </div>
      <p class="fl-small">Wholesale flowers only. Excludes taxes, fees and labor. Check availability before ordering. Nothing is sent or saved here.</p>
    </div>`;
  const at=id=>box.querySelector('[data-fl="'+id+'"]');
  const number=id=>at(id).valueAsNumber;
  const inputs=[...box.querySelectorAll('input[type=number]')];
  let revision='signed';
  const descriptions={
    signed:'Revision B adds four bowls. Keep the six check-in vases out until the couple confirms.',
    original:'Old plan for comparison. Revision B replaces this count.',
    request:'What if the couple says yes? Only 18 bud vases are signed off.',
    custom:'Custom counts. Check them against the signed plan before using the worksheet.'
  };
  function update(){
    for(const btn of box.querySelectorAll('.fl-actions button')) btn.setAttribute('aria-pressed',String(btn.dataset.fl===revision));
    at('version').textContent=descriptions[revision];
    const invalid=inputs.find(x=>!x.validity.valid);
    const reason=invalid?invalid.getAttribute('aria-label')+' must be '+(invalid.step==='1'?'a whole number':'a price in cents or dollars')+' from '+invalid.min+' to '+invalid.max+'.':
        number('bowls')+number('buds')===0?'Enter at least one arrangement.':'';
    at('error').hidden=!reason;
    at('error').textContent=reason;
    at('result').hidden=!!reason;
    at('csv').disabled=!!reason;
    if(reason){
      at('summary').textContent='Check the quantities above.';
      at('total').textContent='';
      document.querySelector('#report').textContent=reason;
      return null;
    }
    const rows=varieties.map((row,i)=>row.map((v,n)=>n&&at(i+'-'+n)?number(i+'-'+n):v));
    const bowls=number('bowls'),buds=number('buds'),extra=number('extra');
    const plan=compute(rows,bowls,buds,extra,at('swap').checked);
    const {lines,alternate:a,total,option,short,direct}=plan;
    const rose=lines[0];
    at('lines').innerHTML=lines.map(renderLine).join('');
    at('option').hidden=!rose.gap;
    if(!rose.gap)at('swap').checked=false;
    at('gap').textContent='Before any swap · '+rose.gap+' blush stems short. '+rose.direct+' for the designs and '+(rose.gap-rose.direct)+' for the reserve.';
    at('proposal').textContent='Test a peach substitution · '+a.buy+' peach '+(a.buy===1?'bunch':'bunches')+' × '+a.pack+' stems for '+usd(a.cost)+' extra';
    at('swap').disabled=!a.buy;
    if(option&&!a.gap)at('proposal').textContent+=' · '+a.spare+' stems left after reserve';
    if(!a.buy)at('swap').checked=false;
    at('ask').textContent=!a.buy?'No peach available. Get another quote.':a.gap?
      'Even with approval, '+a.gap+' rose stems would still be missing. Ask for a second source.':
      'Draft for the couple — “Our grower is short on blush roses. Could we mix in peach to cover the difference?” Get written approval first.';
    at('summary').textContent=(option?'If approved':'Original colors')+' · '+(short?short+' stems short ('+direct+' for designs)':'All stems covered');
    at('total').textContent=usd(total);
    document.querySelector('#report').textContent=[
      'FLOWER PURCHASE WORKSHEET   /   DRAFT ONLY',descriptions[revision],
      bowls+' bowls · '+buds+' bud vases · '+extra+'% reserve',
      option?'Peach substitution proposed. Written approval needed.':'Original colors only.',
      ...[...lines,...(option?[a]:[])].map(x=>[
        x.name+' · '+x.buy+' bunches of '+x.pack+' at '+usd(Math.round(x.price*100))+' = '+usd(x.cost),
        'Target '+x.target+' · usable '+x.stock+' · limit '+x.cap+' bunches · missing '+x.gap+' · spare '+x.spare
      ].join('\n')),
      'Before fees and tax · '+usd(total)+' · '+at('summary').textContent,
      'Shortage on the blush line is before any peach substitution. Confirm supplier limits and get written approval before ordering.'
    ].join('\n\n');
    return {plan,bowls,buds,extra};
  }
  box.oninput=e=>{
    if(['bowls','buds'].includes(e.target.dataset.fl))revision='custom';
    if(e.target!==at('swap'))at('swap').checked=false;
    update();
  };
  for(const [key,bowls,buds] of [['original',14,18],['signed',18,18],['request',18,24]]){
    at(key).onclick=()=>{
      revision=key;
      at('bowls').value=bowls;
      at('buds').value=buds;
      at('swap').checked=false;
      update();
    };
  }
  at('reset').onclick=()=>{
    for(const input of inputs)input.value=input.defaultValue;
    at('signed').click();
  };
  at('csv').onclick=()=>{
    const state=update();
    if(state)saveOrder(state.plan,state.bowls,state.buds,state.extra,descriptions[revision]);
  };
  update();
}
