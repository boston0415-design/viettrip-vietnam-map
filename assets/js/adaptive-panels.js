/* Shared scroll direction for secondary controls, without moving the close button or composer. */
(()=>{
 'use strict';
 const by=id=>document.getElementById(id);
 function directional(scroller,change,{active=()=>true,protectedFocus=()=>false,layoutChanges=false,userDriven=false}={}){
  if(!scroller)return()=>{};
  let previous=scroller.scrollTop,travel=0,sign=0,blockedUntil=0,lastInput=-Infinity;
  function reset(){previous=scroller.scrollTop;travel=0;sign=0;blockedUntil=0;change(false);}
  function apply(value){travel=0;if(change(value)&&layoutChanges)blockedUntil=performance.now()+190;}
  function scroll(){
   const pos=scroller.scrollTop,delta=pos-previous;previous=pos;
   if(!active()){travel=0;return;}
   if(performance.now()<blockedUntil||userDriven&&performance.now()-lastInput>1400)return;
   if(pos<2){apply(false);return;}
   if(Math.abs(delta)<1)return;
   const next=delta>0?1:-1;if(next!==sign){sign=next;travel=0;}travel+=Math.abs(delta);
   if(travel>=8){if(next<0||!protectedFocus())apply(next>0);}
  }
  // A real subsequent wheel/touch/key gesture can reverse immediately, even during animation.
  const input=()=>{blockedUntil=0;lastInput=performance.now()};
  scroller.addEventListener('wheel',input,{passive:true});
  scroller.addEventListener('touchstart',input,{passive:true});
  scroller.addEventListener('touchmove',input,{passive:true});
  scroller.addEventListener('pointerdown',e=>{if(e.target===scroller)input()},{passive:true});
  scroller.addEventListener('keydown',input);
  scroller.addEventListener('scroll',scroll,{passive:true});
  return reset;
 }
 const dock=by('chatDock'),people=by('peopleChat'),ai=by('aiChat'),chatMessages=by('chatMessages'),aiScroll=by('aiMapScroll'),aiPanel=by('aiMapPanel');
 if(dock&&people&&ai&&chatMessages&&aiScroll&&aiPanel){
  function wrap(id,parent,before,nodes){
   const section=document.createElement('div');section.id=id;section.className='adaptivePanelInfo';section.dataset.collapsed='false';
   const inner=document.createElement('div');inner.className='adaptivePanelInfoInner';section.append(inner);parent.insertBefore(section,before);
   for(const node of nodes)if(node)inner.append(node);
   return section;
  }
  const peopleInfo=wrap('peoplePanelInfo',people,chatMessages,[people.querySelector('.chatNotice'),people.querySelector('.chatConnection'),by('chatOlder')]);
  const aiInfo=wrap('aiPanelInfo',aiPanel,aiScroll,[ai.querySelector('.chatNotice'),aiPanel.querySelector('.aiPanelHead')]);
  const toggle=document.createElement('button');toggle.type='button';toggle.className='adaptiveInfoToggle';toggle.id='chatInfoReveal';toggle.hidden=true;toggle.textContent='정보 보기';dock.querySelector('.chatHead').insertBefore(toggle,by('chatFold'));
  const isOpen=()=>document.body.classList.contains('chatExpanded')&&dock.dataset.mobileSheetStage!=='compact';
  const selected=()=>!ai.hidden?aiInfo:peopleInfo;
  function syncToggle(){const info=selected();toggle.hidden=!isOpen()||info.dataset.collapsed!=='true';toggle.textContent=info===aiInfo?'답변 메뉴':'정보 보기';toggle.setAttribute('aria-controls',info.id);toggle.setAttribute('aria-expanded',String(info.dataset.collapsed!=='true'));}
  function change(info,hidden){
   if(info.dataset.collapsed===String(hidden))return false;
   if(hidden&&info.contains(document.activeElement))return false;
   info.dataset.collapsed=String(hidden);info.inert=hidden;info.setAttribute('aria-hidden',String(hidden));syncToggle();return true;
  }
  const resetPeople=directional(chatMessages,v=>change(peopleInfo,v),{active:()=>isOpen()&&!people.hidden,protectedFocus:()=>peopleInfo.contains(document.activeElement),layoutChanges:true,userDriven:true});
  const resetAI=directional(aiScroll,v=>change(aiInfo,v),{active:()=>isOpen()&&!ai.hidden&&!aiPanel.hidden,protectedFocus:()=>aiInfo.contains(document.activeElement),layoutChanges:true,userDriven:true});
  toggle.onclick=()=>{const info=selected();if(info===aiInfo)resetAI();else resetPeople();const first=info.querySelector('button:not([hidden])');if(first&&first.getClientRects().length)first.focus({preventScroll:true});else by('chatToggle')?.focus({preventScroll:true});};
  // Keep actual status/error/notification controls reachable and don't hide on mode changes.
  let lastMode='',lastOpen=false;
  function sync(){const visible=isOpen(),mode=ai.hidden?'people':'ai';if(mode!==lastMode||visible!==lastOpen){lastMode=mode;lastOpen=visible;resetPeople();resetAI();}syncToggle();}
  const observer=new MutationObserver(sync);observer.observe(document.body,{attributes:true,attributeFilter:['class']});observer.observe(ai,{attributes:true,attributeFilter:['hidden']});observer.observe(dock,{attributes:true,attributeFilter:['data-mobile-sheet-stage']});
  const retry=by('chatRetry');if(retry)new MutationObserver(()=>{if(!retry.hidden)resetPeople();}).observe(retry,{attributes:true,attributeFilter:['hidden']});
  // Privacy and share actions are restored at the start of every new answer.
  const title=by('aiMapTitle');if(title)new MutationObserver(resetAI).observe(title,{childList:true,characterData:true,subtree:true});
  sync();
 }
 const side=by('businessSide'),filters=side?.querySelector('.browseQuickFilters');
 if(side&&filters){
  const measure=()=>{const h=filters.getBoundingClientRect().height;if(h>0)filters.style.setProperty('--adaptive-filter-height',Math.ceil(h)+'px');};
  const change=hidden=>{if(filters.dataset.collapsed===String(hidden))return false;filters.dataset.collapsed=String(hidden);return true;};
  const reset=directional(side,change,{active:()=>!side.querySelector('#detail.show')&&side.dataset.mobileSheetStage!=='compact',protectedFocus:()=>filters.contains(document.activeElement)});
  filters.addEventListener('focusin',reset);filters.addEventListener('change',reset);measure();reset();
  new ResizeObserver(measure).observe(filters);
  let detailMode=side.dataset.detail,stage=side.dataset.mobileSheetStage;
  new MutationObserver(()=>{if(detailMode!==side.dataset.detail||stage!==side.dataset.mobileSheetStage){detailMode=side.dataset.detail;stage=side.dataset.mobileSheetStage;reset();measure();}}).observe(side,{attributes:true,attributeFilter:['data-detail','data-mobile-sheet-stage']});
 }
})();
