// All costs except the card percentage are dollars. Round the fee on the whole
// payment once, in cents. The pickup alternative keeps the extra shift.
const fields=[
  ['qty','Boxes',20],['price','Price per box ($)',14],
  ['unit','Food & box ($ each)',5],['labor','Extra shift ($)',88],
  ['courier','Courier ($)',28],['delivery','Delivery fee ($)',0],
  ['missed','Missed sales at 8 a.m.',12],['margin','Kept per sale ($)',6],
  ['card','Card fee (%)',3],['goal','Target ($)',50]
];
export const example=Object.fromEntries(fields.map(([key,,v])=>[key,v]));
export function estimate(values){
  const n={};
  for(const [key,name] of fields){
    const whole=key==='qty'||key==='missed';
    const text=String(values[key]??'').trim();
    const cap=key==='card'?100:99999;
    if(!(whole?/^\d+$/:/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/).test(text)||
       Number(text)>cap||((key==='qty'||key==='price')&&Number(text)===0)){
      return {invalid:key,error:'Check '+name+'. '+(whole?'Use a whole number':'Use up to two decimal places')+
        ' between '+(key==='qty'?1:key==='price'?0.01:0)+' and '+cap+'.'};
    }
    n[key]=whole?Number(text):Math.round(Number(text)*100);
  }
  const food=n.qty*n.unit,missed=n.missed*n.margin;
  function result(rush){
    const total=n.qty*n.price+(rush?n.delivery:0);
    const card=Math.round(total*n.card/10000);
    const left=total-card-food-n.labor-(rush?n.courier+missed:0);
    return {total,card,left,reaches:left>=n.goal};
  }
  return {rush:result(true),pickup:result(false),food,missed,labor:n.labor,courier:n.courier,goal:n.goal};
}
const dollars=cents=>(cents<0?'−':'')+'$'+(Math.abs(cents)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
export function calculator(copy){
  return `<details class="wrap" id="quote">
    <summary>Breakfast quote calculator</summary>
    <div class="split">
      <div>
        <p>Change the headcount or use your own costs. The delivery fee is what you charge the office. The courier is what you pay. Enter what you keep per missed sale after costs.</p>
        <div id="runningTotal" aria-hidden="true"></div>
        <div class="presets">${[30,20,24].map(q=>`<button type="button" data-boxes="${q}">${q} boxes${q===24?' + $30 fee':''}</button>`).join('')}</div>
        <div class="amounts">${fields.map(([key,label,v])=>`<label>${label}<input id="q-${key}" inputmode="${key==='qty'||key==='missed'?'numeric':'decimal'}" value="${v}" autocomplete="off" aria-describedby="msg-${key}"><small id="msg-${key}" hidden></small></label>`).join('')}</div>
        <button type="button" class="plainLink" id="resetQuote">Reset all costs and quantities</button>
      </div>
      <div class="exchange quoteResults" tabindex="-1">
        <h3>What’s left after costs?</h3>
        <p id="qError" role="alert"></p>
        <div id="comparison">
          <table aria-label="Catering costs and amount left in dollars">
            <thead><tr><th>Order</th><th>8 a.m.<br>delivery</th><th>10 a.m.<br>pickup</th></tr></thead>
            <tbody id="bill"></tbody>
          </table>
          <p id="offer" role="status"></p>
          <p class="aside">Both orders need the extra shift. Pickup avoids the courier, delivery charge and lost sales. This estimate leaves out tax and regular overhead.</p>
          ${copy('quote','Copy numbers to ask ChatGPT')}
        </div>
        <a class="plainLink" href="#decision">Back to the café notes ↑</a>
      </div>
    </div>
  </details>`;
}
export function setupCalculator(){
  const get=id=>document.getElementById(id);
  const box=get('quote'),inputs=fields.map(([key])=>get('q-'+key));
  const read=()=>Object.fromEntries(fields.map(([key],i)=>[key,inputs[i].value]));
  const update=()=>{
    const v=read(),r=estimate(v);
    box.querySelector('.copyLesson span').textContent='';
    const fallback=box.querySelector('textarea');
    fallback.hidden=true;fallback.value='';
    for(const input of inputs){
      const invalid=input.id==='q-'+r.invalid;
      input.setAttribute('aria-invalid',String(invalid));
      const hint=input.nextElementSibling;
      hint.hidden=!invalid;
      hint.textContent=invalid?r.error:'';
    }
    get('comparison').hidden=!!r.invalid;
    get('qError').textContent=r.error||'';
    for(const b of box.querySelectorAll('[data-boxes]')){
      b.setAttribute('aria-pressed',String(+v.qty===+b.dataset.boxes&&+v.delivery===(+v.qty===24?30:0)&&v.delivery.trim()!==''));
    }
    const running=get('runningTotal');
    if(r.invalid){running.textContent='Check the highlighted amount.';return}
    const {rush,pickup}=r;
    running.innerHTML=`<span>Delivery leaves<b>${dollars(rush.left)}</b></span><span>Pickup leaves<b>${dollars(pickup.left)}</b></span>`;
    const rows=[
      ['Charge',rush.total,pickup.total],['Food & boxes',r.food,r.food],
      ['Early shift',r.labor,r.labor],['Courier',r.courier,0],
      ['Card fee',rush.card,pickup.card],['Lost sales¹',r.missed,0],['Left over',rush.left,pickup.left]
    ];
    get('bill').innerHTML=rows.map(([label,a,b])=>`<tr><th scope="row">${label}</th><td>${dollars(a)}</td><td>${dollars(b)}</td></tr>`).join('');
    get('bill').lastElementChild.cells[1].className=rush.reaches?'meets':'short';
    get('bill').lastElementChild.cells[2].className=pickup.reaches?'meets':'short';
    const options=rush.reaches?(pickup.reaches?'Both options meet':'Only delivery meets'):(pickup.reaches?'Only pickup meets':'Neither option meets');
    get('offer').textContent=options+' your '+dollars(r.goal)+' target for '+Number(v.qty)+' boxes.';
    get('missedDetail').textContent='¹ '+Number(v.missed)+' missed sales × '+dollars(Math.round(Number(v.margin)*100))+' kept per sale.';
  };
  get('offer').insertAdjacentHTML('afterend','<p class="aside" id="missedDetail"></p>');
  for(const input of inputs){
    input.oninput=()=>{
      update();
      // A dismissed result or the first validation hint can move a short page.
      // Keep the current field clear of both sticky headers as it reflows.
      const top=Math.max(document.querySelector('header').getBoundingClientRect().bottom,
        get('runningTotal').getBoundingClientRect().bottom);
      if(input.getBoundingClientRect().top<top+4)input.scrollIntoView({block:'center',behavior:'instant'});
    };
  }
  for(const b of box.querySelectorAll('[data-boxes]'))b.onclick=()=>{
    get('q-qty').value=b.dataset.boxes;
    get('q-delivery').value=b.dataset.boxes==='24'?30:0;
    update();
  };
  get('resetQuote').onclick=()=>{for(const input of inputs)input.value=input.defaultValue;update()};
  const reveal=(focus=true)=>{
    box.open=true;
    if(focus)box.querySelector('summary').focus({preventScroll:true});
    box.scrollIntoView({block:'start',behavior:'instant'});
  };
  for(const a of document.querySelectorAll('a[href="#quote"]'))a.addEventListener('click',reveal);
  window.addEventListener('hashchange',()=>{if(location.hash==='#quote')reveal()});
  update();
  if(location.hash==='#quote')reveal(false);
  return ()=>['Compare an 8 a.m. delivery with pickup at 10. Both require the extra shift. Only delivery includes the courier, delivery charge and missed sales. Apply the card fee once to the full amount collected. Ignore tax and regular overhead. Show the math for each option. Flag anything that misses my target, then draft a short customer reply without sharing internal costs.',
    ...fields.map(([,label],i)=>label+' — '+inputs[i].value)].join('\n');
}
