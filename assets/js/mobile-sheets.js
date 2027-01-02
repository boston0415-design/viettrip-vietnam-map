/* Mobile sheets snap one stage at a time. A vertical drag over a venue
   can cross from reading the detail to folding it without lifting a finger. */
(()=>{
 'use strict';
 const stages=['compact','middle','full'],names={compact:'간단 보기',middle:'중간 보기',full:'전체 보기'};
 const byId=id=>document.getElementById(id);
 const enabled=()=>window.matchMedia('(max-width:900px)').matches;
 const index=stage=>Math.max(0,stages.indexOf(stage));
 const clampStage=n=>stages[Math.max(0,Math.min(stages.length-1,n))];
 let detailKey='',businessKind='',nearbyKind='';
 const handles=new Map();
 // Keep the actual pressed row alive through pointerup/touchend AND the
 // compatibility click. A delayed API result can otherwise remove the target.
 const waiting=new Map();
 let contact=null,releaseTimer;
 function release(){
  clearTimeout(releaseTimer);contact=null;
  const work=[...waiting];waiting.clear();
  for(const [root,run] of work)if(root.isConnected)run();
 }
 function track(e){
  if(e.type==='pointerdown'&&(e.button!==0||e.isPrimary===false))return;
  const root=e.target?.closest?.('#businessSide #list,#businessSide #detail');
  if(contact&&contact!==root)release();
  if(!root)return;
  clearTimeout(releaseTimer);contact=root;
 }
 function after(ms){
  if(!contact)return;
  clearTimeout(releaseTimer);releaseTimer=setTimeout(release,ms);
 }
 function deferUpdate(root,run){
  if(!root||contact!==root)return false;
  waiting.set(root,run);return true;
 }
 for(const type of ['pointerdown','touchstart'])window.addEventListener(type,track,{capture:true,passive:true});
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>{
  if(e.pointerType!=='touch')after(0);
  else if(!('ontouchstart' in window))after(e.type==='pointerup'?360:0);
 },true);
 for(const type of ['touchend','touchcancel'])window.addEventListener(type,e=>{
  if(!e.touches.length)after(type==='touchend'?360:0);
 },true);
 window.addEventListener('click',()=>after(0),true);
 for(const type of ['blur','pagehide'])window.addEventListener(type,release);
 function detailIdentity(panel,selected,place){
  return selected||(place?.michelinId?'michelin:'+place.michelinId:place?.placeId)||panel?.querySelector('h2')?.textContent||'';
 }
 function label(panel,kind){
  const stage=panel.dataset.mobileSheetStage||'middle',button=handles.get(panel)?.button;
  if(!button)return;
  const text=stage==='compact'?'펼치기':stage==='middle'?'전체 보기':'접기';
  const nextLabel=kind+' '+names[stage]+' · '+text;
  if(button.getAttribute('aria-label')!==nextLabel){
   button.textContent='';const bar=document.createElement('span');bar.className='mobileSheetBar';bar.setAttribute('aria-hidden','true');
   const copy=document.createElement('span');copy.className='mobileSheetGripLabel';copy.textContent=text;button.append(bar,copy);
   button.setAttribute('aria-label',nextLabel);
  }
  button.setAttribute('aria-expanded',String(stage!=='compact'));
  if(panel.id==='businessSide'&&enabled()){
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
  let gesture=null,suppressUntil=0;
  const inertia=()=>handles.get(panel)?.inertia;
  const stopScroll=()=>inertia()?.stopMomentum();
  function discard(){
   const g=gesture;gesture=null;
   if(g?.frame!=null)cancelAnimationFrame(g.frame);
   if(g?.kind==='pointer'&&panel.hasPointerCapture?.(g.id))panel.releasePointerCapture(g.id);
   clearDrag(panel);
  }
  const step=delta=>change(clampStage(index(panel.dataset.mobileSheetStage||'middle')+delta));
  const cycle=()=>change(stages[(index(panel.dataset.mobileSheetStage||'middle')+1)%stages.length]);
  const headerSelector=panel.id==='businessSide'?'.mobileSideHead,.detailHeader':panel.id==='chatDock'?'.chatHead':'.nearbyResultsHead';
  const controlSelector='button,a,input,select,textarea,label,summary,[contenteditable],[role="button"],[role="link"],[role="tab"],[role="checkbox"],[data-no-sheet-drag]';
  const editor='input,select,textarea,[contenteditable]:not([contenteditable="false"]),[data-native-input],video,audio,iframe';
  const rails='.googlePhotoGrid,.placePhotos,.reviewPhotos,.communityReviewPhotos,.micPhotos,.micPhotoStrip';
  function header(target){return target?.closest?.('.mobileSheetGrip,'+headerSelector+',.detailQuickActions,.chatTabs,.browseQuickFilters');}
  function surface(target){
   if(target?.closest?.('.mobileSheetGrip')===button)return button;
   if(!target?.closest||target.closest(controlSelector))return null;
   const h=target.closest(headerSelector);
   if(h)return h;
   if(panel.dataset.mobileSheetKind==='detail'&&panel.dataset.mobileSheetStage==='compact'){
    return target.closest('#detail.show .detailSummary,#detail.show .placeTrip,#detail.show .detailScroll')||
     (target.matches('#detail.show')?target:null);
   }
   return null;
  }
  function active(){return enabled()&&!!panel.dataset.mobileSheetStage;}
  function scrollParent(target){
   for(let node=target;node&&panel.contains(node);node=node.parentElement){
    if(node.scrollHeight>node.clientHeight+2&&/auto|scroll/.test(getComputedStyle(node).overflowY))return node;
   }
   return null;
  }
  function begin(target,x,y,id,kind){
   if(!active()||gesture||!target?.closest)return;
   suppressUntil=0;stopScroll();
   if(target.closest(editor))return;
   const detail=panel.id==='businessSide'&&panel.dataset.mobileSheetKind==='detail';
   if(!detail&&target.closest(rails))return;
   const scroller=detail?target.closest('.detailScroll'):scrollParent(target);
   if(kind==='pointer'&&scroller&&scroller.offsetWidth>scroller.clientWidth+2&&
      x>=scroller.getBoundingClientRect().left+scroller.clientWidth)return;
   gesture={id,kind,x,y,detail,stage:index(panel.dataset.mobileSheetStage),target,
    height:panel.getBoundingClientRect().height,header:!!header(target),scroller,locked:'',
    startScroll:Math.max(0,scroller?.scrollTop||0),lastTime:performance.now(),speed:0,resize:0};
  }
  function paint(g,delta){
   g.resize=delta;
   if(g.frame!=null)return;
   g.frame=requestAnimationFrame(()=>{
    if(gesture!==g)return;
    g.frame=null;
    if(!g.resize){clearDrag(panel);return;}
    const value=Math.round(Math.max(g.min,Math.min(g.max,g.height+g.resize)));
    panel.classList.add('mobileSheetDragging');
    panel.style.setProperty('--mobile-sheet-drag-height',value+'px');
   });
  }
  function move(x,y,id,kind,event){
   const g=gesture;if(!g||g.id!==id||g.kind!==kind||g.locked==='native')return;
   const delta=g.y-y,dx=g.x-x;
   if(!g.locked){
    // Allow small finger wobble on a control without consuming a tap.
    const slop=g.kind==='touch'&&g.target.closest(controlSelector+',.card,.detailSummary,.placeTrip')?12:7;
    if(Math.max(Math.abs(delta),Math.abs(dx))<slop)return;
    if(Math.abs(dx)>=Math.abs(delta)){g.locked='native';return;}
    if(g.detail){
     // Resolve vertical motion here, including drags starting on image links.
     g.locked='detail';
    }else{
     const atTop=!g.scroller||g.scroller.scrollTop<=1;
     if(g.header||(atTop&&(delta>0?g.stage<2:g.stage>0)))g.locked='resize';
     else{g.locked='native';return;}
    }
    g.min=g.detail?128:64;g.max=Math.max(g.min,available(panel)-12);
    if(kind==='pointer')try{panel.setPointerCapture?.(id);}catch{}
   }
   if(event.cancelable)event.preventDefault();
   if(!g.detail){paint(g,delta);return;}
   g.lastY=y;
   let resize=delta;
   if(g.scroller&&!g.header&&(g.stage===2||delta<0)){
    // Distance already used to read back to the top must not count towards a fold.
    const node=g.scroller,now=performance.now(),offset=g.startScroll+delta;
    const before=node.scrollTop,top=Math.max(0,Math.min(offset,node.scrollHeight-node.clientHeight));
    if(before!==top)node.scrollTop=top;
    g.speed=(top-before)/Math.max(8,now-g.lastTime);g.lastTime=now;
    resize=Math.min(0,offset);
   }
   if(g.stage===0&&resize<0||g.stage===2&&resize>0)resize=0;
   if(resize||g.resize)paint(g,resize);
  }
  function finish(y,id,kind,cancel=false,event){
   const g=gesture;if(!g||g.id!==id||g.kind!==kind)return;
   // Fast releases sometimes report a final coordinate beyond the last move.
   if(!cancel&&g.locked==='detail'&&Number.isFinite(y)&&y!==g.lastY){
    move(g.x,y,id,kind,event||{cancelable:false});
   }
   discard();
   if(g.locked!=='resize'&&g.locked!=='detail')return;
   suppressUntil=Date.now()+450;
   if(event?.cancelable)event.preventDefault();
   if(cancel)return;
   const delta=g.detail?g.resize:g.y-y;
   if(Math.abs(delta)>=22)step(delta>0?1:-1);
   else if(!delta&&g.detail&&g.scroller&&kind==='touch'&&performance.now()-g.lastTime<100){
    // Momentum scrolls text only. A fling cannot fold the sheet by itself.
    inertia()?.coast(g.scroller,g.speed);
   }
  }
  panel.addEventListener('touchstart',e=>{
   if(e.touches.length!==1){discard();stopScroll();return;}
   const t=e.changedTouches[0];begin(e.target,t.clientX,t.clientY,t.identifier,'touch');
  },{passive:true});
  panel.addEventListener('touchmove',e=>{
   if(e.touches.length!==1){discard();return;}
   if(gesture?.kind!=='touch')return;
   const t=Array.from(e.changedTouches).find(t=>t.identifier===gesture.id);
   if(t)move(t.clientX,t.clientY,t.identifier,'touch',e);
  },{passive:false});
  panel.addEventListener('touchend',e=>{
   if(gesture?.kind!=='touch')return;
   const t=Array.from(e.changedTouches).find(t=>t.identifier===gesture.id);
   if(t)finish(t.clientY,t.identifier,'touch',false,e);
  },{passive:false});
  panel.addEventListener('touchcancel',()=>{if(gesture?.kind==='touch')discard();});
  panel.addEventListener('wheel',stopScroll,{passive:true});
  panel.addEventListener('dragstart',e=>{if(gesture?.detail)e.preventDefault();});
  panel.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&e.button===0&&e.isPrimary!==false)begin(e.target,e.clientX,e.clientY,e.pointerId,'pointer');});
  window.addEventListener('pointermove',e=>move(e.clientX,e.clientY,e.pointerId,'pointer',e));
  window.addEventListener('pointerup',e=>finish(e.clientY,e.pointerId,'pointer'));
  window.addEventListener('pointercancel',e=>finish(e.clientY,e.pointerId,'pointer',true));
  // The photo viewer listens on document capture. Stop the compatibility click first.
  window.addEventListener('click',e=>{
   if(e.detail!==0&&Date.now()<suppressUntil&&panel.contains(e.target)){
    e.preventDefault();e.stopImmediatePropagation();suppressUntil=0;
   }
  },true);
  panel.addEventListener('click',e=>{if(active()&&surface(e.target))cycle();});
  button.addEventListener('keydown',event=>{
   if(!enabled())return;
   if(event.key==='ArrowUp'||event.key==='ArrowDown'){event.preventDefault();step(event.key==='ArrowUp'?1:-1);}
   if(event.key==='Home'||event.key==='End'){event.preventDefault();change(event.key==='Home'?'compact':'full');}
  });
  const cancel=()=>{stopScroll();discard();suppressUntil=0;};
  handles.set(panel,{button,cancel,inertia:window.BodySheetDrag?.createMomentum?.(panel)});label(panel,kind);return button;
 }
 function businessStage(stage){
  const p=byId('businessSide');if(!p?.classList.contains('mobileOpen'))return false;
  return set(p,stage,p.dataset.mobileSheetKind==='detail'?'업소 상세':'업소 목록');
 }
 function syncBusiness(kind,id='',force=false){
  const p=byId('businessSide');if(!p||!enabled())return false;
  attach(p,'업소 목록',businessStage);
  const changed=businessKind!==kind||(kind==='detail'&&detailKey!==String(id));
  if(changed||force)handles.get(p)?.cancel();
  businessKind=kind;detailKey=kind==='detail'?String(id):'';
  p.dataset.mobileSheetKind=kind;
  if(changed||force||!p.dataset.mobileSheetStage){
   // A resize or a map redraw can open the mobile panel before the resize
   // listener runs. Pick the initial height here, then preserve manual drags.
   if(kind==='list')return businessStage('middle');
   return businessStage(window.BusinessShare?.isSharedSelection?.({id})?'full':'compact');
  }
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
  for(const [panel,record] of handles){
   record.cancel();
   if(!enabled()){
    if(panel.id==='businessSide'&&panel.dataset.mobileSheetKind==='detail'){
     const focus=byId('detailMapFocusBtn');
     if(focus){focus.textContent='지도 크게';focus.setAttribute('aria-label','선택한 업소 지도에서 크게 보기');}
    }
    delete panel.dataset.mobileSheetStage;delete panel.dataset.mobileSheetKind;
   }
  }
  const v=window.visualViewport;
  document.documentElement.style.setProperty('--mobile-keyboard-inset',Math.max(0,innerHeight-((v?.height||innerHeight)+(v?.offsetTop||0)))+'px');
  if(enabled()){
   const side=byId('businessSide');if(side?.classList.contains('mobileOpen')&&!side.dataset.mobileSheetStage){
    const detail=byId('detail'),isDetail=detail?.classList.contains('show');
    const selected=typeof state!=='undefined'&&state.selected;
    syncBusiness(isDetail?'detail':'list',isDetail?detailIdentity(detail,selected,window.PlaceSearch?.currentPlace?.()):'');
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
 window.MobileSheets={enabled,deferUpdate,detailIdentity,syncBusiness,closeBusiness,businessStage,toggleBusinessDetail,openChat,closeChat,chatStage,syncNearby,nearbyStage,collapseActive,mapView};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
