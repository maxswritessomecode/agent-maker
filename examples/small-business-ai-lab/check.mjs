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
for(const {title,steps,prompt,check} of window.LESSONS) {
  assert.equal(steps.length,3);
  assert.ok([title,prompt,check].every(field=>field.length&&text.includes(field)));
}
const csv=readFileSync(new URL('site/orders.csv',import.meta.url),'utf8');
assert.equal(csv.trim().split('\n').length,21);
for(const order of board) assert.ok(csv.includes('"'+order.id+'"'));
console.log('Bakery examples, totals, answer boundaries and eight prompt exports passed.');

import {cases,prompt,records} from './site/cases.mjs';
const kit=readFileSync(new URL('site/practice.txt',import.meta.url),'utf8');
const index=readFileSync(new URL('site/index.html',import.meta.url),'utf8');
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
