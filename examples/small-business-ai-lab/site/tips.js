(() => {
  const links=[...document.querySelectorAll('[data-topic]')];
  const pages=[...document.querySelectorAll('.pages article')];
  const menu=document.querySelector('#topics');
  let active=pages[0];
  const show=(focus=false)=>{
    const target=pages.find(p=>'#'+p.id===location.hash);
    if(target)active=target;
    for(const p of pages)p.hidden=p!==active;
    for(const a of links){
      if(a.dataset.topic===active.id)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    if(target){
      if(focus)target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    }else if(location.hash==='#topics'){
      const activeLink=links.find(a=>a.hasAttribute('aria-current'));
      if(focus)activeLink.focus({preventScroll:true});
      menu.scrollIntoView({block:'start'});
      if(focus)activeLink.scrollIntoView({block:'nearest'});
    }else if(location.hash==='#access')document.querySelector('#access').scrollIntoView({block:'start'});
  };
  window.addEventListener('hashchange',()=>show(true));
  document.addEventListener('click',e=>{
    if(e.target.closest('a')?.hash===location.hash&&location.hash)show(true);
  });
  const print=document.querySelector('#printGuide');
  print.hidden=false;
  print.onclick=()=>window.print();
  for(const btn of document.querySelectorAll('[data-copy]')){
    btn.hidden=false;
    btn.onclick=async()=>{
      const el=document.getElementById(btn.dataset.copy);
      const status=btn.nextElementSibling;
      try{await navigator.clipboard.writeText(el.textContent);status.textContent='Copied.'}
      catch{
        const selection=getSelection(),range=document.createRange();
        range.selectNodeContents(el);selection.removeAllRanges();selection.addRange(range);
        status.textContent='Text selected. Choose Copy.';
      }
    };
  }
  show();
})();
