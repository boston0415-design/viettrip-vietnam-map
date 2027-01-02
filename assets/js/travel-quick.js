/* Location controls the initial camera only. Only a chosen area filters the results. */
(()=>{
 const byId=id=>document.getElementById(id),nav=byId('mapBottomNav'),wrap=document.querySelector('.mapwrap');
 if(!nav||!wrap)return;
 let fitFrame=0,busView='list',expandedStopRoute='',routeFitFrame=0,mode='',pins=[],data=null,loading=null,fitNext=false,renderedCity='',michelinIds=null,activeBus='',activeBusRoute='',activeBusStop=-1,routeOverlays=[],styledMap=null;
 const def={exchange:['quickExchange','환전','exchange','all'],restaurant:['quickRestaurant','식당','restaurant','all'],massage:['quickMassage','마사지','spa','all'],golf:['quickGolf','골프장','golf',GOLF_FIELDS],hotel:['quickHotel','호텔','stay','호텔'],bus:['quickBus','버스'],michelin:['cleanMichelin','미쉐린']};
 let enabled=null;
 // The initial "all" is a default, whereas "all" chosen in a picker is deliberate.
 // Never store device coordinates or show an approximate city fix as a user pin.
 let manualCity='',pendingCity=null,golfChoice=null,cameraActive=false,viewToken=0,observedMap=null,dragListener=null;
 function rememberCity(city){
  interruptCamera();golfChoice=null;
  manualCity=city==='all'||Object.hasOwn(CITY_DATA,city)?city:'';
 }
 const categoryCity=()=>manualCity||'all';
 function cityAt(point){
  if(!point||typeof nearestCityKeyForLatLng!=='function')return null;
  return nearestCityKeyForLatLng(typeof point.lat==='function'?point.lat():point.lat,typeof point.lng==='function'?point.lng():point.lng);
 }
 function deviceCity(){
  return cityAt(window.DeviceLocation?.currentCityFix?.()||window.DeviceLocation?.currentFix?.());
 }
 function fallbackCity(){
  const map=state.map;
  return (map?.getZoom?.()>=8&&cityAt(map.getCenter?.()))||'hcmc';
 }
 function cameraCity(){
  if(state.city!=='all'||manualCity||state.golfRegion||golfChoice?.golfRegion||state.nearby||activeBusRoute||activeBus)return '';
  return deviceCity()||fallbackCity();
 }
 function localRows(rows,city){
  if(!city)return rows;
  // Golf hubs and service areas extend well beyond city limits. Those pins
  // remain on the map but must not pull the initial view out to a province.
  const center=CITY_DATA[city]?.center,radius=CITY_RANGES[city]?.radius;
  if(!center||!radius)return [];
  return rows.filter(p=>geoDistanceMeters(center,p)<=radius);
 }
 function interruptCamera(){
  pendingCity=null;cameraActive=false;fitNext=false;viewToken++;
  cancelAnimationFrame(fitFrame);cancelAnimationFrame(routeFitFrame);
 }
 function observeMap(){
  if(!state.map||observedMap===state.map)return;
  dragListener?.remove?.();observedMap=state.map;
  dragListener=state.map.addListener?.('dragstart',interruptCamera);
 }
 function prepareFit(){
  observeMap();cameraActive=true;fitNext=true;viewToken++;
 }
 function detailOpen(){
  return state.selected||byId('detail')?.classList.contains('show');
 }
 function cityReady(){
  const pending=pendingCity;
  if(!pending||!cameraActive||manualCity||Date.now()>pending.until||!enabled?.size||state.city!=='all'||detailOpen()||state.nearby||activeBusRoute||activeBus)return;
  const city=deviceCity();if(!city)return;
  pendingCity=null;
  // Never run choose() here. Permission can resolve after the list has opened.
  if(city!==pending.city)fitCurrent();
 }
 document.addEventListener('device-city-ready',cityReady);
 // A late permission response must not interrupt another task or a map gesture.
 document.addEventListener('pointerdown',e=>{
  if(!e.target?.closest?.('#travelQuickNav button:not(#quickGrab),#cleanMichelin'))interruptCamera();
 },true);
 document.addEventListener('wheel',interruptCamera,{capture:true,passive:true});
 document.addEventListener('keydown',e=>{if(!e.target?.closest?.('#travelQuickNav,#cleanMichelin'))interruptCamera();},true);
 document.addEventListener('change',e=>{
  if(e.target?.id==='listCity')rememberCity(e.target.value);
  else pendingCity=null;
 },true);
 const has=key=>enabled?.has(key)||false;
 const navFilters=Object.entries(def).filter(([k])=>k!=='grab');
 const enabledLabel=()=>Array.from(enabled||[],k=>def[k][1]).join(' · ');
 const selectionName=()=>mode==='empty'?'선택 없음':mode==='mixed'?(golfChoice?.golfRegion?golfChoice.golfRegion.replace(/^area:/,'')+' · ':'')+enabled.size+'개 선택':def[mode]?.[1]||'';
 function paintFilters(){
  for(const [k,[id,label]] of navFilters){
   const button=byId(id);if(!button)continue;
   button.setAttribute('aria-pressed',String(has(k)));
   button.title=label+(has(k)?' 끄기':' 켜기')+' · 여러 개 선택 가능';
  }
  nav.dataset.filters=enabled===null?'all':mode;
  bar.title=enabledLabel();
 }
 // A custom golf region uses city="all". Restrict other layers to the hubs
 // served by its courses, so adding a hotel never zooms out to the country.
 function regionHubs(city){
  return city==='all'&&mode==='mixed'?golfChoice?.hubs:null;
 }
 function matches(p,city){
  if(!enabled)return true;
  if(mode!=='mixed'&&mode!=='empty'&&mode!=='michelin'&&mode!=='bus')return true;
  const hubs=regionHubs(typeof city==='string'?city:state.city);
  if(hubs&&p.category!=='golf'&&!hubs.has(placeCityKey(p)))return false;
  for(const k of enabled){
   const [,label,cat,sub]=def[k];
   if(p.category===cat&&(k==='golf'?(golfChoice?matchesGolfFilter(p,golfChoice):isGolfCourse(p)):sub==='all'||sub===p.subcategory))return true;
  }
  return false;
 }
 const row=document.createElement('div');row.id='travelQuickNav';row.setAttribute('aria-label','여행 편의 메뉴');
 const bar=document.createElement('div');bar.id='travelQuickStatus';bar.hidden=true;
 const title=document.createElement('strong'),list=document.createElement('button'),clear=document.createElement('button');list.type=clear.type='button';clear.textContent='전체 지도';clear.onclick=()=>clearMode();
 const choices=document.createElement('div');choices.className='busQuickChoices';choices.setAttribute('role','group');choices.setAttribute('aria-label','버스 번호 선택');choices.hidden=true;
 const stopHint=document.createElement('span');stopHint.className='busQuickHint';stopHint.hidden=true;
 bar.append(title,choices,list,clear,stopHint);wrap.append(bar);
 for(const [key,id,label] of [['exchange','quickExchange','환전'],['restaurant','quickRestaurant','식당'],['massage','quickMassage','마사지'],['hotel','quickHotel','호텔'],['golf','quickGolf','골프장'],['grab','quickGrab','그랩'],['bus','quickBus','버스']]){
  const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.onclick=()=>key==='grab'?window.GrabRide?.launchFromCurrent():toggle(key);row.append(b);
 }
 nav.insertBefore(row,byId('mapMenuButton'));window.GrabRide?.syncQuickButton?.();
 function signal(){paintFilters();document.dispatchEvent(new Event('travel-quick-change'));}
 function clearPins(keepForRender=false){
  if(!keepForRender||!mode||mode==='empty'){
   for(const pin of pins)pin.setMap(null);
   pins=[];
  }
  for(const overlay of routeOverlays)overlay.setMap(null);routeOverlays=[];
 }
 // Google drops a pending click if its marker disappears between down and up.
 // Reconcile current pins as we already do for registered business markers.
 function syncQuickPins(rows,busOnly=false){
  const maps=window.google.maps,old=new Map(pins.map(pin=>[pin._quickKey,pin]));
  pins=[];
  for(const {mic,p} of rows){
   const key=JSON.stringify([busOnly,mic,p.id,p.name,+p.lat,+p.lng]);
   let pin=old.get(key);old.delete(key);
   if(!pin){
    pin=new maps.Marker({map:state.map,position:{lat:+p.lat,lng:+p.lng},title:p.name,zIndex:180,optimized:false,
     icon:{path:maps.SymbolPath.CIRCLE,scale:mic||busOnly?11:10,fillColor:mic?'#b32145':'#356eaa',fillOpacity:1,strokeColor:'#fff',strokeWeight:2},
     label:{text:mic?'✦':'B',color:'#fff',fontSize:mic?'15px':'12px',fontWeight:'700'}});
    pin._quickKey=key;
    pin.addListener('click',()=>{
     if(busOnly){openBusList();focusBus(pin._quickPlace,{scroll:true});}
     else if(mic)window.MichelinDirectory.showOnMap(pin._quickPlace);
     else openBusPlace(pin._quickPlace);
    });
   }else if(pin.getMap?.()!==state.map)pin.setMap(state.map);
   pin._quickPlace=p;pins.push(pin);
  }
  for(const pin of old.values())pin.setMap(null);
 }
 function resetMode({replacing=false}={}){
  enabled=null;cancelAnimationFrame(fitFrame);state.golfRegion='';busView='list';expandedStopRoute='';
  cancelAnimationFrame(routeFitFrame);routeFitFrame=0;document.querySelector('.content')?.removeAttribute('data-bus-view');
  mode='';fitNext=false;renderedCity='';michelinIds=null;activeBus='';activeBusRoute='';activeBusStop=-1;
  byId('businessSide')?.removeAttribute('data-travel-mode');clearPins();choices.hidden=true;stopHint.hidden=true;
  if(replacing)return;
  interruptCamera();golfChoice=null;
  if(styledMap&&styledMap===state.map)styledMap.setOptions({styles:null});
  styledMap=null;bar.hidden=true;delete bar.dataset.mode;signal();
 }
 function clearMode(){resetMode();window.BrowseExperience?.selectCategory('all');}
 function isSpecial(){return mode==='michelin'||mode==='bus'||mode==='empty';}
 function busRows(city=state.city){
  const hubs=regionHubs(city);
  const data=hubs?[...hubs].map(key=>EXTRA_DATA[key]):city==='all'?Object.values(EXTRA_DATA):[EXTRA_DATA[city]];
  return data.flatMap(x=>x?.points||[]).filter(x=>x.type==='버스승차'||x.type==='시티투어 버스'||x.name.includes('버스터미널')||x.name.includes('공항버스')).filter(validMapLocation);
 }
 function busRoutes(){
  const hubs=regionHubs(state.city);
  return hubs?[...hubs].flatMap(city=>window.BusRouteData?.listFor(city)||[]):window.BusRouteData?.listFor(state.city)||[];
 }
 function shownBusRoutes(){return activeBusRoute?busRoutes().filter(r=>r.id===activeBusRoute):[];}
 function routeForBusPlace(p){
  const n=String(p?.name||'').match(/(?:시내\s*버스|공항\s*버스|버스|노선)\s*(\d{1,3})\b/);
  return n?busRoutes().find(r=>r.number===n[1])||null:null;
 }
 function unnumberedBusRows(){return busRows().filter(p=>!routeForBusPlace(p));}
 function updateBusBar(){
  if(mode!=='bus')return;
  choices.replaceChildren();const routes=busRoutes(),selected=shownBusRoutes()[0];
  choices.hidden=!routes.length;title.textContent=routes.length?'노선':'버스';list.textContent='목록';clear.textContent='나가기';
  for(const r of routes){
   const b=document.createElement('button');b.type='button';b.className='busQuickNumber';b.textContent=r.number;b.dataset.busQuickRoute=r.id;b.style.setProperty('--route-color',r.color);
   b.setAttribute('aria-label',r.number+'번 버스 노선 보기');b.setAttribute('aria-pressed',String(r.id===activeBusRoute));b.onclick=()=>selectBusRoute(r.id);choices.append(b);
  }
  const stop=selected?.points[activeBusStop];stopHint.hidden=!selected;
  stopHint.textContent=selected?selected.number+'번 · '+(stop?stop.name:'주요 정류장 기준 참고 노선'):'';
 }
 function revealRouteMap(){
  busView='map';
  const side=byId('businessSide'),content=document.querySelector('.content');
  // Close the whole sheet in both layouts, including a previously maximized sheet.
  document.activeElement?.blur?.();
  window.BodySheetDrag?.cancel?.(side);
  if(byId('detail')?.classList.contains('show')&&typeof closeDetailPanel==='function')closeDetailPanel();
  window.MapUX?.dismissSearch();window.ChatDock?.close();
  if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();
  window.ListLayout?.setCollapsed(true);
  side?.classList.remove('mobileOpen','mobileFiltersOpen','menuSized','menuDragging','menuSettling','mobileSheetDragging');
  side?.style.removeProperty('--menu-height');side?.style.removeProperty('--mobile-sheet-drag-height');
  content?.setAttribute('data-bus-view','map');
 }
 function fitBusAfterLayout(){
  cancelAnimationFrame(routeFitFrame);
  routeFitFrame=requestAnimationFrame(()=>{routeFitFrame=requestAnimationFrame(()=>{
   routeFitFrame=0;if(!has('bus')||busView!=='map')return;
   // Fit only after both the list and its drag height have been removed.
   if(typeof refreshMapAfterMobileLayout==='function')refreshMapAfterMobileLayout({force:true});
   fitNext=true;renderMarkers();
  });});
 }
 function openBusPlace(p){
  if(!has('bus')||!p)return false;
  const known=routeForBusPlace(p);if(known){selectBusRoute(known.id);return true;}
  const match=busRows().find(row=>busKey(row)===busKey(p)||row.name===p.name);if(!match)return false;focusBus(match);return true;
 }
 function selectBusRoute(id,{showMap=true}={}){
  if(!has('bus')||!busRoutes().some(r=>r.id===id))return;
  window.DestinationLine?.clear();
  activeBusRoute=id;activeBusStop=-1;activeBus='';expandedStopRoute='';fitNext=true;
  if(showMap)revealRouteMap();fitNext=true;
  renderMarkers();renderBusList();updateBusBar();if(showMap)fitBusAfterLayout();
 }
 function focusBusStop(route,index,{scroll=false}={}){
  if(!has('bus')||!route?.points[index])return;
  cancelAnimationFrame(fitFrame);
  window.DestinationLine?.clear();
  if(activeBusRoute!==route.id){activeBusRoute=route.id;activeBus='';renderMarkers();}
  if(!scroll){cancelAnimationFrame(routeFitFrame);routeFitFrame=0;revealRouteMap();}
  activeBusStop=index;const p=route.points[index],map=state.map;
  if(map){cancelPendingMapWork();map.setCenter({lat:p.lat,lng:p.lng});map.setZoom(16);const rect=byId('businessSide')?.getBoundingClientRect(),mobile=window.innerWidth<=900;if(busView==='list'&&rect?.width&&rect?.height&&(!mobile||byId('businessSide')?.classList.contains('mobileOpen')))map.panBy?.(mobile?0:-Math.round(rect.width/2),mobile?Math.round(rect.height/2):0);}
  renderBusList();updateBusBar();if(scroll)byId('list')?.querySelector('.busRouteStop.is-active')?.scrollIntoView({block:'nearest'});
 }
 function makeRouteLink(url,label){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;return a;}
 function renderBusRouteList(root){
  const routes=busRoutes(),section=document.createElement('section');section.className='busRouteSection';
  const heading=document.createElement('div');heading.className='busRouteHeading';
  const h=document.createElement('strong');h.textContent='버스 노선 목록';heading.append(h);

  section.append(heading);
  const note=document.createElement('p');note.className='busRouteNote';note.textContent=routes.length?'번호를 선택하면 해당 노선이 지도에 표시됩니다. 점선은 주요 정류장 기준 참고 경로입니다.':'이 지역은 확인된 노선도가 아직 없습니다. 아래 승차 위치와 공식 안내를 이용하세요.';section.append(note);
  for(const r of routes){
   const active=r.id===activeBusRoute,button=document.createElement('button');button.type='button';button.className='busRouteChoice'+(active?' is-active':'');button.dataset.busRoute=r.id;button.style.setProperty('--route-color',r.color);button.setAttribute('aria-pressed',String(active));
   const number=document.createElement('span');number.className='busRouteNumber';number.textContent=r.number;
   const main=document.createElement('span');main.className='busRouteName';const name=document.createElement('strong');name.textContent=r.name;const sub=document.createElement('small');sub.textContent=r.summary;main.append(name,sub);
   const arrow=document.createElement('span');arrow.textContent=active?'✓':'›';arrow.setAttribute('aria-hidden','true');
   button.append(number,main,arrow);button.onclick=()=>selectBusRoute(r.id);section.append(button);
  }
  const r=shownBusRoutes()[0];if(r){
    const disclosure=document.createElement('details');disclosure.className='busStopsDisclosure';disclosure.open=expandedStopRoute===r.id;
    const summary=document.createElement('summary');summary.textContent=r.number+'번 주요 정류장 · '+r.points.length+'곳';disclosure.append(summary);
    disclosure.addEventListener('toggle',()=>{if(disclosure.isConnected)expandedStopRoute=disclosure.open?r.id:'';});
    const detail=document.createElement('div');detail.className='busRouteDetail';detail.style.setProperty('--route-color',r.color);
    const head=document.createElement('p');head.className='busRouteDirection';head.textContent=r.number+'번 · '+r.direction+' · 주요 '+(r.points.every(p=>p.kind==='stop')?'정류장':'경유 지점');detail.append(head);
    const boarding=busRows().filter(p=>routeForBusPlace(p)?.id===r.id);
    if(boarding.length){const guide=document.createElement('details');guide.className='busBoardingGuide';const summary=document.createElement('summary');summary.textContent='공항 승차 안내';guide.append(summary);
     for(const p of boarding){const item=document.createElement('div'),head=document.createElement('strong'),desc=document.createElement('p');head.textContent=p.address||p.name;desc.textContent=p.desc||'';item.append(head,desc);if(p.locationNote){const n=document.createElement('small');n.textContent=p.locationNote;item.append(n);}if(p.sourceUrl)item.append(makeRouteLink(p.sourceUrl,'승차 안내 출처'));guide.append(item);}
     detail.append(guide);
    }
    r.points.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='busRouteStop'+(i===activeBusStop?' is-active':'');b.dataset.busStop=String(i);const dot=document.createElement('span');dot.className='busRouteDot';dot.setAttribute('aria-hidden','true');const text=document.createElement('span');text.textContent=p.name;const end=document.createElement('small');end.textContent=i===0?'출발':i===r.points.length-1?'종점 인근':p.kind==='area'?'경유':'지도 보기';b.append(dot,text,end);b.onclick=()=>focusBusStop(r,i);detail.append(b);});
    const links=document.createElement('div');links.className='busRouteSources';links.append(makeRouteLink(r.source,'운행 정보 ↗'),makeRouteLink(r.mapSource,'상세 노선 ↗'));detail.append(links);
    const checked=document.createElement('small');checked.className='busRouteChecked';checked.textContent='2026.12.20 확인 · 정류장·운행 방향은 현장 안내 우선';detail.append(checked);
    disclosure.append(detail);section.append(disclosure);
  }
  root.append(section);
 }
 function drawBusRoutes(bounds){
  const routes=shownBusRoutes(),maps=window.google?.maps;if(!maps)return;
  routes.forEach((route,routeIndex)=>{
   const path=route.points.filter(p=>validMapLocation(p)).map(p=>({lat:p.lat,lng:p.lng}));if(path.length<2)return;
   // Dashed reference geometry: never imply that the straight links follow a road.
   path.forEach(p=>bounds.extend(p));if(maps.Polyline){const line=new maps.Polyline({map:state.map,path,geodesic:false,strokeColor:route.color,strokeOpacity:.05,strokeWeight:5,zIndex:60,clickable:false,icons:[{icon:{path:'M 0,-1 0,1',strokeColor:route.color,strokeOpacity:1,strokeWeight:4,scale:2.3},offset:'0',repeat:'12px'}]});
   routeOverlays.push(line);}
   if(!maps.Marker||!maps.SymbolPath)return;
   const indices=[...route.points.keys()];
   indices.forEach(i=>{
    const p=route.points[i];if(!validMapLocation(p))return;const endpoint=i===0||i===route.points.length-1;
    const pin=new maps.Marker({map:state.map,position:{lat:p.lat,lng:p.lng},title:route.number+'번 · '+p.name,zIndex:endpoint?230:210,optimized:false,icon:{path:maps.SymbolPath.CIRCLE,scale:endpoint?15:5,fillColor:endpoint?route.color:'#fff',fillOpacity:1,strokeColor:endpoint?'#fff':route.color,strokeWeight:endpoint?2:3},...(endpoint?{label:{text:route.number,color:'#fff',fontWeight:'700',fontSize:'11px'}}:{})});
    pin.addListener?.('click',()=>focusBusStop(route,i));routeOverlays.push(pin);
   });
  });
 }
 function reflect(d){
  const match=navFilters.find(([,spec])=>spec[2]===d.cat&&(spec[3]==='all'||spec[3]===d.sub||d.cat==='golf'));
  if(!match)return;
  mode=match[0];enabled=new Set([mode]);bar.hidden=false;bar.dataset.mode=mode;clear.textContent='전체 보기';
  list.hidden=false;list.textContent='목록';list.onclick=()=>window.BrowseExperience?.openCurrentList();
  fitNext=true;signal();
 }
 function toggle(key){
  if(!Object.hasOwn(def,key))return;
  const next=new Set(enabled||[]);
  if(next.has(key))next.delete(key);else next.add(key);
  if(manualCity!==state.city||(!next.has('golf')&&(state.golfRegion||golfChoice?.golfRegion)))manualCity='';
  if(!next.size){interruptCamera();choose(next,{city:categoryCity()});return;}
  const detected=manualCity||deviceCity();
  const request=!detected&&(!pendingCity||Date.now()>pendingCity.until);
  if(detected)pendingCity=null;
  if(request)pendingCity={city:fallbackCity(),until:Date.now()+15000};
  choose(next,{city:categoryCity()});
  // Paint a city immediately. Location permission and GPS must never block a tap.
  if(request)window.DeviceLocation?.requestCity?.();
 }
 function select(key,options={}){
  if(!def[key])return;
  const next=key==='michelin'&&has(key)?new Set(enabled):new Set([key]);
  choose(next,{...options,city:options.city||categoryCity()});
 }
 function choose(next,{city,ids}={}){
  window.MapSearchTrail?.exit();window.MapUX?.dismissSearch();window.ChatDock?.close();window.DestinationLine?.clear();window.NearbyBusinesses?.clear({refresh:false});
  const previousIds=has('michelin')?michelinIds:null;
  if(!next.has('golf'))golfChoice=null;
  else if(mode==='golf'&&state.cat==='golf'){
   const golfRegion=city==='all'?state.golfRegion||'':'';
   golfChoice={sub:state.sub,golfRegion};
   if(golfRegion){
    const courses=db().places.filter(p=>isGolfCourse(p)&&matchesGolfFilter(p,{golfRegion,sub:'all'}));
    golfChoice.hubs=new Set(Object.keys(CITY_DATA).filter(key=>courses.some(p=>p.tags?.includes(CITY_DATA[key].label+'권'))));
   }
  }
  resetMode({replacing:true});if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();
  enabled=next;mode=next.size>1?'mixed':next.size?[...next][0]:'empty';
  fitNext=true;bar.hidden=false;bar.dataset.mode=mode;clear.textContent='전체 보기';
  title.textContent=selectionName();list.textContent='목록';list.hidden=mode==='empty';
  list.onclick=()=>openSpecialList()||window.BrowseExperience?.openCurrentList();
  if(has('michelin')){
   michelinIds=ids===undefined?previousIds:Array.isArray(ids)?new Set(ids):null;
   if(!data&&!loading)loading=Promise.resolve(window.MichelinDirectory.getData()).then(result=>{
     data=result.restaurants;loading=null;
     if(has('michelin')){
      if(cameraActive&&!detailOpen()&&!activeBus&&!activeBusRoute)fitNext=true;
      renderAll();
     }
   }).catch(()=>{loading=null;if(has('michelin')){title.textContent='미쉐린 연결 오류';list.textContent='재시도';list.onclick=()=>choose(new Set(enabled),{city:state.city});}});
  }
  const spec=def[mode],golf=mode==='golf'?golfChoice:null;
  window.BrowseExperience?.selectCategory(spec?.[2]||'all',golf?.sub||spec?.[3]||'all',{city,golfRegion:golf?.golfRegion,showResults:mode!=='empty'});
  signal();
 }
 function extraRows(places,d=state){
  if(!has('michelin')&&!has('bus'))return [];
  if(d.ratingFilter!=='all'||d.benefitFilter!=='all'||(window.PersonalPlaces?.getView()||'all')!=='all')return [];
  const ids=new Set(places.map(p=>String(p.id)));
  const query=String(d.query||'').toLowerCase().trim();
  const visible=p=>validMapLocation(p)&&(!query||(p.name+' '+p.address).toLowerCase().includes(query))&&(!state.nearby||d.city!==state.city||geoDistanceMeters(state.nearby,p)<=state.nearby.radius);
  const hubs=regionHubs(d.city);
  const mic=has('michelin')?(data||[]).filter(p=>(hubs?hubs.has(p.city):d.city==='all'||p.city===d.city)&&(!michelinIds||michelinIds.has(p.id))&&(!p.memberId||(!ids.has(String(p.memberId))&&!window.PersonalPlaces?.isHidden(p.memberId)))&&visible(p)):[];
  const bus=has('bus')&&mode!=='bus'?(activeBusRoute?[]:busRows(d.city).filter(p=>visible(p)&&(!activeBus||busKey(p)===activeBus))):[];
  return [...mic.map(p=>({mic:true,p})),...bus.map(p=>({mic:false,p}))];
 }
 function renderExtras(root,places){
  if(!has('michelin')&&!has('bus'))return;
  const rows=extraRows(places);
  if(rows.length||has('bus')||!data&&has('michelin'))root.querySelector('.empty')?.remove();
  const section=document.createElement('section');section.className='quickExtraList';
  if(has('michelin')){
   const all=document.createElement('button');all.type='button';all.className='michelinFilterShortcut';all.textContent='미쉐린 등급·요리 선택';
   all.onclick=()=>window.MichelinDirectory.open(state.city,{preserve:true});section.append(all);
  }
  if(has('bus'))renderBusRouteList(section);
  for(const {mic,p} of rows){
   const b=document.createElement('button');b.type='button';b.className='quickExtraRow';
   const name=document.createElement('strong'),meta=document.createElement('small');
   name.textContent=p.name;meta.textContent=(mic?'✦ 미쉐린':'버스')+' · '+(p.address||p.type||p.name);
   if(mic)b.dataset.michelinId=p.id;
   b.append(name,meta);b.onclick=()=>mic?window.MichelinDirectory.showOnMap(p,()=>{
    window.BrowseExperience?.openCurrentList();
    const row=[...root.querySelectorAll('.quickExtraRow')].find(node=>node.dataset.michelinId===String(p.id));
    row?.scrollIntoView?.({block:'center',inline:'nearest'});
   }):openBusPlace(p);section.append(b);
  }
  root.prepend(section);
 }
 function busKey(p){return [p.name,p.lat,p.lng].join('|');}
 function focusBus(p,{scroll=false}={}){
  cancelAnimationFrame(fitFrame);
  const route=routeForBusPlace(p);if(route){selectBusRoute(route.id);return;}
  window.DestinationLine?.clear();activeBusRoute='';activeBus=busKey(p);activeBusStop=-1;renderMarkers();updateBusBar();
  const map=state.map;if(map){cancelPendingMapWork();map.setCenter({lat:Number(p.lat),lng:Number(p.lng)});map.setZoom(16);
   const side=byId('businessSide'),rect=side?.getBoundingClientRect(),mobile=window.innerWidth<=900;
   if(rect&&rect.width&&rect.height)map.panBy?.(mobile?0:-Math.round(rect.width/2),mobile?Math.round(rect.height/2):0);
  }
  renderBusList();if(scroll)byId('list')?.querySelector('.quickBusItem.is-active')?.scrollIntoView({block:'nearest'});
 }
 function renderBusList(){
  if(mode!=='bus')return false;
  const side=byId('businessSide'),root=byId('list');if(!side||!root)return false;
  side.dataset.travelMode='bus';const rows=unnumberedBusRows();
  root.replaceChildren();const routes=busRoutes();byId('count').textContent=routes.length?routes.length+'개 노선 · '+rows.length+'곳':rows.length+'개 버스 위치';const mobileCount=byId('mobileListCount');if(mobileCount)mobileCount.textContent=rows.length;
  renderBusRouteList(root);
  if(rows.length){const h=document.createElement('h3');h.className='quickBusLocationTitle';h.textContent='승차 위치 · 터미널';root.append(h);}
  for(const p of rows){
   const active=busKey(p)===activeBus,article=document.createElement('article');article.className='quickBusItem'+(active?' is-active':'');
   const b=document.createElement('button');b.type='button';b.className='quickBusRow';b.setAttribute('aria-expanded',String(active));
   const icon=document.createElement('span');icon.className='quickBusIcon';icon.textContent='B';icon.setAttribute('aria-hidden','true');
   const copy=document.createElement('span'),name=document.createElement('strong'),meta=document.createElement('small');name.textContent=p.name;meta.textContent=p.address||p.type||'버스 승차 위치';copy.append(name,meta);const arrow=document.createElement('span');arrow.textContent=active?'⌄':'›';arrow.setAttribute('aria-hidden','true');b.append(icon,copy,arrow);
   b.onclick=()=>{if(active){activeBus='';fitNext=true;renderMarkers();renderBusList();}else focusBus(p);};article.append(b);
   if(active){
    const detail=document.createElement('div');detail.className='quickBusDetails';
    if(p.desc){const desc=document.createElement('p');desc.textContent=p.desc;detail.append(desc);}
    const actions=document.createElement('div');actions.className='quickBusActions';

    if(p.sourceUrl){try{const u=new URL(p.sourceUrl);if(u.protocol==='https:'){const a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='공식 안내 ↗';actions.append(a);}}catch{}}
    detail.append(actions);article.append(detail);
   }
   root.append(article);
  }
  if(!rows.length&&!routes.length){const empty=document.createElement('div');empty.className='empty';empty.textContent='이 지역에 등록된 버스 위치가 없습니다.';root.append(empty);}
  const a=document.createElement('a');a.className='quickBusGuide';a.href='./guide/materials/';a.textContent='공항·시외 교통 여행자료 ↗';root.append(a);
  window.BrowseExperience?.sync();return true;
 }
 function openBusList(){if(mode==='mixed'){busView='list';document.querySelector('.content')?.removeAttribute('data-bus-view');window.BrowseExperience?.openCurrentList();renderList();return;}busView='list';expandedStopRoute='';cancelAnimationFrame(routeFitFrame);routeFitFrame=0;document.querySelector('.content')?.removeAttribute('data-bus-view');window.BrowseExperience?.openCurrentList();renderBusList();byId('list').scrollTop=0;if(activeBusRoute){fitNext=true;renderMarkers();}}
 function openSpecialList(){if(has('bus')){openBusList();return true;}return false;}
 function focusCity(key=cameraCity()||state.city){
  const map=state.map,city=CITY_DATA[key];
  if(!map||!city||detailOpen())return;
  cancelPendingMapWork();
  if(map.moveCamera)map.moveCamera({center:city.center,zoom:city.zoom});
  else {map.setCenter?.(city.center);map.setZoom?.(city.zoom);}
 }
 function fitBusinesses(visible,extras){
  if(!state.map)return;
  if(state.sharedDbLoading){
   const key=cameraCity()||state.city;
   if(renderedCity!==key){renderedCity=key;focusCity(key);}
   return;
  }
  fitNext=false;cancelAnimationFrame(fitFrame);
  fitFrame=requestAnimationFrame(()=>{
   if(!mode||mode==='bus'||detailOpen()||!state.map)return;
   // Camera bounds are a separate collection. The full venue and overlay
   // collections remain available when the user pans across the country.
   const city=cameraCity();
   const rows=localRows([...visible,...extras.map(r=>r.p),...(has('bus')?shownBusRoutes().flatMap(r=>r.points):[])].filter(validMapLocation),city);
   if(!rows.length||!window.google?.maps?.LatLngBounds){focusCity(city||state.city);return;}
   const bounds=new google.maps.LatLngBounds();
   if(city)bounds.extend(CITY_DATA[city].center);
   rows.forEach(p=>bounds.extend({lat:+p.lat,lng:+p.lng}));
   const side=byId('businessSide'),mobile=window.innerWidth<=900;
   const rect=side.getBoundingClientRect(),mapRect=state.map.getDiv().getBoundingClientRect();
   const h=mobile&&side.classList.contains('mobileOpen')?Math.round(rect.height):0;
   const w=mobile||document.querySelector('.content')?.classList.contains('desktopListCollapsed')?0:Math.round(rect.width);
   // Keep the flag visible above the pin tip after the sheet settles.
   const top=mobile?Math.max(98,Math.ceil(bar.getBoundingClientRect().bottom-mapRect.top)+44):88;
   const pad={top,bottom:mobile?Math.max(25,Math.min(h+25,mapRect.height-top-85)):45,left:mobile?24:Math.max(30,w+20),right:mobile?62:30};
   cancelPendingMapWork();
   const token=++viewToken,map=state.map;
   if(rows.length===1)google.maps.event?.addListenerOnce(map,'idle',()=>{if(token===viewToken&&state.map===map&&!detailOpen()&&map.getZoom()>14)map.setZoom(14);});
   state.map.fitBounds(bounds,pad);
  });
 }
 function fitCurrent(){
  if(!mode||mode==='empty'||detailOpen()||!state.map)return;
  if(mode==='bus'){
   if(!activeBus&&!activeBusRoute)fitBus(unnumberedBusRows(),[]);
   return;
  }
  const rows=items();fitNext=true;fitBusinesses(rows,extraRows(rows));
 }
 function renderSpecial(){
  if(mode)observeMap();
  if(mode&&detailOpen()&&cameraActive)interruptCamera();
  if(mode&&state.map?.setOptions&&styledMap!==state.map){state.map.setOptions({styles:[{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',elementType:'labels.icon',stylers:[{visibility:'off'}]}]});styledMap=state.map;}
  if(mode==='empty'){fitNext=false;return true;}
  if(mode&&mode!=='bus'){
   const visible=items(),extras=extraRows(visible);
   title.textContent=selectionName()+((state.sharedDbLoading||has('michelin')&&!data)?' 불러오는 중…':' '+(visible.length+extras.length)+'곳');
   if(window.google?.maps?.Marker&&state.map){
    const maps=window.google.maps;
    if(has('bus')&&activeBusRoute)drawBusRoutes(new maps.LatLngBounds());
    syncQuickPins(extras);
   }
   if(fitNext)fitBusinesses(visible,extras);
  }
  if(mode!=='bus')return isSpecial();
  const routes=shownBusRoutes();updateBusBar();
  if(!window.google?.maps?.Marker||!state.map)return true;
  const fit=fitNext;renderedCity=state.city;fitNext=false;
  const bounds=new google.maps.LatLngBounds();
  drawBusRoutes(bounds);
  const visibleRows=activeBusRoute?[]:activeBus?busRows().filter(p=>busKey(p)===activeBus):unnumberedBusRows();
  syncQuickPins(visibleRows.map(p=>({mic:false,p})),true);
  if(fit)fitBus(visibleRows,routes,bounds);
  return true;
 }
 function fitBus(visibleRows,routes,routeBounds){
  cancelAnimationFrame(fitFrame);
  fitFrame=requestAnimationFrame(()=>{
    if(mode!=='bus'||!state.map||detailOpen()||activeBusStop>=0)return;
    const city=cameraCity(),rows=localRows(visibleRows,city);
    if((!rows.length&&!routes.length)||!window.google?.maps?.LatLngBounds){focusCity(city||state.city);return;}
    const bounds=routeBounds||new google.maps.LatLngBounds();
    if(city)bounds.extend(CITY_DATA[city].center);
    for(const p of rows)bounds.extend({lat:+p.lat,lng:+p.lng});
    cancelPendingMapWork();
    const mobile=window.innerWidth<=900,side=byId('businessSide'),show=busView==='list';
    const top=Math.max(125,Math.ceil(bar.getBoundingClientRect().bottom-wrap.getBoundingClientRect().top+28));
    const bottom=show&&mobile&&side?.classList.contains('mobileOpen')?Math.min(Math.round(wrap.clientHeight*.52)+35,Math.max(65,wrap.clientHeight-top-85)):65;
    const left=show&&!mobile&&!document.querySelector('.content')?.classList.contains('desktopListCollapsed')?Math.min(420,Math.max(35,(side?.getBoundingClientRect().width||385)+30)):35;
    state.map.fitBounds(bounds,{top,bottom,left,right:35});
    if(!routes.length&&rows.length===1&&state.map.getZoom()>16)state.map.setZoom(16);
  });
 }
 paintFilters();
 function changeCity(city){
  rememberCity(city);
  if(!mode)return false;
  if(has('michelin'))michelinIds=null;
  if(mode==='golf'){
   byId('golfRegion').value=city;byId('golfRegion').dispatchEvent(new Event('change',{bubbles:true}));
  }else choose(new Set(enabled),{city});
  return true;
 }
 window.TravelQuick={forEachPin:fn=>{pins.forEach(fn);routeOverlays.forEach(fn);},reflect,matches,extraRows,renderExtras,toggle,selectionName,has,rememberCity,categoryCity,cameraCity,localRows,focusCity,prepareFit,fitCurrent,
  isFiltered:()=>enabled!==null,isMixed:()=>mode==='mixed',isEmpty:()=>mode==='empty',selectGolf:city=>select('golf',{city}),selectMichelin:()=>window.MichelinDirectory?.open(['hcmc','hanoi','danang'].includes(state.city)?state.city:'all'),selectMichelinMap:options=>{if(options?.city)rememberCity(options.city);select('michelin',options);},clearMode,resetMode,clearPins,renderSpecial,isSpecial,hasMode:()=>!!mode,isBusMode:()=>mode==='bus',busCount:()=>unnumberedBusRows().length,openBusPlace,routeCount:()=>busRoutes().length,renderBusList,changeCity,activeNavId:()=>def[mode]?.[0],openSpecialList};
 // Open a region link after the initial desktop/mobile navigation reset.
 const golfKey=new URLSearchParams(location.search).get('golf');
 if(golfKey==='all'||Object.hasOwn(CITY_DATA,golfKey)){
  const start=()=>{rememberCity(golfKey);select('golf',{city:golfKey});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 }
 // The desktop list toggle must be able to reopen the explicit map-only bus view.
 byId('desktopListToggle')?.addEventListener('click',e=>{if(has('bus')&&busView==='map'){e.preventDefault();e.stopImmediatePropagation();openBusList();}},true);
 // Manual category selection supersedes a travel mode; city changes keep it.
 document.addEventListener('change',e=>{if(e.target?.matches?.('#mapQuickCategory,[data-browse-filter="category"]')&&mode)resetMode();else if(e.target?.id==='mapQuickCity'&&mode==='michelin')michelinIds=null;},true);
 document.addEventListener('click',e=>{
  const chip=e.target?.closest?.('#cityChips [data-city]');if(chip)rememberCity(chip.dataset.city);
  if(e.target?.closest?.('#searchBtn,#browseClear,[data-place-result]')&&mode)resetMode();
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='searchInput'&&!e.isComposing&&mode)resetMode();},true);
})();
