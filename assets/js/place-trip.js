/* One active venue and one foreground trip. No persistent location history. */
(()=>{
 'use strict';
 const fare=window.GrabFarePreview;
 let active=null,requested=false,lastTap=0;
 document.addEventListener('click',e=>{if(e.isTrusted)lastTap=Date.now();},true);
 const element=(tag,cls,text)=>{
  const el=document.createElement(tag);el.className=cls;if(text!=null)el.textContent=text;return el;
 };
 const same=job=>active===job&&!job.controller.signal.aborted;
 const visible=job=>same(job)&&!document.hidden&&job.box.isConnected&&job.panel.classList.contains('show');
 function close(){
  const last=active;active=null;
  if(!last)return;
  clearTimeout(last.timer);last.controller.abort();last.box.remove();
 }
 function message(job,text,action,fn){
  const note=element('span','tripNotice',text);
  job.box.className='placeTrip tripStatus';
  job.box.replaceChildren(note);
  if(action){
   const button=element('button','tripAction',action);button.type='button';
   button.onclick=()=>{if(visible(job))fn();};job.box.append(button);
  }
 }
 function enterPickup(job){
  job.phase='paused';
  job.reader?.cancel?.();
  window.GrabRide?.openDestination(job.place,(trip,origin,target)=>{
   if(visible(job)&&(job.phase==='paused'||job.phase==='manual'))result(job,trip,{origin,target});
  });
 }
 function unavailable(job,reason,fix){
  const messages={
   denied:'위치 권한이 꺼져 있어요. 허용하면 거리와 요금이 표시됩니다.',
   prompt:'내 위치에서 거리·시간·그랩 요금을 확인하세요.',
   outside:'현재 위치가 베트남 범위 밖입니다.',
   approximate:'위치 오차가 커요'+(fix?' (±'+window.DeviceLocation.label(fix.accuracy)+')':'')+'. 정확한 위치를 켜 주세요.',
   conflict:'위치가 일정하지 않아요. 다시 확인해 주세요.',
   unsupported:'이 브라우저에서는 현재 위치를 확인할 수 없어요.',
   route:'자동차 경로를 찾지 못했어요. 출발지를 확인해 주세요.'
  };
  const manual=['denied','unsupported','outside','route','unavailable','approximate'].includes(reason);
  job.phase='paused';
  message(job,messages[reason]||'현재 위치를 확인하지 못했어요.',
   manual?'출발지 입력':reason==='prompt'?'내 위치 허용':'다시 확인',
   ()=>manual?enterPickup(job):show(job.panel,job.place,true));
 }
 function metric(title,value){
  const field=element('div','tripMetric');
  field.append(element('span','tripLabel',title),element('strong','tripValue',value));return field;
 }
 function result(job,trip,manual=null){
  const origin=manual?.origin||fare.cityOf(trip.originAddress),target=manual?.target||fare.cityOf(trip.destinationAddress)||fare.cityFor(job.place);
  const zone=origin||target;
  const km=trip.meters/1000,mins=Math.max(1,Math.round(trip.millis/60000));
  const distance=km<.1?Math.max(1,Math.round(trip.meters))+'m':km.toFixed(1)+'km';
  const duration=mins>=60?Math.floor(mins/60)+'시간'+(mins%60?' '+mins%60+'분':''):mins+'분';
  const quote=zone&&km<100?fare.estimate(zone,trip.meters,trip.millis):null;
  const type=quote?.car?'car':quote?.large?'large':quote?.bike?'bike':null;
  const price=type?fare.formattedFare(quote[type]).replace(' ~ ','~'):km>=100?'장거리 별도 요금':'요율 미확인';
  const label=type==='bike'?'바이크':type==='large'?'6인승':'4인승';
  const note=trip.direct?'직선거리 × 1.3 · 시속 25km 가정':!origin&&zone?'자동차 경로 · 도착지 요율 가정':origin&&target&&origin!==target?'지역 간 이동 · 출발지 요율 적용':'자동차 경로 · 할증·통행료 제외';
  job.box.className='placeTrip tripReady';
  if(manual)job.box.setAttribute('aria-label','입력한 출발지에서 업소까지');
  job.box.replaceChildren(metric(manual?'입력한 위치':trip.direct?'추정 거리':'내 위치에서',distance),
    metric('예상 시간',duration),metric(type?'그랩 '+label+' 예상':'그랩 예상 요금',price),
    element('small','tripBasis',note));
  job.phase=manual?'manual':'ready';
 }
 async function loadTrip(job,fix){
  if(!visible(job))return;
  if(job.phase==='route'&&job.fix?.lat===fix.lat&&job.fix?.lng===fix.lng)return;
  job.fix=fix;
  const version=job.version=1+(job.version||0);
  job.phase='route';
  job.box.setAttribute('aria-label','현재 위치에서 업소까지');
  message(job,'내 위치에서 거리·시간·그랩 요금을 계산하고 있어요…');
  const start={lat:fix.lat,lng:fix.lng};
  let trip;
  try{trip=await fare.roadTrip(start,job.end);}catch{}
  if(!visible(job)||job.version!==version)return;
  if(!fare.validTrip(trip))trip=fare.approximate(start,job.end);
  if(!trip){unavailable(job,'route');return;}
  result(job,trip);
 }
 async function begin(job,force){
  if(!visible(job)||job.phase!=='location')return;
  const device=window.DeviceLocation;
  if(!device?.start){unavailable(job,'unsupported');return;}
  const recent=device.currentFix();
  if(recent)return loadTrip(job,recent);
  let permission;
  try{permission=(await navigator.permissions?.query({name:'geolocation'}))?.state;}catch{}
  if(!visible(job)||job.phase!=='location')return;
  if(permission==='denied'){unavailable(job,'denied');return;}
  // A shared link opened without a user gesture must not prompt on its own.
  if(!force&&permission!=='granted'&&(requested||!job.userGesture)){unavailable(job,'prompt');return;}
  if(permission!=='granted')requested=true;
  job.reader=device.start({signal:job.controller.signal,onUpdate:r=>{
   if(!visible(job)||job.phase!=='location'||job.warned||r.kind!=='approximate')return;
   job.warned=true;
   message(job,'위치 오차가 커서 더 정확한 위치를 찾고 있어요…','출발지 입력',()=>enterPickup(job));
  },onDone:r=>{
   if(!visible(job)||job.phase!=='location')return;
   if(r.kind!=='precise'){unavailable(job,r.kind,r.fix);return;}
   // Keep the selected business centered even when the device position changes.
   if(typeof state!=='undefined'&&state.map&&state.nearby?.kind!=='current'){
    try{showUserLocation(r.fix,false);}catch{}
   }
   void loadTrip(job,r.fix);
  }});
 }
 function show(panel,place,force=false){
  const header=panel?.querySelector('.detailHeader');
  if(!place||!header||!panel.classList.contains('show')){close();return;}
  const end=fare.validPoint(place);
  const key=JSON.stringify([place.id||place.michelinId||place.placeId||place.name,end?.lat,end?.lng]);
  if(!force&&active?.key===key){
   if(active.box.parentElement!==panel)header.after(active.box);
   return;
  }
  close();
  const box=element('section','placeTrip tripStatus');
  box.setAttribute('role','status');box.setAttribute('aria-live','polite');
  box.setAttribute('aria-atomic','true');box.setAttribute('aria-label','현재 위치에서 업소까지');
  header.after(box);
  const job=active={key,panel,box,place,end,phase:'location',controller:new AbortController(),userGesture:navigator.userActivation?.isActive??(Date.now()-lastTap<3000)};
  if(!end){message(job,'업소 위치 확인 후 이동 정보를 표시합니다.');return;}
  message(job,'현재 위치를 확인하고 있어요…');
  // Ignore transient selections while stepping quickly through the business list.
  job.timer=setTimeout(()=>void begin(job,force),100);
 }
 document.addEventListener('device-fix-ready',()=>{
  const job=active;
  if(!job||!job.end||!visible(job))return;
  const fix=window.DeviceLocation.currentFix();if(!fix)return;
  // Manual "내 위치" also refreshes a previously denied/expired estimate.
  queueMicrotask(()=>{
   if(!visible(job))return;
   void loadTrip(job,fix);
  });
 });
 function retire(){
  fare.forgetRoute();
  if(!active)return;
  const {panel,place}=active;
  close();
  if(!document.hidden&&panel.classList.contains('show'))show(panel,place);
 }
 document.addEventListener('device-fix-revoked',retire);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){retire();return;}
  if(document.getElementById('detail')?.classList.contains('show'))syncDetailPanelLayout();
 });
 window.addEventListener('pagehide',()=>{fare.forgetRoute();close();});
 window.addEventListener('pageshow',e=>{if(e.persisted&&document.getElementById('detail')?.classList.contains('show'))syncDetailPanelLayout();});
 window.PlaceTrip={show,close};
})();
