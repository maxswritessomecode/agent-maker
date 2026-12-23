const pages={
  coffee:()=>import('./coffee.mjs'),
  pottery:()=>import('./pottery.mjs'),
  groom:()=>import('./groom.mjs')
};
const session = document.body.dataset.session;
const play=document.getElementById('workbench');
const $=selector=>document.querySelector(selector);

for (const step of document.querySelectorAll('.studentStep')){
  const field=step.querySelector('textarea');
  const feedback=step.querySelector('[role=status]');
  step.querySelector('button').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(field.value);
      feedback.textContent='Copied. Paste into ChatGPT.';
    } catch {
      field.focus();field.select();
      feedback.textContent='Selected. Use Copy on your device.';
    }
  };
}
const answers=document.querySelectorAll('#fresh button');
for(const button of answers){
  button.onclick=()=>{
    for(const choice of answers)choice.setAttribute('aria-pressed',String(choice===button));
    const right=button.dataset.answer==='true';
    $('#fresh .answer').textContent=right?'That’s right.':'Take another look at the rule.';
    const feedback=$('#fresh .feedback');
    feedback.hidden=false;
    if(feedback.getBoundingClientRect().bottom>innerHeight)feedback.scrollIntoView({block:'nearest'});
  };
}
let expanded=[];
let wasHidden=true;
window.addEventListener('beforeprint',()=>{
  expanded=[...document.querySelectorAll('.studentStep:not([open]),.answerKey:not([open])')];
  for(const el of expanded)el.open=true;
  wasHidden=$('#fresh .feedback').hidden;
  $('#fresh .feedback').hidden=false;
});
window.addEventListener('afterprint',()=>{
  for(const el of expanded)el.open=false;
  $('#fresh .feedback').hidden=wasHidden;
});
$('#printClass').onclick=()=>window.print();
pages[session]().then(({mount})=>mount(play)).catch(()=>{
  play.textContent='The demo could not open. Reload or use the lesson below.';
});
