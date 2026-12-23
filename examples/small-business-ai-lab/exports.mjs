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

import {lessons} from './site/lesson-data.mjs';
const slips=notes=>notes.map(([who,note])=>who+' — '+note).join('\n');
const paper=['AI WITH MARTIN · YOUR FIRST THREE LESSONS',
  'Try one story at a time. Cover the answers at the end. Work on paper or open a new chat in ChatGPT and paste the question with the notes. These examples are made up. Keep private details out of your chat.'];
const answers=['CHECK YOUR WORK'];
for(const [i,j] of lessons.entries()){
  const title=(i+1)+' · '+j.shop+' · '+j.headline;
  paper.push('––––––––––––––––––––––––––',title,j.scene,slips(j.notes),j.decision,
    'How would you ask ChatGPT? Write it down before you read the next line.',
    'Here’s one way to ask',j.request,j.context,slips(j.notes),
    'A practice reply with a mistake',j.draft,j.catch,'Write a follow-up question to fix it.',
    'Try a different job',j.soloTitle,j.solo,slips(j.fresh),'My question\n\n_______________________________________________________\n\nMy answer\n\n_______________________________________________________');
  answers.push(title,j.picks[j.correct].join(' · '),j.pushback,j.repaired+(j.secondLanguage?'\n'+j.secondLanguage:''),j.lesson,
    'On your own',j.key,...j.checks,'Keep this for next time',j.keep,j.field);
}
exportFile('first-lessons.txt',[...paper,'––––––––––––––––––––––––––',...answers,'https://ai-with-martin.vercel.app/#learn'].join('\n\n')+'\n');

import {revisedInstruction as instruction,source} from './site/jobs.mjs';
exportFile('shop-workshop.txt',`AI WITH MARTIN    /    FROM INBOX TO PRINT FLOOR
A 30-minute session for two people
https://ai-with-martin.vercel.app/

Someone closed the shop last night. Someone else has to start the press.
Can the opener tell which file the customer agreed to, and what changed since?

Bring a pen and a timer. Try the made-up orders below first. You can do
the whole exercise on paper. Cover the answers at the bottom.

0–5 min    Make the call yourself
Read Sunday Miles below. Write down the file you have, the one the
customer approved and the last thing anyone asked to change. Underline
the words you’d show your coworker. Would you let the job go ahead?

5–12 min    Ask for a first draft
Copy the instructions below into ChatGPT, then add the five threads
in the same message. The odd-looking field names tell it how to arrange
the answer so the queue can read it. Copy the reply from [ through ].
Open My orders, pick Paste a list and add the reply. If it comes out
wrong, compare the text with the original and use Edit job. Never guess
a missing detail. With no AI account, use Sample jobs on the site.

12–18 min    Check the rack
Open Sample jobs. Tap a blue value and see which message it came from.
Try adding the new approval on Sunday Miles. Why is it still on hold?
Find the customer’s 10:06 request on the handoff. Why would keeping
only the shop’s 10:41 reply make it harder to explain the change?
Count the shirts by size. The rack has 8 small, 16 medium, 16 large and
8 XL. Tell your partner which shirts to swap. Check the file again.
Now try Parkside. Why would matching version numbers mislead you?

18–24 min    Change shifts
Use Copy handoff or Print sheet. Give it to your partner. Ask them
to point to the original approval and find the last change, without
any hints from you. If they can’t, write the one question you’d ask.
The check box records a review. Use your shop’s normal release process.

24–30 min    Try a different job without the demo
Job 614 | Tue 9 am
12:00 Shop: 30 signs. Sent v6.
12:15 Customer: Go ahead with v6 for all 30 signs.
12:19 Customer: Can we make that 36? Same artwork.
Write a handoff in your own words. What would you tell the next shift?

AFTER THE SESSION
Pick two similar finished jobs that you have permission to use. Leave out
customer details, payment information and confidential artwork. Work on
paper if your shop doesn’t allow sharing records with AI services.
Time one job each way, including corrections. Swap methods on the next
pair. Compare both with the final records. Never trial this on a live run.

Job ID _______  Usual / Queue   Minutes including checks _______
Wrong file or quantity? _______  Missed a stop? _______
Could the opener explain the call without asking? _______
Where did anyone have to go back to the thread? ___________________

If the queue misses a stop, adds work or repeats what your shop software
already handles, keep the existing process. Talk through what went wrong.

FOR THE NEXT SHIFT
The Excel kit has its own practice jobs. Use the Print queue tab for
new rows. Copy filled cells B through K into My orders on the site.
The sheet and the site use simple checks. They can miss meaning, and
their warnings can differ. Check stock separately on your own jobs.
The site clears your work on reload. Save a copy before you leave.

INSTRUCTIONS TO COPY

${instruction}

SAMPLE THREADS

${source}

STOP HERE UNTIL YOU’VE TRIED THE JOBS


ANSWER KEY

Sunday Miles    Hold. “Go ahead” was for v2. The shop sent v3 with a
new logo. Even after the extra sample approval, four mediums need to
come off the rack and four larges need to go on. Both totals were 48.

Parkside    Hold. Read the 11:09 message. The prices are changing.

Window decals    Staff review. The customer checked the corrected
address and explicitly approved v2. Compare that with the actual file.

Market posters    Hold. Showing the team doesn’t mean they said yes.
Ask whether the team approved v4 for all 24 posters.

Fundraiser totes    Staff review. The customer named v5 and all 60.
Check the artwork, stock and original order before release.

Job 614    Hold. The customer approved 30. Asking about 36 leaves
the quantity open. “We have v6 for 30 signs. Should we quote 36 and
confirm the pickup time before we print?” Don’t promise the deadline.
`);
