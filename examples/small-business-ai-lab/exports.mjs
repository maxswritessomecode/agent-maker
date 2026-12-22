// Regenerate offline takeaways from the same fixtures as the interactive lesson.
import {writeFileSync} from 'node:fs';
import {rows} from './site/orders.mjs';
globalThis.window={};
await import('./site/lessons.js');
const exportFile=(file,text)=>writeFileSync(new URL('site/'+file,import.meta.url),text);
const prompts=window.LESSONS.map(({tool,title,prompt,check},i)=>
  [i+1+'. '+title+' · '+tool,'',prompt,'','Check your result',check].join('\n')).join('\n\n–––––––––––––––––––\n\n');
exportFile('prompts.txt','AI WITH MARTIN · SMALL BUSINESS PRACTICE\n\nUse each fictional example separately. Review the instructions before pasting. The Space and Sites exercises create private materials in your account and may use your allowance.\n\n'+prompts+'\n');
const csvCell=value=>'"'+String(value).replaceAll('"','""')+'"';
const csv=rows().map(o=>[o.id,o.time,o.qty,o.item,o.note].map(csvCell).join(','));
exportFile('orders.csv',['Ticket,Pickup,Quantity,Item,Note',...csv,''].join('\n'));
