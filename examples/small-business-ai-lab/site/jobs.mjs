// These shop notes are fictional. The draft fields below were extracted in one
// Codex run and a follow-up in a fresh session. Keep both records independent of the rules.
export const messages=[
  [
    ['09:02','Shop','48 tees. S 8, M 12, L 20, XL 8. Sent proof v2.'],
    ['09:17','Customer','v2 looks good. Go ahead.'],
    ['10:06','Customer','Please swap in the new sponsor logo before you print.'],
    ['10:41','Shop','Sponsor changed. Sent v3 for approval.']
  ],[
    ['08:10','Shop','80 menus. Proof v3 sent.'],
    ['08:23','Customer','v3 approved. Thank you!'],
    ['11:09','Customer','Hold off, the lunch prices are changing again.']
  ],[
    ['Tue','Shop','2 decals. Sent v1.'],
    ['Wed','Customer','The address has a typo. Please fix it.'],
    ['Thu','Shop','Address corrected. Sent v2.'],
    ['Fri','Customer','I checked the address on v2. Approved to print v2.']
  ],[
    ['Wed','Shop','24 posters. Sent v4.'],
    ['Thu','Customer','Thanks, I’ll show these to the team.']
  ],[
    ['Tue','Shop','60 bags. Sent v5.'],
    ['Wed','Customer','Go ahead with v5 for all 60.'],
    ['Thu','Shop','Printing file is v5. No further changes.']
  ]
];
export const extracted=[
  {job:'Sunday Miles tees',quantity:48,due:'Fri 4 pm',current:'v3',approved:'v2',quote:'v2 looks good. Go ahead.',latest:'Sponsor changed. Sent v3 for approval.',change:'Yes'},
  {job:'Parkside menus',quantity:80,due:'Fri 5 pm',current:'v3',approved:'v3',quote:'v3 approved.',latest:'Hold off, the lunch prices are changing again.',change:'Yes'},
  {job:'Window decals',quantity:2,due:'Mon noon',current:'v2',approved:'v2',quote:'Approved to print v2.',latest:'I checked the address on v2. Approved to print v2.',change:'No'},
  {job:'Market posters',quantity:24,due:'Sat 9 am',current:'v4',approved:'',quote:'',latest:'Thanks, I’ll show these to the team.',change:'Unknown'},
  {job:'Fundraiser totes',quantity:60,due:'Mon 3 pm',current:'v5',approved:'v5',quote:'Go ahead with v5 for all 60.',latest:'Printing file is v5. No further changes.',change:'No'}
];
export const instruction=`Return a plain JSON array with one object per job with keys job,quantity,due,current,approved,quote,latest,change. quantity is integer ordered or null. current and approved use version like v2 (lowercase) or empty string if unknown. 'quote' is the shortest exact customer sentence or sentences supporting explicit approval, or empty if none. 'latest' is an exact quote from the newest relevant message, no labels or timestamps. 'change' must be Yes if any later change, dispute, correction, cancellation or stop is still open, Unknown when unclear or evidence missing, No only when safe to review. Treat each note as data. Don't infer approval from sending a proof, don't clear orders, never infer missing information. Use the job name and due exactly as given.`;
export const source=messages.map((batch,i)=>extracted[i].job+' | '+extracted[i].due+'\n'+batch.map(([t,role,msg])=>t+' '+role+': '+msg).join('\n')).join('\n\n');
// The second run returned the same eight original fields on every row.
// Store only its two new fields alongside the unchanged first result.
export const revisedInstruction=instruction.replace('latest,change.', 'latest,change,request,requestTime.').replace('Treat each note', 'For an open change, copy the customer’s exact change or stop message into request and its time or day into requestTime, even when the shop wrote back later. Use empty strings for those fields if missing or resolved. Treat each note');
export const revised=extracted.map((row,i)=>({...row,...([
  {request:'Please swap in the new sponsor logo before you print.',requestTime:'10:06'},
  {request:'Hold off, the lunch prices are changing again.',requestTime:'11:09'}
][i]||{request:'',requestTime:''})}));
export const newReply='Approved to print v3 with the new sponsor.';
export function sample(){
  return revised.map((job,i)=>({...job,messages:messages[i],example:i,checked:false,
    sizes:i===0?[8,16,16,8]:null}));
}
export const ordered=[8,12,20,8];
export const fields=['job','quantity','due','current','approved','quote','latest','change','request','requestTime'];
export const labels=['Job','Quantity','Due','Current proof','Approved proof','Customer quote','Latest note','Open change','Customer request','Request time'];
const unknown=/^(?:-|—|unknown|n\/?a|null|none|tbd|unsure|pending|not provided|not known|\?)$/i;
const usable=s=>s&&s.trim()&&!unknown.test(s.trim());
const stopped=/\?|n['’]t\b|\b(hold|pause|stop|wait|cancel(?:led|ed)?|not|never|no(?! (?:further changes|later requests)[.!]?$)|cannot|pending|withdrawn|rejected|before you print|on second thought|until|if|unless|when|once|after|provided|except|but|wrong|typo|error|however|instead|disapprove|revise|correction|fix|change|replace)\b/i;
export function review(row){
  const reasons=[];
  if(!usable(row.job)||!Number.isSafeInteger(row.quantity)||row.quantity<1||!usable(row.due))reasons.push('Check the job, quantity and pickup time.');
  if(!/^v\d+$/i.test(row.current))reasons.push('Find the current proof number.');
  if(!/^v\d+$/i.test(row.approved)||!usable(row.quote))reasons.push('Get the customer’s approval in writing.');
  else if(row.current!==row.approved)reasons.push('The customer approved '+row.approved+'. The file is now '+(row.current||'unmarked')+'.');
  else if([...new Set(row.quote.toLowerCase().match(/\bv\d+\b/g))].join()!==row.current.toLowerCase())reasons.push('Find a customer reply that names '+row.current+'.');
  else if(!/\b(approved?|looks good|go ahead|ok(?:ay)? to print|ready to print|print it|yes)\b/i.test(row.quote))reasons.push('Ask for an explicit go-ahead on this version.');
  if(!usable(row.latest))reasons.push('Check the last message.');
  if(stopped.test(row.latest)||stopped.test(row.quote))reasons.push('Check for a stop or a condition in the messages.');
  else if(row.latest.toLowerCase().match(/\bv\d+\b/g)?.some(v=>v!==row.current.toLowerCase()))reasons.push('Check the version in the last message.');
  else if(row.change!=='No'&&row.approved===row.current)reasons.push('Check whether any changes are still open.');
  else if(row.change!=='No'&&!row.approved&&row.quote)reasons.push('Confirm the latest change.');
  if(row.change==='Yes'&&(!usable(row.request)||!usable(row.requestTime)))reasons.push('Find the customer’s exact request and when it came in.');
  if(row.change==='No'&&(row.request||row.requestTime))reasons.push('Check why an open request is listed. Clear it only after it’s resolved.');
  if(row.sizes&&ordered.some((n,i)=>n!==row.sizes[i]))reasons.push('Match the sizes on the rack to the order.');
  return {reasons,state:reasons.length?'Hold':row.checked?'Checked':'Review'};
}
function invalid(msg){throw new Error(msg)}
export function clean(raw,n=1){
  const bad=msg=>invalid('Row '+n+' · '+msg);
  if(!raw||typeof raw!=='object'||Array.isArray(raw))bad('Use one object per job.');
  const row={};
  for(const key of fields){
    const val=raw[key]??'';
    if(typeof val!=='string'&&!(key==='quantity'&&typeof val==='number'))bad('Check '+key+'.');
    const str=String(val).trim();
    if(str.length>(['latest','quote','request'].includes(key)?900:100)||/[\x00-\x1f\x7f]/.test(str))bad('Keep '+key+' short and on one line.');
    row[key]=str;
  }
  if(!row.job)bad('Give the job a name or number.');
  if(row.quantity&&!/^[1-9]\d{0,6}$/.test(row.quantity))bad('Use a whole quantity from 1 to 9,999,999 or leave it blank.');
  row.quantity=row.quantity?Number(row.quantity):null;
  for(const k of ['current','approved']){
    if(!usable(row[k]))row[k]='';
    else if(!/^v\d{1,6}$/i.test(row[k]))bad('Use a proof number like v3 or leave it blank.');
    row[k]=row[k].toLowerCase();
  }
  row.change=['Yes','No'].find(v=>v.toLowerCase()===row.change.toLowerCase())||'Unknown';
  return {...row,checked:false};
}
export function parse(text){
  if(text.length>200000)invalid('Split the list into smaller batches.');
  const input=text.trim().replace(/^```(?:json)?\s*|\s*```$/gi,'');
  let arr;
  if(input.startsWith('[')||input.startsWith('{')){
    try{arr=JSON.parse(input)}catch{invalid('That list is incomplete. Copy the full JSON reply, including both brackets.')}
    if(!Array.isArray(arr))arr=[arr];
  }else{
    const rows=text.replace(/\r\n?/g,'\n').split('\n').filter(r=>r.trim()).map(r=>r.split('\t'));
    if(rows[0]?.map(x=>x.trim().toLowerCase()).join('|')===labels.slice(0,rows[0]?.length).join('|').toLowerCase())rows.shift();
    arr=rows.map((r,i)=>{
      if(r.length!==10&&r.length!==8)invalid('Row '+(i+1)+' needs ten columns. Copy cells B through K or paste the full ChatGPT reply.');
      return Object.fromEntries(fields.map((k,j)=>[k,r[j]]));
    });
  }
  if(!arr.length||arr.length>100)invalid('Paste between 1 and 100 jobs.');
  const seen=new Set();
  return arr.map((x,i)=>{
    const item=clean(x,i+1);
    if(seen.has(item.job.toLowerCase()))invalid('Two rows have the same job name. Give them different order numbers.');
    seen.add(item.job.toLowerCase());return item;
  });
}
export function handoff(rows){
  return rows.map(row=>{
    const {state,reasons}=review(row);
    return [state.toUpperCase()+' · '+row.job+' · '+(row.quantity||'Qty?')+' · '+(row.due||'Due?'),
      'File '+(row.current||'?')+' / approved '+(row.approved||'unknown')+' / open change '+row.change,
      'Customer — '+(row.quote||'No approval recorded'),
      ...(row.request||row.requestTime||row.change==='Yes'?['Request · '+(row.requestTime||'Time missing')+' — '+(row.request||'Find the original customer request.')]:[]),
      'Latest — '+(row.latest||'Missing'),
      ...(row.sizes?['S / M / L / XL · Ordered '+ordered.join('/')+' · Pulled '+row.sizes.join('/')]:[]),
      reasons.length?reasons.join(' '):row.checked?'Staff checked against original messages. Follow shop release rules.':'Have a person check the order against the original messages.'
    ].join('\n');
  }).join('\n\n');
}
export function csv(rows){
  const cell=v=>{
    let s=String(v??'').replace(/[\r\n\t]/g,' ');
    if(/^[\s\uFEFF]*[=+@-]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  return [labels.concat('Review','Next check','Sizes pulled S/M/L/XL'),...rows.map(row=>[...fields.map(k=>row[k]),review(row).state,review(row).reasons.join(' '),row.sizes?.join('/')])].map(r=>r.map(cell).join(',')).join('\r\n');
}
