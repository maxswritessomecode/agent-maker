import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {rows,totals,packet} from './site/orders.mjs';

const board=rows();
assert.equal(board.length,20);
assert.equal(new Set(board.map(o=>o.id)).size,20);
assert.deepEqual(totals(board),{'Croissant':22,'Sourdough':10,'Morning bun':22,'Baguette':19});
assert.deepEqual(board.filter(o=>o.status==='Hold').map(o=>o.id).sort(),['B04','B11','B18']);
assert.equal(board.find(o=>o.id==='B11').time,'');
const input=packet(board);
assert.equal(input.split('\n').length,23);
for(const o of board){
  assert.ok(!o.reply||!input.includes(o.reply),'The prompt must not leak the answer key');
}
const pieces=state=>Object.values(totals(rows(state))).reduce((n,v)=>n+v,0);
assert.equal(pieces({B01:'Packed'}),69);
assert.equal(pieces({B04:'Prep'}),79);
assert.equal(pieces({B04:'Prep',B11:'Prep',B18:'Prep'}),99);

globalThis.window={};
await import('./site/lessons.js');
const text=readFileSync(new URL('site/prompts.txt',import.meta.url),'utf8');
assert.equal(window.LESSONS.length,8);
for(const name of ['Space','Tasks','Sites','Dots']){
  assert.equal(window.LESSONS.filter(l=>l.tool===name).length,2);
}
for(const {trade,title,summary,steps,prompt,check} of window.LESSONS) {
  assert.equal(steps.length,3);
  for(const field of [trade,title,summary,...steps,prompt,check]){
    assert.ok(field?.trim() && text.includes(field),title+' needs a complete guide and offline copy');
  }
  assert.ok(!prompt.includes(check),title+' leaks its answer');
  assert.ok(text.indexOf(summary)<text.indexOf(prompt)&&text.indexOf(prompt)<text.indexOf(check),title);

}
const csv=readFileSync(new URL('site/orders.csv',import.meta.url),'utf8');
assert.equal(csv.trim().split('\n').length,21);
for(const order of board) assert.ok(csv.includes('"'+order.id+'"'));
console.log('Bakery examples, totals, answer boundaries and eight prompt exports passed.');

import {cases,prompt,records} from './site/cases.mjs';
const kit=readFileSync(new URL('site/practice.txt',import.meta.url),'utf8');
const index=readFileSync(new URL('site/library.html',import.meta.url),'utf8');
const research=readFileSync(new URL('research.md',import.meta.url),'utf8');
const key={paint:[1,2],cake:[1,2],shirts:[0,2]};
assert.deepEqual(cases.map(c=>c.id),Object.keys(key));
for(const c of cases){
  const [original,changed]=[records(c),records(c,true)];
  assert.equal(original.length,4);
  assert.equal(original.filter((r,i)=>r.text!==changed[i].text).length,1);
  assert.ok(index.includes('case.html?job='+c.id)&&index.includes(c.title));
  assert.ok(c.links.length>=3 && c.links.every(([,href])=>research.includes(href)));
  assert.deepEqual(c.versions.map(v=>v.correct),key[c.id]);
  const blank=prompt(c,false,true);
  assert.ok(kit.includes(blank));
  for(const [i,v] of c.versions.entries()){
    const sample=prompt(c,!!i);
    assert.ok(kit.includes(sample)&&kit.includes(v.draft)&&kit.includes(v.reasoning));
    for(const r of records(c,!!i)) {
      assert.ok(sample.includes(r.text));
      assert.ok(!blank.includes(r.text));
    }
    assert.ok(!sample.includes(v.draft)&&!sample.includes(v.verdict));
  }
}
assert.equal(5150-(4800+2*120),110);
assert.ok(cases[0].versions[0].reasoning.includes('$5,040'));
assert.ok(cases[0].versions[1].verdict.includes('unknown'));
assert.ok(cases[1].versions[0].draft.includes('Happy 40th, Anna!'));
assert.ok(cases[1].versions[1].draft.includes('Pause lettering'));
assert.equal(8+16+16+8,8+12+20+8);
assert.ok(cases[2].versions[0].draft.includes('M 12, L 20'));
console.log('All three cases, six outcomes, citations, prompt boundaries and offline kit passed.');

const host=readFileSync(new URL('site/host.txt',import.meta.url),'utf8');
const workshops={coffee:1,groom:0,pottery:2};
assert.ok(index.includes('href="workshops.zip"'));
for(const [slug,correct] of Object.entries(workshops)){
  const {lesson}=await import('./site/'+slug+'.mjs');
  const page=readFileSync(new URL('site/'+slug+'.html',import.meta.url),'utf8');
  const sheet=readFileSync(new URL('site/'+slug+'.txt',import.meta.url),'utf8');
  assert.ok(index.includes('href="'+slug+'.html"')&&host.includes('/'+slug+'.html'));
  assert.equal(lesson.steps.length,3);
  const prompts=Array.from(page.matchAll(/<textarea [^>]+>([\s\S]*?)<\/textarea>/g),m=>m[1]);
  assert.equal(prompts.length,3);
  for(const [i,{prompt}] of lesson.steps.entries()){
    assert.ok(sheet.includes(prompt)&&!prompt.includes(lesson.answer));
    assert.equal(prompts[i],prompt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'));
  }
  const choices=Array.from(page.matchAll(/data-answer="(true|false)"/g),m=>m[1]==='true');
  assert.deepEqual(choices,[0,1,2].map(i=>i===correct));
  for(const text of [lesson.challenge,lesson.answer,lesson.skip,...lesson.sources.map(s=>s.url)]){
    assert.ok(sheet.includes(text)&&page.includes(text),slug+' missing '+text);
  }
}
console.log('Three workshop pages, nine prompts, teaching plans, citations and answer keys passed.');

import {plan} from './site/bake.mjs';
const confirmed=[[36,18],[30,18],[18,12],[30,18],[18,18],[24,12]].map((qty,i)=>({wave:i<3?0:1,qty}));
const gallery=wave=>[...confirmed,{wave,qty:[24,12]}];
const firstRun=plan(gallery(0)),lateRun=plan(gallery(1));
assert.deepEqual(plan(confirmed).combined,[156,96]);
assert.deepEqual(firstRun.gates.map(g=>[g.trays,g.slots]),[[14,12],[24,24]]);
assert.equal(firstRun.latest,280);
assert.equal(firstRun.ok,false);
assert.equal(plan(gallery(0),280).ok,true);
assert.deepEqual(lateRun.byVan,[[84,48],[96,60]]);
assert.equal(lateRun.ok,true);
assert.equal(lateRun.loads.at(-1).ready,450);
// The same variety may share a tray across routes. Different varieties may not.
assert.equal(plan([{wave:0,qty:[5,0]},{wave:1,qty:[7,0]}]).gates[1].trays,1);
assert.equal(plan([{wave:0,qty:[5,0]},{wave:1,qty:[0,7]}]).gates[1].trays,2);
for(const start of [260,280,300,320,340]){
  for(const trays of [1,3,4,5,8]){
    for(const perTray of [8,11,12,24]){
      for(const wave of [0,1,2]){
        const r=plan(gallery(wave),start,trays,perTray);
        const ready=(time,k)=>r.loads.reduce((n,l)=>n+(l.ready<=time?l.items[k]:0),0);
        const enough=(time,need)=>need.every((q,k)=>ready(time,k)>=q);
        assert.equal(r.ok,enough(390,r.byVan[0])&&enough(450,r.combined));
        assert.deepEqual([ready(Infinity,0),ready(Infinity,1)],r.combined);
      }
    }
  }
}
for(const id of ['bake','change','flowers']){
  const {brief}=await import('./site/'+id+'.mjs');
  const sheet=readFileSync(new URL('site/'+id+'.txt',import.meta.url),'utf8');
  const html=readFileSync(new URL('site/'+id+'.html',import.meta.url),'utf8');
  assert.ok(index.includes('href="'+id+'.html"')&&html.includes('id="report"'));
  for(const value of [brief.prompt,brief.use,brief.check,'REUSABLE PROMPT',...brief.sources.map(s=>s.url)])assert.ok(sheet.includes(value));
}
console.log('Three planning tools and exports, packing totals, tray rules and 300 capacity scenarios passed.');

import {runInNewContext} from 'node:vm';
const analytics=readFileSync(new URL('site/traffic.js',import.meta.url),'utf8');
const origin='https://ai-with-martin.vercel.app';
function pageTracker(path,referrer='',navigator={}){
  const location=new URL(path,origin);
  let src;
  const document={referrer,createElement:()=>({}),head:{append:s=>src=s.src}};
  const window={};
  runInNewContext(analytics,{URL,location,document,navigator,window});
  if(!src)return null;
  assert.equal(src,'/_vercel/insights/script.js');
  const [[command,filter]]=window.vaq;
  assert.equal(command,'beforeSend');
  return filter;
}
const tracker=pageTracker('/case.html?job=cake&example=private#answer','https://example.org/');
assert.equal(tracker({type:'event',payload:'example'}),null);
const sent=tracker({type:'pageview',payload:'example',url:origin+'/?item=private'});
assert.equal(sent.url,origin+'/case.html');
assert.deepEqual(Object.keys(sent).sort(),['type','url']);
assert.equal(pageTracker('/','https://example.org/path?x=private'),null);
assert.equal(pageTracker('file:///index.html'),null);
assert.equal(pageTracker('http://localhost:8000/'),null);
assert.equal(pageTracker('/','',{globalPrivacyControl:true}),null);
assert.equal(pageTracker('/','',{doNotTrack:'1'}),null);
for(const file of ['index','bake','change','flowers','case','coffee','groom','pottery','lesson','library','basics']){
  const page=readFileSync(new URL('site/'+file+'.html',import.meta.url),'utf8');
  assert.equal(page.match(/src="traffic.js"/g)?.length,1);
  assert.ok(page.includes('connect-src '+origin+'/_vercel/insights/view'));
  assert.ok(pageTracker('/'+file+'.html'));
}
console.log('Production-only page views, URL minimization, privacy signals and all eleven pages passed.');

import {galleryScenario} from './site/bake.mjs';
for(const [key,start,wave,firstVan,fits] of [
  ['later',300,1,132,true],['earlier',280,0,168,true],['original',300,0,168,false]
]){
  assert.ok(index.includes('data-plan="'+key+'"'));
  const sample=galleryScenario(key);
  assert.equal(sample.first,start);
  assert.equal(sample.wave,wave);
  assert.equal(sample.result.ok,fits);
  assert.equal(sample.result.byVan[0].reduce((n,x)=>n+x),firstVan);
  assert.equal(sample.result.combined.reduce((n,x)=>n+x),288);
}
console.log('All three story choices match the worksheet and packing totals.');

import {lessons as course} from './site/lesson-data.mjs';
const printed=readFileSync(new URL('site/first-lessons.txt',import.meta.url),'utf8');
const [questions,answers]=printed.split('CHECK YOUR WORK');
assert.equal(course.length,3);
for(const item of course){
  assert.ok(index.includes('href="lesson.html?shop='+item.id+'"'));
  assert.ok(readFileSync(new URL('site/'+item.art+'.svg',import.meta.url),'utf8').includes('<svg'));
  assert.ok(item.picks[item.correct] && item.options[item.evidence]);
  for(const t of [item.solo,item.request,item.draft,...item.fresh.map(row=>row[1])])assert.ok(questions.includes(t));
  for(const answer of [item.repaired,item.key,item.keep,...item.checks]){
    assert.ok(answers.includes(answer)&&!questions.includes(answer));
  }
}
assert.equal(pageTracker('/lesson.html?shop=bakery')({type:'pageview',url:origin+'/lesson.html?shop=bakery'}).url,origin+'/lesson.html');
console.log('Three first lessons, print answer separation and lesson URL privacy passed.');

import {sample,parse as parseJobs,clean,review,ordered,newReply,fields,labels,
  source,revisedInstruction as instruction,revised,extracted,csv as jobCSV,handoff} from './site/jobs.mjs';
const tickets=sample();
const states=list=>list.map(t=>review(t).state);
const workshop=readFileSync(new URL('site/shop-workshop.txt',import.meta.url),'utf8');
assert.ok(workshop.includes(source)&&workshop.includes(instruction));
assert.equal(tickets.flatMap(r=>r.messages).length,16);
assert.deepEqual(states(tickets),['Hold','Hold','Review','Hold','Review']);
for(const job of tickets){
  if(job.quote)assert.ok(job.messages.some(([,role,s])=>role==='Customer'&&s.includes(job.quote)));
  assert.equal(job.latest,job.messages.at(-1)[2]);
}
const lead=tickets[0],newProof={...lead,request:'',requestTime:'',approved:'v3',quote:newReply,latest:newReply,change:'No'};
assert.equal(ordered.reduce((a,b)=>a+b),lead.sizes.reduce((a,b)=>a+b));
assert.equal(review({...newProof,checked:true}).state,'Hold');
assert.equal(review({...lead,sizes:ordered}).state,'Hold');
assert.equal(review({...newProof,sizes:ordered}).state,'Review');
const valid=tickets[2];
assert.equal(review({...valid,checked:true}).state,'Checked');
for(const text of ["I haven't approved v2","I can’t approve v2","Have they approved v2?",
  'v2 is not ready to print','v2 is approved except for the price','v2 approved when I get paid',
  'v2 approved after the correction','v2 approved, but hold off','v3 approved instead of v2',
  'v2 approved if you replace it','v2 approved?','Looks good','v1 approved. Sent v2.']){
  assert.equal(review({...valid,quote:text,latest:text,checked:true}).state,'Hold',text);
}
for(const key of fields.slice(0,8)){
  assert.equal(review(clean({...valid,[key]:key==='job'?'unknown':null})).state,'Hold',key);
}
assert.match(handoff(parseJobs(JSON.stringify(revised))),/10:06 — Please swap in the new sponsor logo/);
assert.match(handoff(parseJobs(JSON.stringify(extracted))),/Find the customer’s exact request/);
assert.equal(review({...valid,request:'Use different artwork'}).state,'Hold');
assert.equal(review({...valid,requestTime:'10:32'}).state,'Hold');
for(const r of tickets.filter(r=>r.request)){
  assert.ok(r.messages.some(([t,role,s])=>t===r.requestTime&&role==='Customer'&&s===r.request));
}
assert.match(jobCSV([lead]),/10:06/);
assert.equal(review({...valid,latest:'Here is v3.'}).state,'Hold');
assert.equal(review({...valid,latest:'STOP.'}).state,'Hold');
assert.equal(clean({...valid,checked:true}).checked,false);
const tsv=[labels,...extracted.map(r=>fields.map(k=>r[k]))].map(a=>a.join('\t')).join('\r\n');
assert.deepEqual(parseJobs(tsv),parseJobs(JSON.stringify(extracted)));
assert.deepEqual(states(parseJobs(tsv)),states(tickets));
assert.throws(()=>parseJobs(JSON.stringify([...extracted,valid])),/same job/);
assert.throws(()=>parseJobs('[]'),/100/);
assert.throws(()=>parseJobs('not a table'),/ten columns/);
assert.throws(()=>clean({...valid,quantity:'2.5'}),/whole/);
assert.match(jobCSV([{...valid,job:'=1+2'}]),/"'=1\+2"/);
assert.match(handoff(tickets),/Hold off, the lunch prices/);
assert.ok(readFileSync(new URL('site/print-queue.xlsx',import.meta.url)).subarray(0,2).equals(Buffer.from('PK')));
console.log('Print shop messages, proof changes, stock, staff checks, imports and handoff exports passed.');

import {topics,help} from './site/basics.mjs';
const basics=readFileSync(new URL('site/basics.html',import.meta.url),'utf8');
assert.equal(topics.length,6);
assert.equal((basics.match(/data-copy=/g)||[]).length,8);
for(const url of Object.values(help))assert.ok(basics.includes(url));
for(const tip of topics){
  assert.ok(basics.includes('href="#'+tip.id+'"')&&basics.includes('id="'+tip.id+'"'));
  assert.ok(basics.includes(tip.prompt)&&basics.includes(tip.check));
  for(const [,slug] of tip.apps||[])assert.ok(basics.includes('https://chatgpt.com/plugins/'+slug));
}
console.log('Six quick guides, eight examples and provider links passed.');

import {estimate,example} from './site/catering.mjs';
const breakfast=course.find(t=>t.id==='cafe');
for(const [qty,delivery,morning,later] of [[30,0,6940,16940],[20,0,-1640,8360],[24,30,4702,11792]]){
  const {rush,pickup}=estimate({...example,qty,delivery});
  assert.equal(rush.left,morning);
  assert.equal(pickup.left,later);
  assert.equal(rush.reaches,morning>=5000);
  const result=qty===24?breakfast.key:breakfast.repaired;
  assert.ok(result.includes('$'+(Math.abs(morning)/100).toFixed(2)));
}
assert.equal(estimate({...example,qty:24,delivery:30}).rush.card,1098);
assert.equal(estimate({...example,missed:0}).rush.left,5560);
assert.equal(estimate({...example,qty:28}).rush.reaches,true);
assert.equal(estimate({...example,qty:27}).rush.reaches,false);
for(const k in example){
  assert.equal(estimate({...example,[k]:''}).invalid,k);
  assert.equal(estimate({...example,[k]:'-1'}).invalid,k);
}
assert.equal(estimate({...example,qty:'1.5'}).invalid,'qty');
assert.equal(estimate({...example,price:'2.551'}).invalid,'price');
assert.equal(estimate({...example,card:'101'}).invalid,'card');
assert.equal(estimate({...example,qty:1,card:1,price:.5}).rush.card,1);
assert.match(handoff([clean({...valid,requestTime:'9:32'})]),/9:32/);
console.log('Café pickup and delivery estimates, card rounding and invalid inputs passed.');
