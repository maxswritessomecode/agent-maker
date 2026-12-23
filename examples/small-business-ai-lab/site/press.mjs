import {sample,parse,clean,fields,labels,review,ordered,newReply,extracted,source,instruction,revised,revisedInstruction,handoff,csv} from './jobs.mjs';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const demo={rows:sample(),index:0}, own={rows:[],index:0};
let queue=demo;
const selected=()=>queue.rows[queue.index];
const d=$('modal');
function pop(title,body){
  $('modalTitle').textContent=title;$('body').innerHTML=body;
  if(!d.open)d.showModal();
  $('body').scrollTop=0;
}
$('close').onclick=()=>d.close();
d.addEventListener('close',()=>{if(!d.open)$('body').replaceChildren()});
d.onclick=e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)d.close();
};
function notice(msg){$('notices').textContent=msg}
function arrive(id='queue'){
  const el=$(id);el.scrollIntoView({behavior:'instant',block:'start'});
}
const headerBottom=()=>document.querySelector('header').getBoundingClientRect().bottom+6;
function visitSelection(){
  const id=queue.rows.length?'ticket':'empty';
  $(id).focus({preventScroll:true});
  arrive(id);
}
function changeQueue(target,index=target.index,tab=false){
  queue=target;queue.index=index;render();
  if(tab)arrive();else visitSelection();
}
function showRow(index){
  queue.index=index;render();
  const r=$('ticket').getBoundingClientRect();
  if(r.top<headerBottom()||r.top+160>innerHeight)arrive('ticket');
  $('ticket').focus({preventScroll:true});
}
function tally(){
  const summary={Hold:0,Review:0,Checked:0};
  for(const row of queue.rows)summary[review(row).state]++;
  return summary;
}
function counts(){
  const summary=tally();
  return [summary.Hold+' on hold',summary.Review+' to review',...(summary.Checked?[summary.Checked+' checked']:[])].join(' · ');
}
function pill(state){return '<span class="pill '+state+'">'+state+'</span>'}
function drawList(){
  const {Hold,Review,Checked}=tally();
  $('counts').innerHTML=`<span><b>${Hold}</b> on hold</span><span><b>${Review}</b> to review</span><span><b>${Checked}</b> checked</span>`;
  $('list').innerHTML=queue.rows.map((row,i)=>`<button data-index="${i}" aria-pressed="${queue.index===i}"><strong>${esc(row.job)}</strong><span>${esc(row.quantity??'?')} · ${esc(row.due||'Time unknown')}</span>${pill(review(row).state)}</button>`).join('');
  const list=$('list'),active=list.children[queue.index];
  if(active&&list.clientHeight){
    const y=active.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if(y<0||y+active.offsetHeight>list.clientHeight)list.scrollTop+=y;
  }
  $('selectJob').replaceChildren(...queue.rows.map((row,i)=>new Option(review(row).state+' · '+row.job,i,false,i===queue.index)));
}
$('selectJob').onchange=()=>showRow(Number($('selectJob').value));
$('list').onclick=e=>{
  const btn=e.target.closest('[data-index]');
  if(btn)showRow(Number(btn.dataset.index));
};
function sourceNotes(row){
  if(!row.messages)return `<dl class="pasted"><dt>Customer’s words</dt><dd>${esc(row.quote||'No approval recorded')}</dd>${row.request||row.requestTime||row.change==='Yes'?'<dt>Customer request · '+esc(row.requestTime||'Time missing')+'</dt><dd>'+esc(row.request||'Find the original request')+'</dd>':''}<dt>Latest note</dt><dd>${esc(row.latest||'Missing')}</dd></dl>
  <p class="small">Check the original thread. Pasted text can leave out a later change.</p>`;
  const match=(hint,line)=>hint&&line.includes(hint);
  return '<ol class="thread">'+row.messages.map(([time,who,line],i)=>`<li id="line${i}" tabindex="-1" class="${match(row.quote,line)?'quoted':''}"><small>${time} · ${who}</small><p>${esc(line)}</p></li>`).join('')+'</ol>';
}
function facts(row){
  const pair=(label,value,search)=>{
    const i=search?row.messages?.findLastIndex(([,who,line])=>line.includes(search)&&(label!=='Approved'||who==='Customer')):-1;
    return '<div><span>'+label+'</span>'+(i>=0?'<button class="evidence" data-line="'+i+'" aria-label="'+esc('Show source for '+label+' '+value)+'">'+esc(value)+' ↗</button>':'<b>'+esc(value||'Unknown')+'</b>')+'</div>';
  };
  return '<div class="facts">'+pair('Current file',row.current,row.current)+pair('Approved',row.approved||'Unknown',row.quote)+pair('Open change',row.change,row.request||row.latest)+'</div>';
}
function rack(row){
  if(!row.sizes)return '';
  const fits=ordered.every((n,i)=>n===row.sizes[i]);
  return `<div class="rack">
    <h4>Shirts on the rack</h4>
    <p>${fits?'All four sizes match.':'There are 48 shirts here, but four are the wrong size.'}</p>
    <table><thead><tr><th>Size</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr></thead>
    <tbody><tr><th>Ordered</th>${ordered.map(n=>'<td>'+n+'</td>').join('')}</tr>
    <tr><th>On rack</th>${row.sizes.map((n,i)=>'<td class="'+(n===ordered[i]?'':'off')+'">'+n+'</td>').join('')}</tr></tbody></table>
    ${fits?'':'<button class="textBtn" id="swap">Swap 4 mediums for 4 larges ↗</button>'}
    </div>`;
}
function question(row){
  const name=row.job;
  if(row.example===0&&!row.reply)return 'Could you confirm that we should print the new sponsor logo on v3 for all 48 shirts? We’ll wait for your go-ahead.';
  if(row.example===1)return 'We’ve paused the 80 menus. Can you send the updated lunch prices? We’ll send a new proof before printing.';
  if(row.example===3)return 'Did your team get a chance to check v4? Can we print all 24 posters as shown?';
  return 'We’ve paused '+name+'. Can you confirm the final quantity, artwork version and any changes still needed before we print?';
}
function drawTicket(){
  const row=selected(),{state,reasons}=review(row),example=queue===demo,lead=row.example===0;
  const idx=String(queue.index+1).padStart(2,'0');
  $('ticket').innerHTML=`<div class="jobHead">
      <div><span class="micro">Job ${idx} / ${esc(row.due||'Due time missing')}</span>
      <h3>${esc(row.job)} <span>× ${esc(row.quantity??'?')}</span></h3></div>
      <div class="stamp ${state}">${state}</div>
    </div>
    <div class="inside">
      <div class="notes">
        <h4>${example?'Original messages':'Your notes'}</h4>
        ${sourceNotes(row)}
        ${lead&&!row.reply?'<button id="reply" class="smallBtn">+ Add a sample approval for v3</button>':''}
        ${!example?'<div class="edits"><button id="edit" class="textBtn">Edit job</button><button class="textBtn" id="remove">Remove</button></div>':''}
      </div>
      <div class="assessment">
        <h4>${example?row.reply?'Updated sample':'What Codex found':'Proof details'}</h4>
        ${facts(row)}
        <div class="verdict ${state}"><strong>${state==='Hold'?'Before this can run':row.checked?'Staff check recorded':'Your turn to check'}</strong>
          ${reasons.length?'<ul>'+reasons.map(r=>'<li>'+esc(r)+'</li>').join('')+'</ul>':'<p>Compare the job number, exact file, quantity and last reply with your originals. The shop makes the final call.</p>'}
        </div>
        ${lead?rack(row):'<p class="small">This checks the proof. Check stock and sizes separately.</p>'}
        ${state!=='Hold'?'<label class="confirm"><input type="checkbox" id="confirm" '+(row.checked?'checked':'')+'>I checked the file and the original thread. No changes are pending.</label>':''}
        ${state==='Hold'&&(!lead||!row.reply)?'<button class="textBtn" id="askSupplier">Draft a customer question ↗</button>':''}
      </div>
    </div>
    <div class="ticketFoot"><span>${example?'Sample · '+(row.reply?'With a new reply':'AI draft checked by rules'):'Entered here · No live AI'}</span>
    ${queue.rows.length>1?'<button id="next" class="textBtn">'+(queue.index+1===queue.rows.length?'First job':'Next job')+' →</button>':''}</div>`;
}
function render(){
  const example=queue===demo,any=queue.rows.length>0;
  $('dataset').textContent=example?'Fictional orders · Working demo':'Your queue · On this device';
  $('guide').textContent=example?'A proof is the artwork the customer sees before printing. Tap a blue value to see the original message. Try adding the new approval on Sunday Miles.':'Compare every row with your own records. Save the handoff before leaving this page.';
  $('demoTab').setAttribute('aria-pressed',example);
  $('ownTab').setAttribute('aria-pressed',!example);
  $('board').hidden=$('exportRow').hidden=!any;
  $('empty').hidden=any;
  $('addActions').hidden=example;
  $('reset').textContent=example?'Reset sample':'Clear my queue';
  $('privacy').textContent=example?'Fictional orders. Changes stay on this page and reset on reload. Nothing gets sent to the customer or the press.':'Your entries stay in this tab. Reloading or leaving clears them. Save a copy first. The tool never sends a message or starts a print run.';
  notice('');
  if(any){drawList();drawTicket()}
  else for(const id of ['list','selectJob','ticket','counts'])$(id).replaceChildren();
}
function redraw(message,id){
  render();
  const target=document.querySelector('#ticket '+id);
  if(target){
    target.tabIndex=-1;target.focus({preventScroll:true});
    if(target.getBoundingClientRect().bottom>innerHeight||target.getBoundingClientRect().top<headerBottom())target.scrollIntoView({block:'center',behavior:'instant'});
  }
  notice(message);
}
$('ticket').onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const row=selected();
  if(button.dataset.line!==undefined){
    document.querySelectorAll('.pinned').forEach(n=>n.classList.remove('pinned'));
    const line=$('line'+button.dataset.line);
    line.classList.add('pinned');line.focus({preventScroll:true});
    if(line.getBoundingClientRect().top<headerBottom()||line.getBoundingClientRect().bottom>innerHeight)line.scrollIntoView({block:'center',behavior:'instant'});
    return;
  }
  switch(button.id){
    case 'next':showRow((queue.index+1)%queue.rows.length);break;
    case 'reply':
      Object.assign(row,{approved:'v3',quote:newReply,latest:newReply,change:'No',request:'',requestTime:'',checked:false,reply:true,messages:[...row.messages,['11:12','Customer',newReply]]});
      redraw('New sample reply added. Check the remaining items.','.verdict');break;
    case 'swap':
      row.sizes=[...ordered];row.checked=false;
      redraw('All four sizes now match. Check proof approval separately.','.rack');break;
    case 'askSupplier':copyBox('A question for the customer',question(row),'Edit the wording here before you copy it. Nothing gets sent.',true);break;
    case 'edit':editor(row);break;
    case 'remove':confirmDelete(false);break;
  }
};
$('ticket').onchange=e=>{
  if(e.target.id!=='confirm')return;
  const job=selected();
  job.checked=e.target.checked&&review(job).state!=='Hold';
  render();$('confirm').focus({preventScroll:true});
};
function confirmDelete(all){
  pop(all?'Clear my queue?':'Remove this job?',`<p>${all?'All jobs in My orders will be removed.':'Remove '+esc(selected().job)+' from this handoff?'}</p><div class="actions"><button id="yes" class="primary">${all?'Clear queue':'Remove job'}</button><button id="no" class="textBtn">Cancel</button></div>`);
  $('no').onclick=()=>d.close();
  $('yes').onclick=()=>{
    if(all)own.rows=[];else own.rows.splice(own.index,1);
    own.index=Math.max(0,Math.min(own.index,own.rows.length-1));d.close();render();visitSelection();
  };
}
$('demoTab').onclick=()=>changeQueue(demo,demo.index,true);
$('ownTab').onclick=()=>changeQueue(own,own.index,true);
for(const b of document.querySelectorAll('.startOwn'))b.onclick=()=>changeQueue(own);
$('menus').onclick=()=>changeQueue(demo,1);
$('openLead').onclick=e=>{e.preventDefault();changeQueue(demo,0)};
$('reset').onclick=()=>{
  if(queue===own)return confirmDelete(true);
  demo.rows=sample();changeQueue(demo,0);
};
function showError(node,error){
  node.textContent=error.message;
  node.tabIndex=-1;node.focus({preventScroll:true});node.scrollIntoView({block:'center',behavior:'instant'});
}
function editor(row){
  const hints=['Ticket name or number','e.g. 48','e.g. Fri 4 pm','v3','v2','Exact customer wording','What came in last?','','Exact words if still open','e.g. 10:06'];
  pop(row?'Edit job':'Add a job',`<p>Use a unique ticket name. Leave anything you can’t confirm blank. Edits clear the staff check.</p>
    <form id="jobForm"><div class="formGrid">${fields.map((key,i)=>`<label>${labels[i]}${key==='change'?'<select name="change"><option>Unknown</option><option>Yes</option><option>No</option></select>':
      '<input autocomplete="off" name="'+key+'" placeholder="'+hints[i]+'" value="'+esc(row?.[key])+'" '+(key==='quantity'?'inputmode="numeric"':'')+'>'}</label>`).join('')}</div>
    <small>Open change means someone asked for a change or a pause that hasn’t been resolved. If you choose Yes, include the customer’s words and when they wrote them.</small>
    <p class="error" role="alert"></p>
    <button class="primary">${row?'Save changes':'Add to my queue'}</button></form>`);
  const form=$('jobForm');
  form.elements.change.value=row?.change||'Unknown';
  form.onsubmit=e=>{
    e.preventDefault();
    try{
      const item=clean(Object.fromEntries(new FormData(form)));
      if(own.rows.some(r=>r!==row&&r.job.toLowerCase()===item.job.toLowerCase()))throw Error('That job is already in your queue. Use a different ticket number.');
      if(!row&&own.rows.length>=100)throw Error('Save your current queue before adding more than 100 jobs.');
      if(row)own.rows[own.index]=item;
      else{own.index=own.rows.length;own.rows.push(item)}
      d.close();changeQueue(own);
    }catch(err){showError(form.querySelector('.error'),err)}
  };
}
function importer(){
  pop('Paste a list',`<p>Copy the ten cells from columns B through K in the Excel kit for each job. Or paste the full JSON reply from ChatGPT. Keep one row per job.</p>
   <p class="small">${labels.join(' · ')}</p>
   <label>Jobs<textarea id="paste" autocomplete="off" rows="6" placeholder="Paste your rows here"></textarea></label>
   <p class="error" role="alert" id="invalid"></p>
   <div class="actions"><button class="primary" id="load">Add to my queue</button><button class="textBtn" id="sampleRows">Show me a sample</button></div>
   <p class="fine">Up to 100 jobs. Existing rows stay in place. A new name is required for each job.</p>`);
  $('sampleRows').onclick=()=>{
    if($('paste').value.trim()){$('invalid').textContent='Clear the box before trying the sample.';return}
    $('paste').value=JSON.stringify(revised.slice(1,3),null,2);
    $('invalid').textContent='';$('paste').focus();
  };
  $('load').onclick=()=>{
    try{
      const rows=parse($('paste').value);
      if(own.rows.length+rows.length>100)throw Error('The queue holds 100 jobs. Try fewer rows.');
      if(rows.some(r=>own.rows.some(o=>r.job.toLowerCase()===o.job.toLowerCase())))throw Error('A job name is already in your queue. Check for duplicates before adding these rows.');
      own.index=own.rows.length;own.rows.push(...rows);d.close();changeQueue(own);
    }catch(err){showError($('invalid'),err)}
  };
}
$('add').onclick=$('addFirst').onclick=()=>editor(null);
$('batch').onclick=$('importFirst').onclick=importer;
function save(name,text,type){
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([text],{type}));
  link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function copyBox(title,text,help,editable=false){
  pop(title,`<p>${esc(help)}</p><textarea id="copyText" aria-label="Text to copy" rows="8" ${editable?'':'readonly'}></textarea><button id="copyThis" class="primary">Copy text</button><p role="status" id="copyStatus"></p>`);
  $('copyText').value=text;
  $('copyText').oninput=()=>{$('copyStatus').textContent=''};
  $('copyThis').onclick=async()=>{
    const f=$('copyText');
    const value=f.value;
    try{await navigator.clipboard.writeText(value);if($('copyText')===f&&f.value===value)$('copyStatus').textContent='Copied.'}
    catch{if($('copyText')!==f)return;f.focus();f.select();$('copyStatus').textContent='Text selected. Choose Copy on your device.'}
  };
}
const sheet=()=> (queue===demo?'FICTIONAL SAMPLE':'MY ORDERS')+' · PRINT HANDOFF\n'+counts()+'\n\n'+handoff(queue.rows)+'\n\nCheck original messages, exact file and stock before release. This is a handoff, not print authorization.';
$('export').onclick=()=>save(queue===demo?'sample-handoff.csv':'print-handoff.csv',csv(queue.rows),'text/csv;charset=utf-8');
$('copy').onclick=()=>copyBox('Shift handoff',sheet(),'Read through the open items before passing this to the next shift.');
window.addEventListener('beforeprint',()=>{$('paper').textContent=sheet()});
window.addEventListener('afterprint',()=>{$('paper').textContent=''});
$('print').onclick=()=>window.print();
$('sources').onclick=()=>{
  pop('Inside the sample run',`<p>I gave a separate Codex session the instructions and 16 fictional messages below. It hadn’t seen an answer key. This is the saved result before any edits here.</p>
  <h3>First instructions and notes</h3><pre id="in"></pre><h3>First draft</h3><pre id="out"></pre><h3>What I changed</h3><p>I asked for the customer’s request and its time separately. I used the same messages in a fresh session. The queue starts with that second draft.</p><pre id="revision"></pre><h3>Second draft</h3><pre id="second"></pre>
  <p>Code compares versions, checks for missing details and flags common stop words. The size counts on the rack are separate sample data. A person still checks the original file and the thread.</p><button class="primary" id="saveRun">Download the example ↓</button>`);
  $('in').textContent=instruction+'\n\n'+source;
  $('out').textContent=JSON.stringify(extracted,null,2);
  $('revision').textContent=revisedInstruction;
  $('second').textContent=JSON.stringify(revised,null,2);
  $('saveRun').onclick=()=>save('sample-run.txt',$('in').textContent+'\n\nSAVED AI DRAFT\n\n'+$('out').textContent+'\n\nREVISED INSTRUCTIONS (same messages)\n\n'+revisedInstruction+'\n\nSECOND DRAFT\n\n'+$('second').textContent,'text/plain;charset=utf-8');
};
$('prompt').onclick=()=>{
  copyBox('Try it in ChatGPT',revisedInstruction+'\n\n'+source,'Copy everything below into a new chat. It includes the five sample jobs. The field names tell ChatGPT how to arrange its answer for this page.');
  $('copyText').insertAdjacentHTML('beforebegin','<label class="tryNotes"><input id="includeNotes" type="checkbox" checked> Include the sample messages</label><p id="ownHint" hidden>Add a ticket number, due time and messages in order. Label each line with the time and who wrote it. Only use notes you can share. Remove names, contact details and private information.</p>');
  $('includeNotes').onchange=e=>{
    $('ownHint').hidden=e.target.checked;
    $('copyText').value=revisedInstruction+(e.target.checked?'\n\n'+source:'');
    $('copyStatus').textContent='';
  };
  $('body').insertAdjacentHTML('beforeend','<p>Copy the full reply, including the square brackets. Come back here to review it. Nothing is connected to your inbox.</p><div class="actions"><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Open ChatGPT ↗</a><button id="bring" class="textBtn">Paste the reply</button></div>');
  $('bring').onclick=importer;
};
render();
