import {mount as bakery} from './bake.mjs';
import {mount as contractor} from './change.mjs';
import {mount as florist} from './flowers.mjs';
const mount=({bake:bakery,change:contractor,flowers:florist})[document.body.dataset.plan];

const promptField=document.querySelector('#packet');
const sample=promptField.value;
for(const button of document.querySelectorAll('[data-records]')){
  button.onclick=()=>{
    const own=button.dataset.records==='own';
    for(const item of document.querySelectorAll('[data-records]'))item.setAttribute('aria-pressed',String(item===button));
    promptField.value=own?document.querySelector('#ownTemplate').content.textContent:sample;
    document.querySelector('#packetLabel').textContent=own?'Replace the brackets in a private draft. Remove names and use only records you can share.':'Instructions and original records';
    document.querySelector('#copyPacket').textContent=own?'Copy blank template':'Copy sample';
    document.querySelector('#copyStatus').textContent='';
  };
}
document.querySelector('#copyPacket').onclick=async()=>{
  const status=document.querySelector('#copyStatus');
  try{
    await navigator.clipboard.writeText(promptField.value);
    status.textContent=document.querySelector('[data-records="own"]').getAttribute('aria-pressed')==='true'?'Copied. Fill in the blanks privately first.':'Copied. Paste into a new chat.';
  }catch{
    promptField.focus();promptField.select();
    status.textContent='Selected. Use Copy on your device.';
  }
};
document.querySelector('#printPlan').onclick=()=>window.print();
mount(document.querySelector('#play'));
