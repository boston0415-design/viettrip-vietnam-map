/* Mobile map sheets use three-step handles and the non-interactive header area.
   Body taps, controls and native reading scroll stay independent. Desktop is unchanged. */
(()=>{
 'use strict';
 const stages=['compact','middle','full'],names={compact:'간단 보기',middle:'중간 보기',full:'전체 보기'};
 const byId=id=>document.getElementById(id);
 const enabled=()=>window.matchMedia('(max-width:900px)').matches;
 const index=stage=>Math.max(0,stages.indexOf(stage));
 const clampStage=n=>stages[Math.max(0,Math.min(stages.length-1,n))];
 let detailKey='',businessKind='',nearbyKind='';
 const handles=new Map();
 function label(panel,kind){
  const stage=panel.dataset.mobileSheetStage||'middle',button=handles.get(panel)?.button;
  if(!button)return;
  const text=stage==='compact'?'펼치기':stage==='middle'?'전체 보기':'접기';
  button.textContent='';const bar=document.createElement('span');bar.className='mobileSheetBar';bar.setAttribute('aria-hidden','true');
  const copy=document.createElement('span');copy.className='mobileSheetGripLabel';copy.textContent=text;button.append(bar,copy);
  button.setAttribute('aria-label',kind+' '+names[stage]+' · '+text);
  button.setAttribute('aria-expanded',String(stage!=='compact'));
  if(panel.id==='businessSide'){
   const focus=byId('detailMapFocusBtn');
   if(focus){focus.textContent=stage==='compact'?'상세 보기':'지도 크게';focus.setAttribute('aria-label',stage==='compact'?'업소 상세 펼치기':'업소 상세 접고 지도 크게 보기');}
  }
 }
 function clearDrag(panel){
  panel.classList.remove('mobileSheetDragging');
  panel.style.removeProperty('--mobile-sheet-drag-height');
 }
 function set(panel,stage,kind,{notify=true}={}){
  if(!panel||!enabled()||!stages.includes(stage))return false;
  clearDrag(panel);
  const was=panel.dataset.mobileSheetStage;
  panel.dataset.mobileSheetStage=stage;
  if(panel.id==='businessSide'){
   // Old freely resized inline height must never override a staged panel.
   panel.classList.remove('menuSized','menuDragging','menuSettling');panel.style.removeProperty('--menu-height');
   if(stage==='compact'&&panel.dataset.mobileSheetKind==='list')panel.scrollTop=0;
   if(stage==='compact'&&panel.querySelector('.detailScroll')?.contains(document.activeElement))handles.get(panel)?.button.focus({preventScroll:true});
  }
  if(panel.id==='chatDock'&&stage==='compact'&&byId('chatContent')?.contains(document.activeElement))handles.get(panel)?.button.focus({preventScroll:true});
  label(panel,kind);
  if(notify&&was!==stage)document.dispatchEvent(new Event('mobile-sheet-change'));
  return true;
 }
 function available(panel){
  if(panel.id==='businessSide')return document.querySelector('.content')?.getBoundingClientRect().height||innerHeight;
  if(panel.id==='nearbyResults')return document.querySelector('.mapwrap')?.getBoundingClientRect().height||innerHeight;
  const v=window.visualViewport,nav=byId('mapBottomNav')?.getBoundingClientRect().height||62,header=document.querySelector('.top')?.getBoundingClientRect().height||64;
  return Math.max(80,(v?.height||innerHeight)-header-nav);
 }
 function attach(panel,kind,change){
  if(!panel)return null;
  if(handles.has(panel))return handles.get(panel).button;
  const button=document.createElement('button');button.type='button';button.className='mobileSheetGrip';button.setAttribute('data-no-sheet-drag','');button.title='위아래로 끌어 3단계 조절 · 누르면 다음 단계';
  button.setAttribute('aria-controls',panel.id==='businessSide'?'detail list':panel.id==='chatDock'?'chatContent':'nearbyResultsBody');
  panel.prepend(button);
  let gesture=null,suppressClick=false,suppressUntil=0;
  const step=delta=>change(clampStage(index(panel.dataset.mobileSheetStage||'middle')+delta));
  const cycle=()=>change(stages[(index(panel.dataset.mobileSheetStage||'middle')+1)%stages.length]);
  // Delegate to the live header: detail headers can be replaced on each render.
  // Blank space, title and grip resize; controls keep their own actions.
  const headerSelector=panel.id==='businessSide'?'.mobileSideHead,.detailHeader':panel.id==='chatDock'?'.chatHead':'.nearbyResultsHead';
  const controlSelector='button,a,input,select,textarea,label,summary,[contenteditable],[role="button"],[role="link"],[role="tab"],[role="checkbox"],[data-no-sheet-drag]';
  function surface(target){
   if(!target?.closest)return null;
   if(target.closest('.mobileSheetGrip')===button)return button;
   const header=target.closest(headerSelector);
   if(!header||!panel.contains(header)||target.closest(controlSelector))return null;
   return header;
  }
  function active(){return enabled()&&!!panel.dataset.mobileSheetStage;}
  panel.addEventListener('pointerdown',event=>{
   if(!active()||event.button!==0||event.isPrimary===false||gesture)return;
   suppressClick=false;
   const target=surface(event.target);if(!target)return;
   gesture={id:event.pointerId,start:event.clientY,height:panel.getBoundingClientRect().height,dragged:false,target};
   try{target.setPointerCapture(event.pointerId);}catch{}
  });
  panel.addEventListener('pointermove',event=>{
   if(!gesture||event.pointerId!==gesture.id)return;
   const delta=gesture.start-event.clientY;
   if(!gesture.dragged&&Math.abs(delta)<10)return;
   gesture.dragged=true;panel.classList.add('mobileSheetDragging');
   const min=panel.id==='businessSide'&&panel.dataset.mobileSheetKind==='detail'?128:64,max=Math.max(min,available(panel)-12);
   panel.style.setProperty('--mobile-sheet-drag-height',Math.round(Math.max(min,Math.min(max,gesture.height+delta)))+'px');
   if(event.cancelable)event.preventDefault();
  });
  function finish(event,cancel=false){
   if(!gesture||event.pointerId!==gesture.id)return;
   const old=gesture;gesture=null;clearDrag(panel);
   try{if(old.target.hasPointerCapture(event.pointerId))old.target.releasePointerCapture(event.pointerId);}catch{}
   if(old.dragged){suppressClick=true;suppressUntil=Date.now()+360;
    const delta=old.start-event.clientY;
    if(!cancel&&Math.abs(delta)>=24)step(delta>0?1:-1);
   }
  }
  panel.addEventListener('pointerup',finish);
  panel.addEventListener('pointercancel',event=>finish(event,true));
  panel.addEventListener('lostpointercapture',event=>{if(event.target===gesture?.target)finish(event,true);});
  panel.addEventListener('click',event=>{
   if(!active()||!surface(event.target))return;
   if(suppressClick&&event.detail!==0&&Date.now()<suppressUntil){event.preventDefault();suppressClick=false;return;}
   suppressClick=false;cycle();
  });
  button.addEventListener('keydown',event=>{
   if(!enabled())return;
   if(event.key==='ArrowUp'||event.key==='ArrowDown'){event.preventDefault();step(event.key==='ArrowUp'?1:-1);}
   if(event.key==='Home'||event.key==='End'){event.preventDefault();change(event.key==='Home'?'compact':'full');}
  });
  const cancel=()=>{const old=gesture;gesture=null;suppressClick=false;clearDrag(panel);try{if(old?.target.hasPointerCapture(old.id))old.target.releasePointerCapture(old.id);}catch{}};
  handles.set(panel,{button,cancel});label(panel,kind);return button;
 }
 function businessStage(stage){
  const p=byId('businessSide');if(!p?.classList.contains('mobileOpen'))return false;
  return set(p,stage,p.dataset.mobileSheetKind==='detail'?'업소 상세':'업소 목록');
 }
 function syncBusiness(kind,id='',force=false){
  const p=byId('businessSide');if(!p||!enabled())return false;
  attach(p,'업소 목록',businessStage);
  const changed=businessKind!==kind||(kind==='detail'&&detailKey!==String(id));
  businessKind=kind;detailKey=kind==='detail'?String(id):'';
  p.dataset.mobileSheetKind=kind;
  if(changed||force||!p.dataset.mobileSheetStage)return businessStage(kind==='detail'?'compact':'middle');
  label(p,kind==='detail'?'업소 상세':'업소 목록');return true;
 }
 function closeBusiness(){
  const p=byId('businessSide');businessKind='';detailKey='';
  if(p){handles.get(p)?.cancel();delete p.dataset.mobileSheetStage;delete p.dataset.mobileSheetKind;}
 }
 function toggleBusinessDetail(){
  const p=byId('businessSide');
  if(!enabled()||!p?.classList.contains('mobileOpen')||p.dataset.mobileSheetKind!=='detail')return false;
  const next=p.dataset.mobileSheetStage==='compact'?'middle':'compact';
  businessStage(next);
  if(next==='compact'&&typeof positionSelectedPlaceInView==='function')positionSelectedPlaceInView();
  return true;
 }
 function chatStage(stage){return set(byId('chatDock'),stage,'채팅·AI 질문');}
 function openChat(){
  const p=byId('chatDock');if(!p||!enabled())return;
  attach(p,'채팅·AI 질문',chatStage);chatStage('middle');
 }
 function closeChat(){
  const p=byId('chatDock');if(p){handles.get(p)?.cancel();delete p.dataset.mobileSheetStage;}
 }
 function nearbyStage(stage){
  const p=byId('nearbyResults');if(!p||p.hidden||!enabled())return false;
  set(p,stage,'주변 업소');
  // Keep the existing nearby collapse state and hidden semantics synchronized.
  window.MapUX?.setMobileNearbyStage?.(stage);
  return true;
 }
 function syncNearby(mode){
  const p=byId('nearbyResults');if(!p||!enabled())return;
  if(p.hidden||mode==='closed'){handles.get(p)?.cancel();delete p.dataset.mobileSheetStage;nearbyKind='';return;}
  attach(p,'주변 업소',nearbyStage);
  const stage=mode==='collapsed'?'compact':nearbyKind!==mode||!p.dataset.mobileSheetStage||p.dataset.mobileSheetStage==='compact'?'middle':p.dataset.mobileSheetStage;
  nearbyKind=mode;set(p,stage,'주변 업소');
 }
 function collapseActive(){
  if(!enabled())return false;
  const chat=byId('chatDock'),side=byId('businessSide'),nearby=byId('nearbyResults');
  if(document.body.classList.contains('chatExpanded')&&chat?.dataset.mobileSheetStage!=='compact'){chatStage('compact');return true;}
  if(side?.classList.contains('mobileOpen')&&side.dataset.mobileSheetStage&&side.dataset.mobileSheetStage!=='compact'){businessStage('compact');return true;}
  if(nearby&&!nearby.hidden&&nearby.dataset.mobileSheetStage&&nearby.dataset.mobileSheetStage!=='compact'){nearbyStage('compact');return true;}
  return false;
 }
 function mapView(){
  if(!enabled())return false;
  const chat=byId('chatDock'),side=byId('businessSide');
  return document.body.classList.contains('chatExpanded')?chat?.dataset.mobileSheetStage==='compact':side?.classList.contains('mobileOpen')&&side.dataset.mobileSheetStage==='compact';
 }
 function fit(){
  for(const [panel,record] of handles){record.cancel();if(!enabled()){delete panel.dataset.mobileSheetStage;delete panel.dataset.mobileSheetKind;}}
  const v=window.visualViewport;
  document.documentElement.style.setProperty('--mobile-keyboard-inset',Math.max(0,innerHeight-((v?.height||innerHeight)+(v?.offsetTop||0)))+'px');
  if(enabled()){
   const side=byId('businessSide');if(side?.classList.contains('mobileOpen')&&!side.dataset.mobileSheetStage){
    const detail=byId('detail'),isDetail=detail?.classList.contains('show');
    syncBusiness(isDetail?'detail':'list',isDetail?detail.querySelector('h2')?.textContent:'');
   }
   if(document.body.classList.contains('chatExpanded')&&!byId('chatDock')?.dataset.mobileSheetStage)openChat();
  }
 }
 function init(){
  const p=byId('businessSide'),chat=byId('chatDock');
  attach(p,'업소 목록',businessStage);attach(chat,'채팅·AI 질문',chatStage);
  // When a compact list's nearby tool is requested, reveal its controls first.
  document.addEventListener('click',event=>{
   if(enabled()&&event.target.closest?.('#compactNearby,#mobileFilterToggle')&&p?.dataset.mobileSheetStage==='compact')businessStage('middle');
  },true);
  chat?.addEventListener('focusin',event=>{if(enabled()&&event.target.matches('textarea,input')&&chat.dataset.mobileSheetStage!=='full')chatStage('full');});
  window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);
  window.addEventListener('blur',()=>{for(const r of handles.values())r.cancel();});
  window.addEventListener('pagehide',()=>{for(const r of handles.values())r.cancel();});
  fit();
 }
 window.MobileSheets={enabled,syncBusiness,closeBusiness,businessStage,toggleBusinessDetail,openChat,closeChat,chatStage,syncNearby,nearbyStage,collapseActive,mapView};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();