// Visual regression checks for the two public examples. See README for a local run.
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {lessons} from './site/lesson-data.mjs';

const {chromium}=createRequire(import.meta.url)('playwright-core');
const [lab,reply,out]=process.argv.slice(2);
assert.ok(lab?.endsWith('/')&&reply?.endsWith('/')&&out,'Pass both base URLs ending in / and a fresh output directory');
mkdirSync(out); // Never overwrite a prior comparison.
const browser=await chromium.launch({channel:'chrome'});
const shots=[],errors=[];
const sizes=[[320,568],[390,844],[820,620],[1280,900]];
const topOf=el=>el.getBoundingClientRect().top+scrollY;

async function review(width,height){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
  p.setDefaultTimeout(6000);
  p.on('pageerror',e=>errors.push(e.message));
  const $=s=>p.locator(s);
  const click=s=>$(s).click();
  const checkPrint=async()=>{
    if(width!==1280)return;
    await p.emulateMedia({media:'print'});
    assert.ok(await $('.skip').isHidden(),p.url()+' shows a skip link when printing');
    await p.emulateMedia({media:'screen'});
  };
  const shown=async s=>assert.ok(await $(s).evaluate(el=>{
    const box=el.getBoundingClientRect();
    return box.height>0 && box.top>=0 && box.bottom<=innerHeight+1 &&
      el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2));
  }),width+' hidden or covered '+s);
  async function capture(label,anchor){
    if(anchor)await $(anchor).evaluate(e=>e.scrollIntoView({block:'start'}));
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' overflow '+label);
    if(width===390||width===1280){
      const file=label+'-'+width+'.png';
      await p.mouse.move(1,1);
      await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
      await p.screenshot({path:resolve(out,file)});
      shots.push(file);
    }
  }
  await p.goto(lab);
  await $('#reply').waitFor();
  await capture('front');
  assert.ok(await $('.mast nav').evaluate(n=>n.getBoundingClientRect().bottom<=n.closest('header').getBoundingClientRect().bottom+1));
  await click('.mast a[href="basics.html"]');
  await $('#printGuide').waitFor();
  await capture('basics');
  for(const id of ['first','schedule','email','calendar','payments','marketing']){
    await click('[data-topic="'+id+'"]');
    await $('#'+id).waitFor();
    await capture('tip-'+id);
    assert.equal(await $('.pages article:visible').count(),1);
  }
  await p.emulateMedia({media:'print'});
  assert.equal(await $('.pages article:visible').count(),6);
  await p.emulateMedia({media:'screen'});
  await click('.brand');
  await $('#reply').waitFor();
  await checkPrint();
  await click('.opener .primary');
  await capture('queue');
  assert.equal(await $('#counts').textContent(),'3 on hold · 2 to review');
  await click('[data-line="1"]');
  assert.match(await $('.pinned p').textContent(),/Go ahead/);
  await click('#copy');
  assert.match(await $('#copyText').inputValue(),/10:06 — Please swap in the new sponsor logo/);
  await click('#close');
  await click('#reply');
  assert.equal(await $('.stamp').textContent(),'Hold');
  await capture('stock','.verdict');
  await click('#swap');
  assert.equal(await $('.stamp').textContent(),'Review');
  await click('#confirm');
  assert.equal(await $('.stamp').textContent(),'Checked');
  await click('#next');
  assert.equal(await $('.stamp').textContent(),'Hold');
  assert.match(await $('.thread').textContent(),/prices/);
  await click('#reset');
  await click('nav [href="#method"]');
  await capture('method');
  await click('#prompt');
  assert.match(await $('#copyText').inputValue(),/Sunday Miles/);
  await click('#includeNotes');
  assert.doesNotMatch(await $('#copyText').inputValue(),/Sunday Miles/);
  await click('#close');
  await click('#sources');
  assert.equal(JSON.parse(await $('#out').textContent()).length,5);
  const second=await $('#second').textContent();
  assert.equal(JSON.parse(second)[0].requestTime,'10:06');
  await click('#close');
  await click('.mast [href="#kit"]');
  await capture('kit');
  await click('a[href="#martin"]:visible');
  await click('.personal summary');
  await capture('martin','#martin');
  await click('.mast .brand');
  await click('.opener .startOwn');
  await click('#importFirst');
  await $('#paste').fill(second);
  await click('#load');
  await $('#ticket h3').waitFor();
  await capture('pasted');
  await click('#copy');
  assert.match(await $('#copyText').inputValue(),/10:06 — Please swap in the new sponsor logo/);
  await click('#close');
  await click('#reset');
  await click('#yes');
  await $('#empty').waitFor();
  await click('nav [href="library.html#learn"]');
  await $('#learn').waitFor();
  await click('header .wordmark');
  await $('#reply').waitFor();
  await p.goto(lab+'#learn');
  await $('#learn').waitFor();
  await p.goto(lab+'library.html');
  await $('.card').first().waitFor();
  await capture('welcome');
  await checkPrint();
  await click('nav [href="#learn"]');
  await capture('first-lessons');
  for(const job of lessons){
    await click('.pathList [href="lesson.html?shop='+job.id+'"]');
    await $('#guess').waitFor();
    await checkPrint();
    for(const id of ['ask','fix','repair','solo','key','take','continue']){
      assert.ok(await $('#'+id).isHidden(),job.id+' showed '+id+' before an attempt');
    }
    await capture(job.id+'-notes');
    await $('#guess button').nth((job.correct+1)%3).click();
    assert.ok(await $('#guessNext').isHidden());
    await $('#guess button').nth(job.correct).click();
    await click('[data-forward=ask]');
    await capture(job.id+'-ask');
    await click('[data-forward=fix]');
    await $('#fixPick button').nth((job.evidence+1)%3).click();
    assert.ok(await $('#repair').isHidden());
    await $('#fixPick button').nth(job.evidence).click();
    await shown('#fixPick .reason');
    await capture(job.id+'-repair');
    await click('[data-forward=solo]');
    await capture(job.id+'-solo');
    await click('[data-forward=key]');
    await shown('#reminder');
    assert.ok(await $('#key').isHidden());
    await $('#mine').fill('Which note supports your answer?');
    await click('[data-forward=key]');
    assert.ok(await $('#key').isVisible());
    await capture(job.id+'-check');
    await click('#retry');
    await $('#mine').fill('');
    await click('#paper');
    await click('[data-forward=key]');
    await click('.allLessons');
    await $('#learn').waitFor();
  }
  await p.goto(lab+'library.html');
  await click('.hero .browse');
  for(const id of ['orders','oven','offer'])await capture(id,'#'+id+' .chapterMark');
  for(const plan of ['original','earlier','later']){
    await click('[data-plan="'+plan+'"]');
    await capture('reply-'+plan,'.storyOptions');
    await click('#openPlan');
    await $('.b-summary').filter({hasText:plan==='original'?'misses by 2 trays':'Both deadlines fit'}).waitFor();
    assert.equal(await $('[aria-label="First load"]').inputValue(),plan==='earlier'?'04:40':'05:00');
    assert.equal(await $('.b-options [aria-pressed=true]').getAttribute('data-wave'),plan==='later'?'1':'0');
    await capture('worksheet-'+plan);
    await checkPrint();
    await p.goto(lab+'library.html');
  }
  await click('nav a[href="#guides"]');
  const y=await $('.filters').evaluate(topOf);
  for(const filter of ['Tasks','Space','Sites','Dots','All']){
    await click('[data-tool="'+filter+'"]');
    assert.equal(await $('.card').count(),filter==='All'?8:2);
    assert.ok(Math.abs(await $('.filters').evaluate(topOf)-y)<1,'Filter moved');
  }
  await capture('guides','#guides');
  for(const [i,button] of [$('#tryMail'),...await $('.card').all()].entries()){
    await button.click();
    await $('#detail[open]').waitFor();
    await shown('#copy');
    await shown('#checkAnswer');
    assert.equal(await $('#answerKey').isVisible(),false);
    assert.equal(await $('#detailContent').evaluate(e=>e.scrollHeight>0&&e.scrollWidth<=e.clientWidth),true);
    await capture('guide-'+i);
    await click('.message summary');
    await click('#checkAnswer');
    await shown('#checkAnswer');
    await shown('#copy');
    await $('#answerKey').waitFor();
    await capture('key-'+i);
    await p.keyboard.press('Escape');
    await $('#detail').waitFor({state:'hidden'});
    if(i)await p.waitForURL('**/library.html#guides');
  }
  for(const id of ['paint','cake','shirts']){
    await p.goto(lab+'case.html?job='+id);
    await $('#toggle').waitFor();
    await checkPrint();
    for(const key of ['Tab','Enter','Tab','Enter'])await p.keyboard.press(key);
    await shown('#result h3');
    assert.ok(await $('#result h3').evaluate(e=>e===document.activeElement));
    await capture(id+'-decision');
    await p.keyboard.press('Tab');
    await p.keyboard.press('Enter');
    await shown('#toggle');
    await shown('.altered');
    await capture(id+'-change');
  }
  for(const name of ['change','flowers','coffee','pottery','groom']){
    await p.goto(lab+name+'.html');
    await $('#play button').first().waitFor({state:'attached'});
    await capture(name);
    await checkPrint();
    if(name==='change')await $('[data-ch=approval]').selectOption('labor');
    if(name==='flowers')await click('[data-fl=swap]');
    if(name==='coffee')await click('[data-action=es]');
    if(name==='pottery')await $('[data-pt=class]').selectOption('mugs');
    if(name==='groom'){
      await click('[data-view=sheet]');
      const region=$('.gr-sheet [role=region]');
      assert.ok(await region.evaluate(e=>e.scrollWidth<=e.clientWidth),'Clipped appointment notes at '+width);
      await capture('groom-sheet','.gr-sheet');
      await click('[data-view=board]');
      await click('.gr-reply button');
      await click('[data-index="2"]');
      assert.equal(await $('.gr-finish').inputValue(),'Red bow');
    }
    await capture(name+'-changed');
    if(await $('#fresh').count()){
      await $('#fresh button').first().click();
      await shown('#fresh .feedback');
      await capture(name+'-answer');
    }
  }
  await p.goto(reply);
  const row=await $('.cases').evaluate(topOf);
  for(const i of [1,2,0]){
    await click('[data-case="'+i+'"]');
    await click('#reveal');
    assert.ok(Math.abs(await $('.cases').evaluate(topOf)-row)<1,'Shop tabs moved at '+width);
    await capture('customer-'+i,'.cases');
  }
  await p.close();
  console.log('Passed',width,height);
}

try{
  for(const size of sizes)await review(...size);
  assert.deepEqual(errors,[]);
  const rows=shots.filter(f=>f.endsWith('-390.png')).map(phone=>{
    const desktop=phone.replace('-390.png','-1280.png');
    return '<section><h2>'+phone.slice(0,-8)+'</h2>'+[phone,desktop].map(f=>
      '<a href="'+f+'"><img loading="lazy" alt="'+f+'" src="'+f+'"></a>').join('')+'</section>';
  });
  writeFileSync(resolve(out,'index.html'),'<!doctype html><meta name="viewport" content="width=device-width"><title>Workshop review</title>'+
    '<style>body{margin:3%;background:#edeee9;font:16px system-ui;color:#18342b}section{display:grid;grid-template-columns:25% 73%;gap:1em;margin-bottom:2em}h2{grid-column:1/-1}img{width:100%}@media(max-width:660px){section{display:block}}</style>'+
    '<h1>Workshop review</h1><p>Open a picture for full size. Check the wording, controls and visible result of each decision.</p>'+rows.join(''));
  console.log(shots.length+' screenshots ready to inspect in '+out+'/index.html');
}finally{await browser.close()}
