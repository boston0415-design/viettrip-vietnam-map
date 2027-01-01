/* Single, ephemeral device position reader. No cached/network-first or IP fallback. */
(()=>{
 'use strict';
 const MAX_ACCURACY=75,DEADLINE=12000,SETTLE=1200;
 const inArea=p=>p.lat>=8&&p.lat<=24&&p.lng>=102&&p.lng<=110;
 const meters=(a,b)=>{const r=Math.PI/180,dl=(b.lat-a.lat)*r,dg=(b.lng-a.lng)*r,h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dg/2)**2;return 12742000*Math.asin(Math.min(1,Math.sqrt(h)));};
 const label=m=>m<1000?Math.ceil(m)+'m':(m/1000).toFixed(1).replace(/\.0$/,'')+'km';
 function normalize(position,started=Date.now()){
  const c=position?.coords,t=position?.timestamp;
  if(!c||![c.latitude,c.longitude,c.accuracy,t].every(v=>typeof v==='number'&&Number.isFinite(v)))return null;
  if(Math.abs(c.latitude)>90||Math.abs(c.longitude)>180||c.accuracy<=0||c.accuracy>20000000||t<started-1000||t<Date.now()-5000||t>Date.now()+1000)return null;
  return {lat:c.latitude,lng:c.longitude,accuracy:Math.ceil(c.accuracy),timestamp:t};
 }
 function read({signal,onUpdate=()=>{},onDone=()=>{},timeoutMs=DEADLINE}={}){
  const geo=navigator.geolocation,started=Date.now();
  let watch=null,deadline=null,settle=null,done=false,bestArea=null,bestOutside=null,bestGood=null,lastGood=null,conflict=false;
  const stop=()=>{clearTimeout(deadline);clearTimeout(settle);if(watch!==null){try{geo?.clearWatch?.(watch);}catch{}watch=null;}signal?.removeEventListener('abort',abort);};
  function finish(kind,fix=null){if(done)return;done=true;stop();onDone({kind,fix});}
  const abort=()=>finish('aborted');
  const fail=error=>{if(done)return;if(error?.code===1)finish('denied');else if(!geo?.watchPosition)finishCandidate();};
  function finishCandidate(){
   if(conflict)return finish('conflict',bestGood||bestArea||bestOutside);
   if(bestGood)return finish('precise',bestGood);
   if(bestArea)return finish('approximate',bestArea);
   if(bestOutside)return finish('outside',bestOutside);
   finish('unavailable');
  }
  function receive(position){
   if(done)return;const fix=normalize(position,started);if(!fix)return;
   if(!inArea(fix)){if(!bestOutside||fix.accuracy<bestOutside.accuracy)bestOutside=fix;if(lastGood&&fix.accuracy<=MAX_ACCURACY&&meters(lastGood,fix)>125){conflict=true;clearTimeout(settle);settle=null;lastGood=null;onUpdate({kind:'conflict',fix});}else onUpdate({kind:'outside',fix:bestOutside});if(!geo?.watchPosition)finishCandidate();return;}
   if(!bestArea||fix.accuracy<bestArea.accuracy)bestArea=fix;
   if(fix.accuracy>MAX_ACCURACY){onUpdate({kind:'approximate',fix:bestArea});if(!geo?.watchPosition)finishCandidate();return;}
   // Contradictory precise fixes, even with a small stated radius, must not jump the map.
   if((lastGood&&meters(lastGood,fix)>Math.max(125,lastGood.accuracy+fix.accuracy+40))||(!lastGood&&bestOutside?.accuracy<=MAX_ACCURACY&&!conflict)){
    conflict=true;bestGood=fix;lastGood=fix;clearTimeout(settle);settle=null;onUpdate({kind:'conflict',fix});return;
   }
   const corroborated=lastGood&&fix.timestamp>lastGood.timestamp;
   if(conflict&&corroborated){conflict=false;bestArea=fix;bestGood=fix;}
   if(!bestGood||fix.accuracy<bestGood.accuracy)bestGood=fix;
   lastGood=fix;onUpdate({kind:'precise',fix:bestGood});
   if(!geo?.watchPosition||(!conflict&&corroborated)){finish('precise',bestGood);return;}
   // Let a fresh precise watch settle briefly so a contradictory second reading is caught.
   if(!conflict&&settle===null)settle=setTimeout(()=>finish('precise',bestGood),SETTLE);
  }
  if(signal?.aborted){abort();return {cancel:abort};}
  if(window.isSecureContext===false||(!geo?.watchPosition&&!geo?.getCurrentPosition)){finish('unsupported');return {cancel:abort};}
  const options={enableHighAccuracy:true,maximumAge:0,timeout:Math.min(timeoutMs,DEADLINE)};
  signal?.addEventListener('abort',abort,{once:true});
  deadline=setTimeout(finishCandidate,timeoutMs);
  try{
   if(geo.watchPosition){const id=geo.watchPosition(receive,fail,options);if(done){try{geo.clearWatch?.(id);}catch{}}else watch=id;}
   else geo.getCurrentPosition(receive,fail,options);
  }catch{finishCandidate();}
  return {cancel:abort};
 }
 function acquire(options={}){return new Promise(resolve=>start({...options,onDone:resolve}));}
 function describe(result){
  switch(result?.kind){
   case 'denied':return '위치 접근이 차단됐습니다. 휴대폰이나 PC에서 위치 기능을 켜고 브라우저의 사이트 설정에서 위치를 허용한 뒤 다시 확인해 주세요.';
   case 'outside':return '기기가 베트남 지도 범위 밖의 위치를 반환했습니다. 실제 위치와 다르면 기기 위치 설정을 확인해 주세요.';
   case 'conflict':return '기기에서 서로 다른 위치가 확인됐습니다. 자동으로 적용하지 않았습니다.';
   case 'approximate':return '대략 위치만 확인했습니다 (기기 추정 오차 ±'+label(result.fix.accuracy)+'). 자동으로 적용하지 않았습니다.';
   case 'unsupported':return '위치 확인을 지원하지 않는 환경입니다. Chrome 또는 Safari에서 보안 연결(HTTPS)로 열어 주세요.';
   default:return '기기에서 최신 위치를 받지 못했습니다. 위치 설정을 확인하거나 지도에서 지정해 주세요.';
  }
 }
 // One foreground snapshot, never an IP estimate, saved stay or map center.
 // The nearby-search controller retains its explicit, opt-in approximate workflow.
 const RECENT=25000;
 let permission=null,passive=null,manual=0,generation=0,latest=null,expiry=null;
 const button=()=>typeof document==='undefined'?null:document.getElementById('locBtn');
 function currentFix(){
  if(!latest||typeof document==='undefined'||document.hidden||permission?.state==='denied'||Date.now()-latest.timestamp>RECENT)return null;
  return {...latest};
 }
 function stopPassive(){
  const job=passive;passive=null;job?.cancel();
 }
 function reset(){
  generation++;stopPassive();latest=null;clearTimeout(expiry);
  if(typeof clearUserLocation==='function')clearUserLocation();
  button()?.removeAttribute('data-fix');
 }
 function remember(fix){
  latest={...fix};
  document.dispatchEvent?.(new Event('device-fix-ready'));
 }
 function styleDot(fix){
  if(typeof state==='undefined'||!state.userMarker||state.userLocationInfo?.timestamp!==fix.timestamp)return;
  clearTimeout(expiry);
  expiry=setTimeout(()=>{
   if(latest?.timestamp===fix.timestamp)latest=null;
   if(typeof state==='undefined'||state.userLocationInfo?.timestamp!==fix.timestamp)return;
   // No continuous background tracking. Identify an older snapshot explicitly.
   state.userLocationInfo.name='최근 확인 위치';
   state.userLocationInfo.description='내 위치를 눌러 현재 위치를 다시 확인하세요.';
   state.userMarker?.setTitle?.('최근 확인 위치');
   state.userMarker?.setOpacity?.(.6);
   const btn=button();
   if(btn){btn.removeAttribute('data-fix');btn.title='내 위치 다시 확인';btn.setAttribute('aria-label',btn.title);}
  },60000);
  // The accuracy ring must not capture taps meant for businesses or the map.
  state.userAccuracyCircle?.setOptions?.({clickable:false});
  state.userMarker.setOptions?.({optimized:false,zIndex:10002,opacity:1});
  const btn=button();
  if(btn){
   btn.dataset.fix='precise';
   btn.title='내 위치로 이동 · 추정 오차 ±'+label(fix.accuracy);
   btn.setAttribute('aria-label',btn.title);
  }
 }
 function start(options={}){
  // An explicit location, directions or ride request supersedes a passive read.
  stopPassive();
  // The nearby controller removes the old marker before starting a search.
  if(typeof state!=='undefined'&&!state.userMarker){
   button()?.removeAttribute('data-fix');
   latest=null;
  }
  const epoch=generation;
  manual++;
  return read({...options,onDone:result=>{
   manual--;
   if(epoch!==generation&&result.kind!=='denied')result={kind:permission?.state==='denied'?'denied':'aborted'};
   if(result.kind==='precise')remember(result.fix);
   else if(result.kind==='denied')reset();
   options.onDone?.(result);
   if(result.kind==='precise')styleDot(result.fix);
  }});
 }
 function preview(){
  if(document.hidden||permission?.state!=='granted'||passive||manual||currentFix())return;
  if(typeof state==='undefined'||!state.map||typeof showUserLocation!=='function')return;
  const job={cancel:()=>{}};passive=job;
  const task=read({onDone:result=>{
   if(passive!==job)return;
   passive=null;
   if(document.hidden||permission.state!=='granted'||result.kind!=='precise')return;
   // Never change the selected city, category, search, sheet or zoom on load.
   if(!state.map||state.nearby?.kind==='current')return;
   try{
    if(showUserLocation(result.fix,false)){
     remember(result.fix);
     styleDot(result.fix);
    }
   }catch{reset();}
  }});
  job.cancel=task.cancel;
 }
 function permissionChanged(){
  if(permission.state==='granted')preview();
  else {reset();document.dispatchEvent?.(new Event('device-fix-revoked'));}
 }
 async function init(){
  const btn=button();if(!btn)return;
  btn.type='button';btn.textContent='내 위치';btn.title='내 위치 찾기';
  btn.setAttribute('aria-label',btn.title);
  btn.setAttribute('aria-controls','mapLocationStatus');
  const box=document.getElementById('mapLoadState');
  if(box&&typeof MutationObserver==='function'){
   const observer=new MutationObserver(()=>{
    if(box.classList.contains('hidden')){observer.disconnect();preview();}
   });
   if(!box.classList.contains('hidden'))observer.observe(box,{attributes:true,attributeFilter:['class']});
  }
  document.addEventListener('visibilitychange',()=>document.hidden?reset():preview());
  window.addEventListener('pagehide',reset);
  window.addEventListener('pageshow',e=>{if(e.persisted)preview();});
  // Browsers without a Permissions API stay manual. Never trigger a prompt on load.
  try{permission=await navigator.permissions?.query?.({name:'geolocation'});}catch{return;}
  if(!permission)return;
  permission.addEventListener?.('change',permissionChanged);
  preview();
 }
 window.DeviceLocation={start,acquire,currentFix,normalize,inArea,describe,label,MAX_ACCURACY};
 if(typeof document!=='undefined'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
 }
})();
