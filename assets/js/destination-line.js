// Route geometry only. Never fall back to a straight origin/destination line.
(()=>{
 'use strict';
 let active=null,lines=[],serial=0,fullPath=[],alleyPath=[],endMarker=null,startMarker=null;
 const point=p=>{if(!p)return null;const lat=typeof p.lat==='function'?p.lat():p.lat,lng=typeof p.lng==='function'?p.lng():p.lng;return lat!=null&&lng!=null&&lat!==''&&lng!==''&&Number.isFinite(+lat)&&Number.isFinite(+lng)&&Math.abs(+lat)<=90&&Math.abs(+lng)<=180?{lat:+lat,lng:+lng}:null;};
 const destination=()=>state.selected?db().places.find(p=>p.id===state.selected):window.PlaceSearch?.currentPlace();
 const key=p=>p?JSON.stringify([p.id,p.placeId,point(p),p.name,p.address]):'';
 // Only explicit alley names in the route instruction qualify. Nearby landmarks do not.
 function stepInfo(step){
  const html=step.instructions||'',first=html.split(/<div|<br/i,1)[0];
  const primaryTemplate=document.createElement('template');primaryTemplate.innerHTML=first;
  const road=primaryTemplate.content.querySelector('b')?.textContent||'';
  const primary=(primaryTemplate.content.textContent||'').split(/통과|Pass by|Đi qua/i)[0];
  if(first!==html)primaryTemplate.innerHTML=html;
  const instruction=(primaryTemplate.content.textContent||'').trim();
  const normalize=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const namedRoad=normalize(road.trim());
  const explicit=road?/^(hem|ngo|ngach|kiet|alley)(?:\s|$)/.test(namedRoad):/(?:^|\s)(?:hem|ngo|ngach)\s+\d/.test(normalize(primary));
  return {path:(step.path||[]).map(point).filter(Boolean),alley:explicit,instruction};
 }
 // Keep the chosen layers intact while removing unrelated markers from the
 // driving view. No database read, feature reconstruction or filter reset.
 const parked=new Set();
 function syncRoutePins(){
  if(!fullPath.length)return;
  const park=pin=>{
   if(!pin?.setVisible||parked.has(pin)||pin.getVisible?.()===false)return;
   parked.add(pin);pin.setVisible(false);
  };
  for(const pin of state.markers||[])park(pin);
  window.TravelQuick?.forEachPin?.(park);
 }
 function restorePins(){for(const pin of parked)pin.setVisible(true);parked.clear();}
 function endpointMarker(position,title,text,color){
  const maps=google.maps,options={map:state.map,position,title,label:text,zIndex:10010,clickable:false};
  if(maps.Point){
   options.icon={path:'M 0,0 L -5,-8 H -16 Q -22,-8 -22,-14 V -29 Q -22,-35 -16,-35 H 16 Q 22,-35 22,-29 V -14 Q 22,-8 16,-8 H 5 Z',
    fillColor:color,fillOpacity:1,strokeColor:'#fff',strokeWeight:2,anchor:new maps.Point(0,0),labelOrigin:new maps.Point(0,-22)};
   options.label={text,color:'#fff',fontWeight:'700',fontSize:'12px'};
  }
  return new maps.Marker(options);
 }
 function erase(){restorePins();lines.forEach(l=>l.setMap(null));lines=[];fullPath=[];alleyPath=[];if(endMarker)endMarker.setMap(null);endMarker=null;if(startMarker)startMarker.setMap(null);startMarker=null;}
 function clear(){
  if(!active)return;
  serial++;active.locationAbort?.abort();active=null;erase();
  document.getElementById('destinationLineHint')?.remove();
  if(document.body.classList.contains('routeNavigating')){
   document.body.classList.remove('routeNavigating');
   if(typeof renderMarkers==='function')renderMarkers();
  }
 }
 function sync(){if(active)queueMicrotask(render);}
 function setExpanded(expanded,focus=false){
  if(!active)return;
  active.expanded=expanded;active.revision++;
  active.originSearch?.hide();active.destinationSearch?.hide();
  document.activeElement?.blur?.();render();
  if(focus)document.querySelector(expanded?'#destinationLineHint .routeEditorHeader button':'#destinationLineHint .routeReopen')?.focus({preventScroll:true});
 }
 function minimize(){setExpanded(false,true);}

 function fit(path=fullPath){
  if(!path.length||!state.map)return;
  const bounds=new google.maps.LatLngBounds();path.forEach(p=>bounds.extend(p));
  const box=document.getElementById('destinationLineHint')?.getBoundingClientRect(),map=document.getElementById('map')?.getBoundingClientRect(),padding={top:72,right:45,bottom:45,left:40};
  const tools=document.getElementById('mapQuickControls')?.getBoundingClientRect();
  if(map&&tools?.width&&tools.left>map.left){
   padding.right=Math.min(Math.ceil(map.right-tools.left)+36,Math.round(map.width*.32));
  }
  if(map&&map.height>380)padding.top=105;
  // The controls sit at the bottom; fit the actual visible road geometry above them.
  if(box&&map&&box.height>0&&map.height>0){if(innerWidth>900&&active?.expanded)padding.left=Math.min(box.right-map.left+28,map.width*.45);else padding.bottom=Math.min(Math.max(60,map.bottom-box.top+18),map.height*.65);}
  if(typeof cancelPendingMapWork==='function')cancelPendingMapWork();state.map.fitBounds(bounds,padding);
 }
 function draw(path,segments=[]){
  erase();fullPath=path;
  // Join only touching steps with the same style. Never bridge a gap or
  // build a temporary full-length overlay underneath explicitly named alleys.
  const runs=[];
  if(segments.length&&segments.every(s=>s.path.length>1)){
   for(const segment of segments){
    let run=runs.at(-1);
    const prev=run?.path.at(-1),first=segment.path[0];
    const join=run&&run.alley===segment.alley&&prev.lat===first.lat&&prev.lng===first.lng;
    if(!join){run={path:[],alley:segment.alley};runs.push(run);}
    for(let i=join?1:0;i<segment.path.length;i++){
     run.path.push(segment.path[i]);
     if(segment.alley)alleyPath.push(segment.path[i]);
    }
   }
  }else runs.push({path,alley:false});
  for(const run of runs){
   const options={map:state.map,path:run.path,clickable:false,zIndex:85};
   if(run.alley)Object.assign(options,{strokeOpacity:0,icons:[{icon:{path:google.maps.SymbolPath.CIRCLE,scale:2,fillColor:'#2878e8',fillOpacity:1,strokeColor:'#fff',strokeWeight:1},offset:'0',repeat:'9px'}]});
   else Object.assign(options,{strokeColor:'#2878e8',strokeWeight:5,strokeOpacity:1});
   lines.push(new google.maps.Polyline(options));
  }
  syncRoutePins();
  if(google.maps.Marker){
   startMarker=endpointMarker(path[0],active.origin?.name||'출발 도로 위치','출발','#285c7d');
   endMarker=endpointMarker(point(active.place)||path.at(-1),active.place.name||'목적지','도착','#126756');
  }
 }
 function element(tag,text){const el=document.createElement(tag);if(text)el.textContent=text;return el;}
 function invalidate(){if(!active)return;serial++;active.locationAbort?.abort();active.locationAbort=null;active.resolvedOrigin=null;active.loading=false;active.steps=[];erase();status('장소·주소를 입력하고 Enter를 누르세요.');}
 function enterOrigin(){
  if(!active)return;
  active.expanded=true;active.useLocation=false;active.originReady=false;
  active.origin=null;active.originInput.value='';invalidate();
  active.originInput.focus({preventScroll:true});
 }
 function endpoint(p){return p?.placeId?{placeId:p.placeId}:point(p)||p?.address;}
 function externalUrl(){
  const url=new URL(businessDirectionsUrl(active.place,{travelmode:active.mode.toLowerCase()}));
  if(active.originReady&&(active.origin||active.resolvedOrigin)){const p=point(active.origin||active.resolvedOrigin);url.searchParams.set('origin',p?`${p.lat},${p.lng}`:active.origin.address||active.origin.name);if(active.origin?.placeId)url.searchParams.set('origin_place_id',active.origin.placeId);}
  if(active.place.placeId)url.searchParams.set('destination_place_id',active.place.placeId);return url.href;
 }
 function editor(box){
  const form=element('form');form.className='routeEditor';
  const header=element('div');header.className='routeEditorHeader';header.append(element('strong','길찾기'));
  const close=element('button','접기');close.type='button';close.className='routeFold';close.setAttribute('aria-label','길찾기 창 접기');close.title='창만 접고 경로는 유지합니다';close.onclick=minimize;header.append(close);form.append(header);
  for(const [name,label,value] of [['origin','출발지','현재 위치'],['destination','목적지',active.place.name]]){
   const row=element('div');row.className='routeField';const title=element('label',label),input=element('input');input.id='route-'+name;title.htmlFor=input.id;input.setAttribute('aria-label',label);input.placeholder=label+' 장소·주소 검색';input.autocomplete='off';input.value=value||'';row.append(title,input);form.append(row);
   active[name+'Input']=input;
   const current=active;
   current[name+'Search']=window.RoutePlaceSearch?.bind(input,p=>{if(active!==current)return;if(name==='origin'){active.origin=p;active.useLocation=false;}else{active.place=p;active.key=key(p);}active[name+'Ready']=true;invalidate();calculate();},()=>{if(active!==current)return;active[name+'Ready']=false;if(name==='origin')active.useLocation=false;invalidate();},()=>calculate());
  }
  const controls=element('div');controls.className='routeEditorControls';
  const gps=element('button','내 위치 사용');gps.type='button';gps.className='routeUseLocation';gps.onclick=()=>{active.origin=null;active.useLocation=true;active.originReady=true;active.originInput.value='현재 위치';active.originSearch?.hide();invalidate();calculate();};
  const swap=element('button','⇅');swap.type='button';swap.className='routeSwap';swap.setAttribute('aria-label','출발지와 목적지 바꾸기');swap.onclick=async()=>{
   if(!active.originReady||!active.destinationReady){status('먼저 출발지와 목적지를 선택하세요.');return;}
   const current=active;invalidate();const token=serial;
   try{const origin=current.useLocation?null:current.origin;if(!origin)throw Error('LOCATION');if(active!==current||serial!==token)return;const previous=current.place;current.place=origin;current.origin=previous;current.useLocation=false;current.key=key(origin);current.originInput.value=previous.name;current.destinationInput.value=origin.name;current.originSearch?.hide();current.destinationSearch?.hide();calculate();}catch{if(active===current&&serial===token)status('현재 위치를 확인할 수 없습니다. 출발지를 검색해 주세요.');}
  };
  const go=element('button','경로 찾기');go.type='submit';go.className='routeSubmit';controls.append(gps,swap,go);form.append(controls);
  form.onsubmit=e=>{e.preventDefault();calculate();};box.append(form);
 }
 function render(){
  if(!active)return;const panel=document.querySelector('.mapwrap');if(!panel)return;
  let box=document.getElementById('destinationLineHint');if(!box){box=element('section');box.id='destinationLineHint';box.className='destinationRoute';box.setAttribute('aria-label','길찾기');panel.append(box);editor(box);box.append(Object.assign(element('div'),{className:'routeResult'}));box.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();minimize();}});}
  if(box.dataset.revision===String(active.revision))return;box.dataset.revision=String(active.revision);const result=box.querySelector('.routeResult');result.replaceChildren();
  box.classList.toggle('routeCompact',!active.expanded);box.classList.toggle('routeReady',fullPath.length>1);box.querySelector('.routeEditor').hidden=!active.expanded;
  box.classList.toggle('routeLoading',active.loading);box.dataset.phase=active.phase||'';
  const submit=box.querySelector('.routeSubmit');submit.disabled=active.loading;submit.textContent=active.loading?(active.phase==='gps'?'위치 확인 중…':'경로 찾는 중…'):active.useLocation?'내 위치에서 출발':'경로 찾기';
  box.querySelector('.routeUseLocation').hidden=active.useLocation;
  box.querySelector('.routeSwap').hidden=active.useLocation||!active.originReady||!active.destinationReady;
  const trip=element('p',`${active.origin?.name||'현재 위치'} → ${active.place.name||'목적지'}`);trip.className='routeTrip';trip.title=trip.textContent;trip.hidden=true;result.append(trip);
  const message=element('p',active.message);message.className='routeStatus';message.setAttribute('role','status');message.hidden=!active.expanded;result.append(message);
  const actions=element('div');actions.className='routeActions';
  if(!active.expanded){
   const summary=element('div');summary.className='routeCompactSummary';
   const name=element('strong',active.place.name||'목적지');name.title=name.textContent;
   const text=element('span',fullPath.length?`${active.mode==='WALKING'?'도보':'차량'} · ${active.message}`:active.loading?active.message:'출발지 입력 후 경로 찾기');
   text.setAttribute('role','status');summary.append(name,text);result.append(summary);
   const manual=active.loading&&active.useLocation;
   const reopen=element('button',manual?'출발지 입력':fullPath.length?'경로 수정':'길찾기 열기');
   reopen.type='button';reopen.className='routeReopen';reopen.setAttribute('aria-expanded','false');
   reopen.onclick=manual?enterOrigin:()=>setExpanded(true,true);actions.append(reopen);
  }
  if(active.expanded&&fullPath.length){const all=element('button','전체 경로');all.type='button';all.onclick=()=>fit();actions.append(all);if(alleyPath.length){const near=element('button','골목 보기');near.type='button';near.onclick=()=>fit(alleyPath);actions.append(near);}}
  if(active.destinationReady&&active.originReady){const fallback=element('a',fullPath.length?'실시간 내비 ↗':'외부 길찾기 ↗');fallback.href=externalUrl();fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.setAttribute('aria-label','Google 지도에서 길찾기 열기');fallback.className='routeGoogle';actions.append(fallback);}const end=element('button','종료');end.type='button';end.className='routeEnd';end.setAttribute('aria-label','경로 종료');end.onclick=clear;actions.append(end);result.append(actions);
  if(active.expanded&&active.steps?.length){const details=element('details'),summary=element('summary','상세 경로'),list=element('ol');for(const step of active.steps)list.append(element('li',step));details.append(summary,list);result.append(details);}
 }
 function status(message,phase=''){
  if(!active)return;
  if(phase==='gps'&&active.phase===phase){
   // Do not replace a button between pointerdown and click as accuracy changes.
   if(message===active.message)return;
   active.message=message;
   const box=document.getElementById('destinationLineHint');
   const target=box?.querySelector(active.expanded?'.routeStatus':'.routeCompactSummary span');
   if(target){target.textContent=message;return;}
  }
  active.message=message;active.phase=phase;active.loading=Boolean(phase);active.revision++;render();
 }
 async function locate(signal){
  const device=window.DeviceLocation;
  const result=device?await device.acquire({signal,onUpdate:({kind,fix})=>{
   if(signal.aborted||!active)return;
   if(kind==='approximate')status('위치 오차 ±'+device.label(fix.accuracy)+' · 정밀 위치 확인 중…','gps');
   else if(kind==='conflict')status('위치가 일정하지 않아 다시 확인 중…','gps');
   else if(kind==='outside')status('베트남 범위 안의 위치 확인 중…','gps');
   else if(kind==='precise')status('위치 오차 ±'+device.label(fix.accuracy)+' · 출발지 확인 중…','gps');
  }}):{kind:'unsupported'};
  if(result.kind!=='precise'){const error=Error('LOCATION');error.locationResult=result;throw error;}
  return point(result.fix);
 }
 let routesPromise=null,routeEpoch=0;
 function routesLibrary(){
  if(!routesPromise)routesPromise=Promise.resolve().then(()=>google.maps.importLibrary('routes')).catch(error=>{routesPromise=null;throw error;});
  return routesPromise;
 }
 async function route(origin,end,mode){
  const epoch=routeEpoch,lib=await routesLibrary();
  // Permission or visibility can change while the SDK loads, or before the
  // fallback service is reached. Never start a delayed lookup in either case.
  if(document.hidden||epoch!==routeEpoch)throw Error('ABORTED');
  // This site's enabled Directions service supplies road entrances and turn geometry.
  const Directions=lib.DirectionsService||google.maps.DirectionsService;
  let failure;
  if(Directions){try{
   const result=await new Directions().route({origin,destination:end,travelMode:mode,region:'vn'}),r=result.routes?.[0];if(!r)throw Error('ZERO_RESULTS');
   // Most detail views need only the metrics. Keep Google's original geometry
   // and defer path conversion and HTML parsing until directions are requested.
   const legs=r.legs||[];
   let segments,path;
   return {
    meters:legs.reduce((n,l)=>n+(l.distance?.value||0),0),
    millis:legs.reduce((n,l)=>n+(l.duration?.value||0)*1000,0),
    originAddress:legs[0]?.start_address||'',destinationAddress:legs.at(-1)?.end_address||'',
    get segments(){return segments??=legs.flatMap(l=>l.steps||[]).map(stepInfo);},
    get path(){
     if(path)return path;
     const parts=this.segments;
     path=parts.length&&parts.every(s=>s.path.length>1)?parts.flatMap(s=>s.path):(r.overview_path||[]).map(point).filter(Boolean);
     return path;
    }
   };
  }catch(e){failure=e;}}
  if(document.hidden||epoch!==routeEpoch)throw Error('ABORTED');
  if(lib.Route){
   const modern=p=>p?.placeId?'places/'+p.placeId:p;
   const {routes}=await lib.Route.computeRoutes({origin:modern(origin),destination:modern(end),travelMode:mode,fields:['path','distanceMeters','durationMillis'],polylineQuality:'HIGH_QUALITY',language:'ko',region:'vn'});const r=routes?.[0];if(!r)throw Error('ZERO_RESULTS');
   let path;
   return {get path(){return path??=(r.path||[]).map(point).filter(Boolean);},meters:r.distanceMeters,millis:r.durationMillis,segments:[]};
  }
  throw failure||Error('UNAVAILABLE');
 }
 async function getRoute(origin,place,mode){
  const shared=window.GrabFarePreview?.drivingTrip;
  if(mode==='DRIVING'&&shared&&point(origin)&&point(place))return shared(origin,place);
  let timer;
  try{return await Promise.race([route(endpoint(origin),endpoint(place),mode),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),18000);})]);}
  finally{clearTimeout(timer);}
 }
 async function calculate(){
  if(!active||active.loading)return;
  if(!active.originReady&&!active.originInput.value.trim()){status('출발지를 입력해 주세요.');active.originInput.focus();return;}
  if(!active.destinationReady&&!active.destinationInput.value.trim()){status('목적지를 입력해 주세요.');active.destinationInput.focus();return;}
  if(!active.originReady){status('출발지를 찾고 있습니다…');active.originInput.focus();active.originSearch?.search(true);return;}
  if(!active.destinationReady){status('목적지를 찾고 있습니다…');active.destinationInput.focus();active.destinationSearch?.search(true);return;}
  const request=++serial,current=active,mode=current.mode;
  current.resolvedOrigin=null;erase();current.steps=[];current.expanded=false;
  current.originSearch?.hide();current.destinationSearch?.hide();document.activeElement?.blur?.();
  try{
   let origin=current.useLocation?point(window.DeviceLocation?.currentFix?.()):current.origin;
   if(current.useLocation&&!origin){
    status('현재 위치 확인 중…','gps');
    // Only load the library in parallel. No route lookup uses a coarse location.
    void routesLibrary().catch(()=>{});
    origin=await locate((current.locationAbort=new AbortController()).signal);
    if(request!==serial||active!==current)return;
    current.locationAbort=null;
   }
   if(current.useLocation)current.resolvedOrigin=origin;
   status(mode==='WALKING'?'도보 경로 확인 중…':'차량 경로 확인 중…','road');
   const result=await getRoute(origin,current.place,mode);
   if(request!==serial||active!==current)return;
   const path=result?.path||[];
   if(path.length<2){
    if(mode==='DRIVING')window.GrabFarePreview?.forgetRoute();
    throw Error('ZERO_RESULTS');
   }
   draw(path,result.segments);current.steps=(result.segments||[]).map(s=>s.instruction).filter(Boolean);
   const distance=result.meters<100?Math.round(result.meters)+'m':(result.meters/1000).toFixed(1)+'km',minutes=Math.max(1,Math.round(result.millis/60000));
   status(`${distance} · 약 ${minutes}분`);
   fit();
  }catch(error){
   if(request!==serial||active!==current)return;
   current.locationAbort=null;erase();current.steps=[];current.expanded=true;
   status(error.message==='LOCATION'?(window.DeviceLocation?.describe(error.locationResult)||'현재 위치를 확인할 수 없습니다.')+' 출발지에 장소·주소를 직접 입력해 주세요.':(String(error.code||error.message).includes('ZERO_RESULTS')?'두 장소를 잇는 도로 경로가 없습니다. 출발지와 목적지를 확인하세요.':'도로 경로 연결이 지연됩니다. 경로 찾기를 다시 누르거나 외부 길찾기를 이용하세요.'));
  }
 }
 function openFor(p,options={}){
  // A bus selection is a scheduled reference route, never a car-navigation destination.
  if(window.TravelQuick?.isBusMode?.())return window.TravelQuick.openBusPlace?.(p)||false;
  if(!p||!endpoint(p)||!state.map)return false;
  const mode=options.mode==='WALKING'?'WALKING':'DRIVING';
  if(active?.key===key(p)&&active.mode===mode&&active.loading&&active.useLocation)return true;
  window.NearbyBusinesses?.stopLocation();clear();
  if(typeof closeDetailPanel==='function')closeDetailPanel();if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();window.ListLayout?.setCollapsed(true);window.ChatDock?.close();
  active={place:p,origin:null,useLocation:true,originReady:true,destinationReady:true,key:key(p),mode,message:'현재 위치에서 경로를 확인합니다.',loading:false,expanded:true,revision:0,steps:[]};
  if(options.auto===false)render();else void calculate();return true;
 }
 function open(){return openFor(destination());}
 function retireLocation(){
  routeEpoch++;
  if(active?.useLocation)clear();
 }
 document.addEventListener('device-fix-revoked',retireLocation);
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return;
  routeEpoch++;
  if(active?.useLocation&&active.loading)clear();
 });
 window.addEventListener('pagehide',retireLocation);
 document.addEventListener('click',e=>{if(active&&e.target.closest?.('#chatLauncher'))clear();const link=e.target.closest?.('#detail [data-map-route]');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(open())e.preventDefault();});
 window.DestinationLine={sync,syncRoutePins,clear,fit,open,openFor,minimize,stepInfo,measureTrip:(origin,end)=>route(origin,end,'DRIVING')};
})();
