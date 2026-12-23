// Regenerate offline takeaways from the same fixtures as the interactive lesson.
import {writeFileSync} from 'node:fs';
import {rows} from './site/orders.mjs';
globalThis.window={};
await import('./site/lessons.js');
const exportFile=(file,text)=>writeFileSync(new URL('site/'+file,import.meta.url),text);
const prompts=window.LESSONS.map(({tool,trade,title,summary,steps,prompt,check},i)=>
  [i+1+'. '+trade+' · '+title+' · '+tool,'',summary,'',...steps.map((s,j)=>(j+1)+'. '+s),'','Copy this message',prompt,'','Check your result',check].join('\n')).join('\n\n–––––––––––––––––––\n\n');
exportFile('prompts.txt','AI WITH MARTIN · SMALL BUSINESS PRACTICE\n\nUse each fictional example separately. Review the instructions before pasting. The Space and Sites exercises create private materials in your account and may use your allowance.\n\n'+prompts+'\n');
const csvCell=value=>'"'+String(value).replaceAll('"','""')+'"';
const csv=rows().map(o=>[o.id,o.time,o.qty,o.item,o.note].map(csvCell).join(','));
exportFile('orders.csv',['Ticket,Pickup,Quantity,Item,Note',...csv,''].join('\n'));

import {cases,prompt} from './site/cases.mjs';
const kit=[
  'AI WITH MARTIN · THREE JOBS, SIX DECISIONS',
  'All records are fictional. Work on paper or paste one exercise at a time into a fresh chat. Try the second version without showing the first answer. Each changes one record. The key follows all three jobs.',
  'On paper, choose an option and underline the words that support it. Draft a two-sentence follow-up. Check the answer key before reusing the template.',
];
for(const [i,c] of cases.entries()){
  kit.push('––––––––––––––––––––––––––', (i+1)+' · '+c.label.toUpperCase()+' · '+c.title, c.intro,
    c.decision+'\n'+c.options.map((o,j)=>(j+1)+'. '+o).join('\n'),
    'ROUND 1', prompt(c), 'ROUND 2 · '+c.change, prompt(c,true));
}
kit.push('––––––––––––––––––––––––––','ANSWER KEY');
for(const c of cases){
  kit.push(c.label.toUpperCase());
  for (const [i,v] of c.versions.entries()) kit.push('Round '+(i+1)+' · Option '+(v.correct+1)+' · '+v.verdict, v.reasoning, 'Draft for review\n'+v.draft, v.trap);
}
kit.push('––––––––––––––––––––––––––','REUSABLE TEMPLATES',
 'Start with approved, redacted records or invented examples. Replace the bracketed text. Keep decisions and changes in the system your team uses. Verify every answer before acting.');
for(const c of cases)kit.push(c.label.toUpperCase(),c.fit,c.skip,prompt(c,false,true));
kit.push('Try the interactive versions at https://ai-with-martin.vercel.app/#cases');
exportFile('practice.txt',kit.join('\n\n')+'\n');
