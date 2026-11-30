/* Native dialog and local catalogue search. No analytics, network requests or stored query. */
(()=>{'use strict';
 const dialog=document.getElementById('dlg-legal-finder');
 if(!dialog||typeof dialog.showModal!=='function')return;
 const triggers=[...document.querySelectorAll('[data-dlg-finder-open]')];
 const input=dialog.querySelector('#dlg-finder-input'),filters=[...dialog.querySelectorAll('[data-dlg-filter]')],items=[...dialog.querySelectorAll('.dlg-finder-result')],status=dialog.querySelector('.dlg-finder-status'),empty=dialog.querySelector('.dlg-finder-empty'),scroller=dialog.querySelector('.dlg-finder-scroll');
 if(!input||!status||!empty||!scroller||!filters.length||!items.length)return;
 const english=document.documentElement.lang==='en';
 const normalise=value=>String(value).normalize('NFKC').toLocaleLowerCase().replace(/[\s\p{P}]+/gu,' ').trim();
 const words=items.map(item=>normalise(item.dataset.dlgSearch));
 let category='all',opener=null;
 function update(){
  const query=normalise(input.value).split(' ').filter(Boolean);
  let count=0;
  items.forEach((item,i)=>{const visible=(category==='all'||item.dataset.dlgKind===category)&&query.every(word=>words[i].includes(word));item.hidden=!visible;if(visible)count++;});
  filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.dlgFilter===category)));
  empty.hidden=count!==0;
  status.textContent=english?count+' matching '+(count===1?'result':'results'):'ნაპოვნია '+count+' მიმართულება';
  scroller.scrollTop=0;
 }
 function openFinder(button){if(dialog.open)return;opener=button;input.value='';category='all';update();dialog.showModal();input.focus();}
 triggers.forEach(button=>{button.hidden=false;button.addEventListener('click',()=>openFinder(button));});
 dialog.querySelectorAll('[data-dlg-finder-suggestion]').forEach(button=>button.addEventListener('click',()=>{category='all';input.value=button.dataset.dlgFinderSuggestion;update();input.focus();}));
 document.addEventListener('keydown',event=>{if(!(event.ctrlKey||event.metaKey)||event.altKey||event.shiftKey||event.key.toLowerCase()!=='k'||dialog.open||document.querySelector('dialog[open]')||document.activeElement?.matches('input, textarea, [contenteditable=true]'))return;const trigger=triggers.find(button=>button.getClientRects().length);if(trigger){event.preventDefault();openFinder(trigger);}});
 input.addEventListener('input',update);
 filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.dlgFilter;update();}));
 const close=dialog.querySelector('[data-dlg-finder-close]');
 if(close)close.addEventListener('click',()=>dialog.close());
 // Explicit handling also works when the native search input consumes Escape.
 dialog.addEventListener('keydown',event=>{if(event.key==='Escape'&&dialog.open){event.preventDefault();event.stopPropagation();dialog.close();}},true);
 dialog.addEventListener('cancel',event=>{event.preventDefault();if(dialog.open)dialog.close();});
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
 dialog.addEventListener('close',()=>{input.value='';category='all';update();if(opener&&opener.isConnected)opener.focus();opener=null;});
 update();
})();
/* Accessible disclosure navigation, shared by the legal and technology menus. */
(()=>{'use strict';
 const roots=[...document.querySelectorAll('[data-dlg-advisory-nav],[data-dlg-practice-nav]')];
 if(!roots.length)return;
 const controls=[];
 for(const root of roots){
  const toggle=root.querySelector('[data-dlg-advisory-toggle],[data-dlg-practice-toggle]'),panel=root.querySelector('.dlg-advisory-nav-panel'),main=root.querySelector('.dlg-advisory-nav-root,.dlg-practice-nav-root');
  if(!toggle||!panel||!main)continue;
  toggle.hidden=false;
  const set=(open,focus=false)=>{panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));if(focus)toggle.focus();};
  controls.push({root,set});
  toggle.addEventListener('click',()=>{const open=panel.hidden;controls.forEach(c=>{if(c.root!==root)c.set(false);});set(open);});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();set(false,true);}});
  // Do not collapse an expanded mobile panel on pointerdown or on focus
  // moving to another toggle: it would move the target before click fires.
  const nav=root.closest('nav');
  root.addEventListener('focusout',e=>{if(e.relatedTarget&&!(nav||root).contains(e.relatedTarget))set(false);});
  root.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
  const route=location.pathname.replace(/^\/en(?=\/)/,'');
  const section=root.hasAttribute('data-dlg-practice-nav')?'/services/':'/advisory/';
  if(route.startsWith(section))main.setAttribute('aria-current','page');
 }
 document.addEventListener('click',e=>{controls.forEach(c=>{if(!c.root.contains(e.target))c.set(false);});});
 const closeAll=()=>controls.forEach(c=>c.set(false));
 const menu=document.querySelector('.menu-btn,[data-menu-toggle]');
 if(menu)new MutationObserver(()=>{if(menu.getAttribute('aria-expanded')!=='true')closeAll();}).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});
 window.matchMedia('(max-width:1100px)').addEventListener('change',closeAll);
})();
