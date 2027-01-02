const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const src = fs.readFileSync(path.join(__dirname, '../assets/js/mobile-sheets.js'), 'utf8');
test('mobile panels snap while content remains naturally tappable and scrollable', async()=>{
 const dom=new JSDOM('<body class="cleanMap"><div class="top"></div><div class="content"><aside id="businessSide" class="mobileOpen"><div class="mobileSideHead"><strong id="listHeading">업소 목록</strong><span id="headerBlank"></span><button id="filter">필터</button></div><div id="detail" class="show"><div class="detailHeader"><h2>Sunrise</h2><button id="detailMapFocusBtn"></button></div><div class="detailSummary"></div><div class="detailScroll"><button id="action">Grab</button></div></div></aside><div class="mapwrap"><section id="nearbyResults" hidden><div id="nearbyResultsBody"></div></section></div></div><section id="chatDock"><div id="chatContent"><textarea></textarea></div></section><nav id="mapBottomNav"></nav></body>',{runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window,d=w.document,p=d.getElementById('businessSide'),stage=()=>p.dataset.mobileSheetStage;
 w.matchMedia=()=>({matches:true});w.eval(src);d.dispatchEvent(new w.Event('DOMContentLoaded'));
 const m=w.MobileSheets;
 assert.equal(m.syncBusiness('detail','one'),true);assert.equal(stage(),'compact');
 const grip=p.querySelector('.mobileSheetGrip');
 grip.click();assert.equal(stage(),'middle');
 grip.click();assert.equal(stage(),'full');
 grip.click();assert.equal(stage(),'compact');
 m.toggleBusinessDetail();assert.equal(stage(),'middle');
 const scroll=p.querySelector('.detailScroll');
 scroll.scrollTop=65;
 m.syncBusiness('detail','one');assert.equal(stage(),'middle');assert.equal(scroll.scrollTop,65);
 let taps=0;d.getElementById('action').addEventListener('click',()=>taps++);
 d.getElementById('action').click();assert.equal(taps,1);
 assert.equal(scroll.dispatchEvent(new w.TouchEvent('touchmove',{bubbles:true,cancelable:true,touches:[],changedTouches:[]})),true);
 const ptr=(type,y,target=grip)=>{const e=new w.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{pointerId:1,button:0,isPrimary:true,clientY:y,clientX:150});target.dispatchEvent(e)};
 ptr('pointerdown',500);ptr('pointermove',430);await new Promise(resolve=>w.requestAnimationFrame(resolve));assert.ok(p.classList.contains('mobileSheetDragging'));ptr('pointerup',430);assert.equal(stage(),'full');
 grip.dispatchEvent(new w.MouseEvent('click',{bubbles:true,detail:1}));assert.equal(stage(),'full');
 ptr('pointerdown',200);ptr('pointermove',280);ptr('pointerup',280);assert.equal(stage(),'middle');
 assert.equal(m.collapseActive(),true);assert.equal(stage(),'compact');assert.equal(m.mapView(),true);
 m.syncBusiness('detail','two');assert.equal(stage(),'compact');
 m.syncBusiness('list','',true);assert.equal(stage(),'middle');
 const blank=d.getElementById('headerBlank'),heading=d.getElementById('listHeading'),filter=d.getElementById('filter');
 blank.click();assert.equal(stage(),'full','blank heading area is tappable');
 ptr('pointerdown',200,heading);ptr('pointermove',285,heading);ptr('pointerup',285,heading);
 assert.equal(stage(),'middle','heading drag lowers one stage');
 heading.dispatchEvent(new w.MouseEvent('click',{bubbles:true,detail:1}));assert.equal(stage(),'middle','drag does not also click');
 let filters=0;filter.addEventListener('click',()=>filters++);
 ptr('pointerdown',400,filter);ptr('pointermove',300,filter);ptr('pointerup',300,filter);
 filter.dispatchEvent(new w.MouseEvent('click',{bubbles:true,detail:1}));assert.equal(filters,0);assert.equal(stage(),'full','swipe beginning on a header control expands without activating it');
 filter.click();assert.equal(filters,1,'deliberate tap still activates the filter');
 m.businessStage('middle');scroll.scrollTop=0;ptr('pointerdown',400,scroll);ptr('pointermove',300,scroll);ptr('pointerup',300,scroll);
 assert.equal(stage(),'full','body swipe at top expands');
 ptr('pointerdown',400,scroll);ptr('pointermove',300,scroll);ptr('pointerup',300,scroll);assert.equal(stage(),'full','full sheet allows reading scroll');
 m.collapseActive();assert.equal(stage(),'compact');
 m.closeBusiness();assert.equal(stage(),undefined);
 d.body.classList.add('chatExpanded');m.openChat();const chat=d.getElementById('chatDock'),input=chat.querySelector('textarea');
 assert.equal(chat.dataset.mobileSheetStage,'middle');input.value='draft';input.focus();assert.equal(chat.dataset.mobileSheetStage,'full');
 m.collapseActive();assert.equal(chat.dataset.mobileSheetStage,'compact');assert.equal(input.value,'draft');
 m.closeChat();d.body.classList.remove('chatExpanded');p.classList.remove('mobileOpen');
 const nearby=d.getElementById('nearbyResults');nearby.hidden=false;
 w.MapUX={setMobileNearbyStage:s=>m.syncNearby(s==='compact'?'collapsed':'expanded')};
 m.syncNearby('expanded');assert.equal(nearby.dataset.mobileSheetStage,'middle');m.nearbyStage('full');assert.equal(nearby.dataset.mobileSheetStage,'full');m.collapseActive();assert.equal(nearby.dataset.mobileSheetStage,'compact');
 dom.window.close();
});

test('one physical contact holds the same list and detail targets until click, then one latest update', async()=>{
 const dom=new JSDOM('<body><main class="content"><aside id="businessSide" class="mobileOpen"><section id="list"><button class="quickExtraRow">name</button></section><section id="detail" class="show"><h2>Place</h2><div class="detailSummary">정보 <button>예약</button></div></section></aside></main>',{runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window,d=w.document;w.matchMedia=()=>({matches:true});w.eval(src);d.dispatchEvent(new w.Event('DOMContentLoaded'));
 const m=w.MobileSheets,p=d.querySelector('#businessSide'),place={michelinId:'hcmc-a'};
 const key=()=>m.detailIdentity(d.querySelector('#detail'),null,place);
 try{
  m.syncBusiness('detail',key());d.querySelector('.detailSummary button').click();
  assert.equal(p.dataset.mobileSheetStage,'compact');
  d.querySelector('.detailSummary').click();assert.equal(p.dataset.mobileSheetStage,'middle');
  place.placeId='google-late';m.syncBusiness('detail',key());assert.equal(p.dataset.mobileSheetStage,'middle');
  for(const name of ['list','detail']){
   const root=d.getElementById(name),button=root.querySelector('button'),events=[];
   const fire=(type,y)=>{const e=new w.Event(type,{bubbles:true,cancelable:true}),t={identifier:1,clientX:140,clientY:y};Object.assign(e,{touches:type==='touchend'?[]:[t],changedTouches:[t]});button.dispatchEvent(e);return e};
   button.onclick=()=>events.push('tap');
   fire('touchstart',320);
   assert(m.deferUpdate(root,()=>events.push('stale')));
   assert(m.deferUpdate(root,()=>{root.replaceChildren();events.push('latest')}));
   assert.equal(fire('touchmove',311).defaultPrevented,false);
   fire('touchend',311);assert(button.isConnected);
   button.dispatchEvent(new w.MouseEvent('click',{bubbles:true,detail:1}));
   await new Promise(r=>setTimeout(r,15));
   assert.deepEqual(events,['tap','latest']);assert(!button.isConnected);
  }
 }finally{dom.window.close()}
});
