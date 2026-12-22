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
