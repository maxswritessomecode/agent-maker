// Run with Node and @oai/artifact-tool. Pass an existing folder for PNG checks.
import { Workbook, SpreadsheetFile, FileBlob } from '@oai/artifact-tool';
import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { writeFile, mkdtemp, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const workbook = Workbook.create();
const output = fileURLToPath(new URL('./site/print-queue.xlsx', import.meta.url));
const ink = '#112235', paper = '#FBF8F1', blue = '#234ADA', red = '#F55539';
const examples = [
  ['Sunday Miles tees',48,'Fri 4 pm','v3','v2','v2 looks good. Go ahead.','Sponsor changed. Sent v3 for approval.','Yes','Please swap in the new sponsor logo before you print.','10:06'],
  ['Dinner menus',80,'Thu noon','v4','v3','Approved v3 for 80 menus.','v4 is in the queue. No new reply.','No',null,null],
  ['Window signs',2,'Tue 3 pm','v2','v2','Yes, please print both signs from v2.','Checked inbox. No later requests.','No',null,null],
  ['Show posters',25,'Wed 5 pm','v3','v3','v3 is approved.','Approved yesterday. STOP today. Venue changed.','Yes','STOP. We changed venues.','Today 9:12 am']
];
function base(name, end, widths, rows, title, subtitle) {
  const s = workbook.worksheets.add(name);
  s.showGridLines = false;
  const r = x => s.getRange(x);
  r('A1:'+end+rows).format = {
    font:{name:'Arial',size:10,color:ink},verticalAlignment:'center',horizontalAlignment:'left'
  };
  widths.forEach((width,i)=>r(String.fromCharCode(65+i)+'1').format.columnWidthPx=width);
  r('A1').format.rowHeightPx=12;
  r('B2').values=[[title]];
  r('B2').format.font={name:'Arial',size:17,bold:true,color:ink};
  r('B2:'+end+'2').format.borders={bottom:{style:'medium',color:red}};
  r('A2').format.rowHeightPx=42;
  r('B3').values=[[subtitle]];
  r('B3').format.font={name:'Arial',size:11,color:blue};
  r('A3').format.rowHeightPx=34;
  r('A4').format.rowHeightPx=8;
  return s;
}

function check(row) {
  // Tests run in order. No text check can establish a customer's intent.
  const contains=(range,terms)=>'OR('+terms.map(word=>'COUNTIF('+range+',"*'+word+'*")>0').join(',')+')';
  // A shop reply does not erase a prior request. Both details are optional only
  // when there is no outstanding change. Keep the complete history in the order.
  const missing = cell => 'OR(LEN(TRIM('+cell+'&""))=0,TRIM('+cell+'&"")="?",TRIM('+cell+'&"")="Unknown",TRIM('+cell+'&"")="TBD")';
  const change = 'OR(I@="Yes",COUNTA(J@:K@)>0,'+contains('G@:H@',['stop','hold','pause','cancel','swap',' changed','changed '])+')';
  const tests = [
    ['AND('+change+','+missing('J@')+','+missing('K@')+')','Find request and time'],
    ['AND('+change+','+missing('J@')+')','Find customer request'],
    ['AND('+change+','+missing('K@')+')','Find request time'],
    ['AND('+change+',I@<>"Yes")','Recheck Open change'],
    [change,'Resolve the change'],
    [contains('G@:H@',['pause','cancel','do not',"don’t","don't",'wait','not yet','not approved','not sure','unclear','unsure','pending']),'Check wording'],
    [contains('G@',[' if ',' but ','not ','after ','before ','except','unless','first','reject']),'Check wording'],
    ['I@<>"No"','Check for changes'],
    ['OR(COUNTBLANK(B@:H@)>0,COUNTIF(B@:H@,"*unknown*")>0,COUNTIF(B@:H@,"*~?*")>0,COUNTIF(B@:H@,"TBD")>0)','Fill the gaps'],
    ['COUNT(C@)=0','Check quantity'],
    ['OR(C@<1,C@<>INT(C@))','Check quantity'],
    ['E@<>F@','Get current approval'],
    ['OR(LEFT(E@,1)<>"v",LEN(E@)<2,LEN(E@)>4,LEFT(E@,2)="v0",'+
      [2,3,4].map(i=>'AND(LEN(E@)>=' + i + ',OR(MID(E@,' + i + ',1)<"0",MID(E@,' + i + ',1)>"9"))').join(',')+')','Use v1, v2, etc.'],
    ['NOT('+contains('G@',['approved','go ahead','looks good','please print','good to print','ok to print','yes'])+')','Check wording'],
    ['OR('+Array.from({length:10},(_,i)=>'COUNTIF(G@,"*"&E@&"'+i+'*")>0').join(',')+')','Check quoted proof'],
    ['OR(LEN(TRIM(B@&""))=0,LEN(TRIM(D@&""))=0,LEN(TRIM(H@&""))=0,LEN(TRIM(G@&""))<6,COUNTIF(G@,"*"&E@&"*")=0)','Verify details']
  ];
  const staff=tests.reduceRight((next,[test,action])=>'IF('+test+',"'+action+'",'+next+')','"Read original reply"');
  return [('=IF(COUNTA(B@:K@)=0,"",'+staff+')').replaceAll('@',row),
    '=IF(L'+row+'="","",IF(L'+row+'="Read original reply","Review only","HOLD"))'];
}

for(const demo of [false,true]) {
  const end = demo ? 10 : 54;
  const s = base(demo?'Examples':'Print queue','M',[16,138,82,91,112,123,190,187,108,207,109,164,101],end,
    demo?'Four practice jobs':'Print queue',
    demo?'Clear the time in K7. What does Staff check say now? Undo your edit.':'Enter one job per row in B through K. Use J and K for a later customer request, even when you replied last.');
  const r = x=>s.getRange(x);
  r('B5').values=[[demo?'These jobs are fictional. On the first job, the shop replied last. The customer’s earlier request is still in J and K.':'Always open the original messages and the file before printing. No result gives permission to print.']];
  r('A5').format.rowHeightPx=28;
  r('B6:M6').values=[['Job','Quantity','Due','Current proof','Approved proof','Customer quote','Latest note','Open change','Customer request','Request time','Staff check','Status']];
  r('B6:M6').format={fill:ink,font:{name:'Arial',size:10,bold:true,color:'#FFFFFF'},verticalAlignment:'center'};
  r('B6:M6').format.wrapText=true;
  r('A6').format.rowHeightPx=40;
  const data = r('B7:M'+end);
  data.format.wrapText=true;
  data.format.rowHeightPx=76;
  data.format.borders={insideHorizontal:{style:'thin',color:'#DDDCD7'},insideVertical:{style:'thin',color:'#E9E5DE'}};
  r('B7:K'+end).format.fill=paper;
  r('L7:M'+end).format.fill='#EEF3FF';
  r('C7:F'+end).format.horizontalAlignment='center';
  r('D7:H'+end).setNumberFormat('@');
  r('J7:K'+end).setNumberFormat('@');
  if(demo)r('B7:K10').values=examples;
  r('C7:C'+end).dataValidation={rule:{type:'whole',operator:'greaterThan',formula1:0}};
  r('I7:I'+end).dataValidation={rule:{type:'list',values:['Yes','No','Unknown']}};
  r('L7:M'+end).formulas=Array.from({length:end-6},(_,i)=>check(i+7));
  const flags = r('M7:M'+end);
  flags.format.font={name:'Arial',size:10,bold:true,color:blue};
  flags.format.horizontalAlignment='center';
  flags.conditionalFormats.addCustom('=M7="HOLD"',{fill:'#FFE5DB',font:{bold:true,color:'#92260F'}});
  s.freezePanes.freezeRows(6);
  s.freezePanes.freezeColumns(2);
}
const guide = base('How to use','C',[16,198,572],15,'AI with Martin   /   Print shop',
  'The final check belongs to the person at the press.');
const steps = [
  ['1   Try a change','On the Examples tab, change the menus’ Approved proof to v4. The customer still says v3. Read Staff check and undo your edit.'],
  ['2   Start a job','Open Print queue. Fill in B through K, starting with job name, quantity and due time. The blue columns update as you type.'],
  ['3   Check both files','Current proof is the file on your screen. Approved proof is the last version the customer clearly accepted. Use v1 through v999. Leave it empty if you’re unsure.'],
  ['4   Keep the words','Copy the exact approval into Customer quote. Leave it blank if the reply is unclear. Record the newest message in Latest note, including calls.'],
  ['5   Look for changes','Pick Yes for any later change, pause or stop. Pick Unknown if you haven’t checked every channel. Pick No only when there’s nothing left to resolve.'],
  ['6   Keep the request','Copy the customer’s change into J and its time into K, even if you replied last. Leave both blank for unchanged jobs. Keep the old row and start a new one for fresh approval.'],
  ['HOLD','Read Staff check. A few English phrases trigger these checks. Never rewrite a quote to clear a hold. Ask the customer for fresh approval.'],
  ['Review only','Read the whole thread. Check the actual artwork, version, quantity and deadline against the order. A reply like “v2 looks good once you fix the logo” can slip through this check.'],
  ['Before printing','If anything is unclear, stop and ask. Use your shop’s normal sign-off every time. This sheet saves no approval. Recheck after every edit.'],
  ['Working with ChatGPT','Use made-up notes. Try “Quote each approval and any later customer request with its time, even if the shop replied last. Mark gaps unknown.” Compare with the originals.']
];
guide.getRange('B5:C14').values=steps;
guide.getRange('B5:C14').format.wrapText=true;
guide.getRange('B5:C14').format.rowHeightPx=76;
guide.getRange('B5:C14').format.borders={insideHorizontal:{style:'thin',color:'#DAD8D2'}};
guide.getRange('B5:B14').format.font={name:'Arial',size:11,bold:true,color:blue};
guide.getRange('B5:B14').format.fill=paper;
guide.getRange('B11').format.fill='#FFE5DB';
guide.getRange('B11').format.font.color='#92260F';

workbook.recalculate();
const staging=await mkdtemp(join(tmpdir(),'print-queue-'));
const draft=join(staging,'print-queue.xlsx');
await (await SpreadsheetFile.exportXlsx(workbook)).save(draft);
const saved = await SpreadsheetFile.importXlsx(await FileBlob.load(draft));
const sample = saved.worksheets.getItem('Examples');
console.log(sample.getRange('J7:M10').values);
assert.equal(sample.getRange('K7').values[0][0],'10:06');
assert.equal(sample.getRange('J7').values[0][0],examples[0][8]);
assert.deepEqual(sample.getRange('M7:M10').values.flat(),['HOLD','HOLD','Review only','HOLD']);
assert.equal(saved.worksheets.getItem('Print queue').getRange('M54').formulas[0][0],check(54)[1]);
if(process.argv[2]){
  console.log((await saved.inspect({kind:'table',range:'Examples!B6:M10',include:'values,formulas',tableMaxRows:5,tableMaxCols:12,maxChars:600})).ndjson);
  console.log((await saved.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:50}})).ndjson);
  for(const sheetName of ['Print queue','Examples','How to use']){
    const png=await saved.render({sheetName,range:sheetName==='How to use'?'A1:C15':'A1:M10',scale:1,format:'png'});
    await writeFile(join(process.argv[2],sheetName+'.png'),new Uint8Array(await png.arrayBuffer()));
  }
}

// Exercise changes only on the reopened copy, never in the delivered file.
const queue=saved.worksheets.getItem('Print queue');
const cases=[
  ...examples[2].slice(0,8).map((_,i)=>({[i]:null})),
  {1:'abc'}, {1:0}, {1:3.5}, {2:'Unknown'}, {2:'?'}, {3:'v3'},
  {3:'vX',4:'vX',5:'Print vX please'}, {5:'Yes please.'}, {5:'Please print v20.'},
  {5:'v2 looks awful.'}, {5:'Please print v2 if you update the logo.'}, {6:'Pending customer review.'},
  {5:'Do not print v2.'}, {6:'STOP'}, {7:'Unknown'}, {7:'Yes'}, {7:'Maybe'},
  {7:'Yes',8:'Swap the logo.'}, {7:'Yes',9:'10:06'}, {7:'Yes',8:'Swap the logo.',9:'Unknown'},
  {6:'We replied last.',8:'Please update the logo.',9:'10:06'}, {8:'Please update the logo.'}, {9:'10:06'},
  {6:'Artwork unchanged.'}, {3:'v12',4:'v12',5:'Please print v12.'}
];
queue.getRange('B7:K'+(6+cases.length)).values=cases.map(changes=>Object.assign([...examples[2]],changes));
sample.getRange('K7').values=[[null]];
sample.getRange('I10').values=[['No']];
sample.getRange('F8').values=[['v4']];
saved.recalculate();
assert.equal(sample.getRange('M7').values[0][0],'HOLD');
assert.equal(sample.getRange('L7').values[0][0],'Find request time');
assert.deepEqual(queue.getRange('L'+(cases.length-1)+':L'+(cases.length+1)).values.flat(),['Find request time','Find customer request','Find request time']);
assert.equal(sample.getRange('L10').values[0][0],'Recheck Open change');
assert.equal(queue.getRange('L'+(cases.length+2)).values[0][0],'Recheck Open change');
assert.equal(queue.getRange('L'+(cases.length-3)).values[0][0],'Find request and time');
assert.equal(sample.getRange('M10').values[0][0],'HOLD');
assert.equal(sample.getRange('M8').values[0][0],'HOLD');
const flags=queue.getRange('M7:M'+(6+cases.length)).values.flat();
assert.deepEqual(flags,cases.map((_,i)=>i<cases.length-2?'HOLD':'Review only'));
assert.equal(queue.getRange('M54').values[0][0] || '', '');
await copyFile(draft,output);
await rm(staging,{recursive:true,force:true});
console.log((cases.length+3)+' edit tests passed.');
