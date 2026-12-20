/* A single map category scope and visible shortcuts. Michelin pins use reviewed static coordinates. */
(()=>{
 const byId=id=>document.getElementById(id),nav=byId('mapBottomNav'),wrap=document.querySelector('.mapwrap');
 if(!nav||!wrap)return;
 let mode='',pins=[],data=null,loading=null,fitNext=false,renderedCity='',michelinIds=null,activeBus='',activeBusRoute='',activeBusStop=-1,routeOverlays=[],styledMap=null,styledMode='';
 const def={exchange:['quickExchange','환전','exchange','all'],restaurant:['quickRestaurant','식당','restaurant','all'],massage:['quickMassage','마사지','spa','all'],hotel:['quickHotel','호텔','stay','호텔'],bus:['quickBus','버스'],michelin:['cleanMichelin','미쉐린']};
 const row=document.createElement('div');row.id='travelQuickNav';row.setAttribute('aria-label','여행 편의 메뉴');
 const bar=document.createElement('div');bar.id='travelQuickStatus';bar.hidden=true;
 const title=document.createElement('strong'),list=document.createElement('button'),clear=document.createElement('button');list.type=clear.type='button';clear.textContent='전체 지도';clear.onclick=()=>clearMode();bar.append(title,list,clear);wrap.append(bar);
 for(const [key,id,label] of [['exchange','quickExchange','환전'],['restaurant','quickRestaurant','식당'],['massage','quickMassage','마사지'],['hotel','quickHotel','호텔'],['grab','quickGrab','그랩'],['bus','quickBus','버스']]){
  const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.onclick=()=>key==='grab'?window.GrabRide?.launchFromCurrent():select(key);row.append(b);
 }
 nav.insertBefore(row,byId('mapMenuButton'));window.GrabRide?.syncQuickButton?.();
 function signal(){document.dispatchEvent(new Event('travel-quick-change'));}
 function clearPins(){for(const pin of pins)pin.setMap(null);pins=[];for(const overlay of routeOverlays)overlay.setMap(null);routeOverlays=[];}
 function resetMode(){if(mode&&state.map?.setOptions)state.map.setOptions({styles:null});styledMap=null;styledMode='';mode='';fitNext=false;renderedCity='';michelinIds=null;activeBus='';activeBusRoute='';activeBusStop=-1;byId('businessSide')?.removeAttribute('data-travel-mode');clearPins();bar.hidden=true;signal();}
 function clearMode(){resetMode();window.BrowseExperience?.selectCategory('all');}
 function isSpecial(){return mode==='michelin'||mode==='bus';}
 function busRows(){
  const data=state.city==='all'?Object.values(EXTRA_DATA):[EXTRA_DATA[state.city]];
  return data.flatMap(x=>x?.points||[]).filter(x=>x.type==='버스승차'||x.type==='시티투어 버스'||x.name.includes('버스터미널')||x.name.includes('공항버스')).filter(validMapLocation);
 }
 function busRoutes(){return window.BusRouteData?.listFor(state.city)||[];}
 function shownBusRoutes(){return activeBusRoute?busRoutes().filter(r=>r.id===activeBusRoute):busRoutes();}
 function selectBusRoute(id=''){
  if(mode!=='bus'||(id&&!busRoutes().some(r=>r.id===id)))return;
  activeBusRoute=id;activeBusStop=-1;activeBus='';fitNext=true;
  renderMarkers();renderBusList();
 }
 function focusBusStop(route,index,{scroll=false}={}){
  if(mode!=='bus'||!route?.points[index])return;
  if(activeBusRoute!==route.id){activeBusRoute=route.id;activeBus='';renderMarkers();}
  activeBusStop=index;const p=route.points[index],map=state.map;
  if(map){cancelPendingMapWork();map.setCenter({lat:p.lat,lng:p.lng});map.setZoom(16);const rect=byId('businessSide')?.getBoundingClientRect(),mobile=window.innerWidth<=900;if(rect?.width&&rect?.height)map.panBy?.(mobile?0:-Math.round(rect.width/2),mobile?Math.round(rect.height/2):0);}
  renderBusList();if(scroll)byId('list')?.querySelector('.busRouteStop.is-active')?.scrollIntoView({block:'nearest'});
 }
 function makeRouteLink(url,label){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;return a;}
 function renderBusRouteList(root){
  const routes=busRoutes(),section=document.createElement('section');section.className='busRouteSection';
  const heading=document.createElement('div');heading.className='busRouteHeading';
  const h=document.createElement('strong');h.textContent='버스 노선도';heading.append(h);
  if(activeBusRoute){const all=document.createElement('button');all.type='button';all.className='busRouteAll';all.textContent='전체 노선';all.onclick=()=>selectBusRoute();heading.append(all);}
  section.append(heading);
  const note=document.createElement('p');note.className='busRouteNote';note.textContent=routes.length?'점선은 주요 경유지 연결 · 실제 도로 경로와 다를 수 있음':'이 지역은 확인된 노선도가 아직 없습니다. 아래 승차 위치와 공식 안내를 이용하세요.';section.append(note);
  for(const r of routes){
   const active=r.id===activeBusRoute,button=document.createElement('button');button.type='button';button.className='busRouteChoice'+(active?' is-active':'');button.dataset.busRoute=r.id;button.style.setProperty('--route-color',r.color);button.setAttribute('aria-pressed',String(active));
   const number=document.createElement('span');number.className='busRouteNumber';number.textContent=r.number;
   const main=document.createElement('span');main.className='busRouteName';const name=document.createElement('strong');name.textContent=r.name;const sub=document.createElement('small');sub.textContent=r.summary;main.append(name,sub);
   const arrow=document.createElement('span');arrow.textContent=active?'✓':'›';arrow.setAttribute('aria-hidden','true');
   button.append(number,main,arrow);button.onclick=()=>selectBusRoute(active?'':r.id);section.append(button);
   if(active){
    const detail=document.createElement('div');detail.className='busRouteDetail';detail.style.setProperty('--route-color',r.color);
    const head=document.createElement('p');head.className='busRouteDirection';head.textContent=r.direction+' · 주요 '+(r.points.every(p=>p.kind==='stop')?'정류장':'경유 지점');detail.append(head);
    r.points.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='busRouteStop'+(i===activeBusStop?' is-active':'');b.dataset.busStop=String(i);const dot=document.createElement('span');dot.className='busRouteDot';dot.setAttribute('aria-hidden','true');const text=document.createElement('span');text.textContent=p.name;const end=document.createElement('small');end.textContent=i===0?'출발':i===r.points.length-1?'종점 인근':p.kind==='area'?'경유':'지도 보기';b.append(dot,text,end);b.onclick=()=>focusBusStop(r,i);detail.append(b);});
    const links=document.createElement('div');links.className='busRouteSources';links.append(makeRouteLink(r.source,'운행 정보 ↗'),makeRouteLink(r.mapSource,'상세 노선 ↗'));detail.append(links);
    const checked=document.createElement('small');checked.className='busRouteChecked';checked.textContent='2026.12.20 확인 · 정류장·운행 방향은 현장 안내 우선';detail.append(checked);
    section.append(detail);
   }
  }
  root.append(section);
 }
 function drawBusRoutes(bounds){
  const routes=shownBusRoutes(),maps=window.google?.maps;if(!maps)return;
  routes.forEach((route,routeIndex)=>{
   const path=route.points.filter(p=>validMapLocation(p)).map(p=>({lat:p.lat,lng:p.lng}));if(path.length<2)return;
   // Dashed reference geometry: never imply that the straight links follow a road.
   path.forEach(p=>bounds.extend(p));if(maps.Polyline){const line=new maps.Polyline({map:state.map,path,geodesic:false,strokeColor:route.color,strokeOpacity:.1,strokeWeight:6,zIndex:60+routeIndex,clickable:true,icons:[{icon:{path:'M 0,-1 0,1',strokeColor:route.color,strokeOpacity:1,strokeWeight:4,scale:2.3},offset:routeIndex%2?'7px':'0',repeat:'14px'}]});
   line.addListener?.('click',()=>selectBusRoute(route.id));routeOverlays.push(line);}
   if(!maps.Marker||!maps.SymbolPath)return;
   const indices=activeBusRoute?[...route.points.keys()]:[0,route.points.length-1];
   indices.forEach(i=>{
    const p=route.points[i];if(!validMapLocation(p))return;const endpoint=i===0||i===route.points.length-1;
    const pin=new maps.Marker({map:state.map,position:{lat:p.lat,lng:p.lng},title:route.number+'번 · '+p.name,zIndex:endpoint?230:210,optimized:false,icon:{path:maps.SymbolPath.CIRCLE,scale:endpoint?15:5,fillColor:endpoint?route.color:'#fff',fillOpacity:1,strokeColor:endpoint?'#fff':route.color,strokeWeight:endpoint?2:3},...(endpoint?{label:{text:route.number,color:'#fff',fontWeight:'700',fontSize:'11px'}}:{})});
    pin.addListener?.('click',()=>{openBusList();if(activeBusRoute===route.id)focusBusStop(route,i,{scroll:true});else selectBusRoute(route.id);});routeOverlays.push(pin);
   });
  });
 }
 function select(key,{city,ids}={}){
  if(!def[key])return;window.MapSearchTrail?.exit();window.MapUX?.dismissSearch();window.ChatDock?.close();window.DestinationLine?.clear();window.NearbyBusinesses?.clear({refresh:false});
  resetMode();if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();mode=key;fitNext=true;bar.hidden=false;if(key==='michelin'&&Array.isArray(ids))michelinIds=new Set(ids);
  title.textContent=def[key][1];list.textContent='목록';list.onclick=()=>openSpecialList()||window.BrowseExperience?.openCurrentList();
  if(key==='michelin'){
   if(!data&&!loading)loading=Promise.resolve(window.MichelinDirectory.getData()).then(result=>{data=result.restaurants;loading=null;if(mode==='michelin'){fitNext=true;renderMarkers();}}).catch(()=>{loading=null;if(mode==='michelin'){title.textContent='미쉐린 불러오기 실패';list.textContent='다시 시도';list.onclick=()=>select('michelin');}});
   title.textContent=data?'미쉐린':'미쉐린 불러오는 중…';
  }
  window.BrowseExperience?.selectCategory(def[key][2]||'all',def[key][3]||'all',{city,showResults:key!=='michelin'});signal();
 }
 function busKey(p){return [p.name,p.lat,p.lng].join('|');}
 function focusBus(p,{scroll=false}={}){
  if(activeBusRoute){activeBusRoute='';activeBusStop=-1;renderMarkers();}
  activeBus=busKey(p);activeBusStop=-1;
  const map=state.map;if(map){cancelPendingMapWork();map.setCenter({lat:Number(p.lat),lng:Number(p.lng)});map.setZoom(16);
   const side=byId('businessSide'),rect=side?.getBoundingClientRect(),mobile=window.innerWidth<=900;
   if(rect&&rect.width&&rect.height)map.panBy?.(mobile?0:-Math.round(rect.width/2),mobile?Math.round(rect.height/2):0);
  }
  renderBusList();if(scroll)byId('list')?.querySelector('.quickBusItem.is-active')?.scrollIntoView({block:'nearest'});
 }
 function renderBusList(){
  if(mode!=='bus')return false;
  const side=byId('businessSide'),root=byId('list');if(!side||!root)return false;
  side.dataset.travelMode='bus';const rows=busRows();
  root.replaceChildren();const routes=busRoutes();byId('count').textContent=routes.length?routes.length+'개 노선 · '+rows.length+'곳':rows.length+'개 버스 위치';const mobileCount=byId('mobileListCount');if(mobileCount)mobileCount.textContent=rows.length;
  renderBusRouteList(root);
  if(rows.length){const h=document.createElement('h3');h.className='quickBusLocationTitle';h.textContent='승차 위치 · 터미널';root.append(h);}
  for(const p of rows){
   const active=busKey(p)===activeBus,article=document.createElement('article');article.className='quickBusItem'+(active?' is-active':'');
   const b=document.createElement('button');b.type='button';b.className='quickBusRow';b.setAttribute('aria-expanded',String(active));
   const icon=document.createElement('span');icon.className='quickBusIcon';icon.textContent='B';icon.setAttribute('aria-hidden','true');
   const copy=document.createElement('span'),name=document.createElement('strong'),meta=document.createElement('small');name.textContent=p.name;meta.textContent=p.address||p.type||'버스 승차 위치';copy.append(name,meta);const arrow=document.createElement('span');arrow.textContent=active?'⌄':'›';arrow.setAttribute('aria-hidden','true');b.append(icon,copy,arrow);
   b.onclick=()=>{if(active){activeBus='';renderBusList();}else focusBus(p);};article.append(b);
   if(active){
    const detail=document.createElement('div');detail.className='quickBusDetails';
    if(p.desc){const desc=document.createElement('p');desc.textContent=p.desc;detail.append(desc);}
    const actions=document.createElement('div');actions.className='quickBusActions';
    const route=document.createElement('button');route.className='btn primary';route.type='button';route.textContent='길찾기';route.onclick=()=>window.DestinationLine?.openFor(p);actions.append(route);
    if(p.sourceUrl){try{const u=new URL(p.sourceUrl);if(u.protocol==='https:'){const a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='공식 안내 ↗';actions.append(a);}}catch{}}
    detail.append(actions);article.append(detail);
   }
   root.append(article);
  }
  if(!rows.length&&!routes.length){const empty=document.createElement('div');empty.className='empty';empty.textContent='이 지역에 등록된 버스 위치가 없습니다.';root.append(empty);}
  const a=document.createElement('a');a.className='quickBusGuide';a.href='./guide/materials/';a.textContent='공항·시외 교통 여행자료 ↗';root.append(a);
  window.BrowseExperience?.sync();return true;
 }
 function openBusList(){window.BrowseExperience?.openCurrentList();renderBusList();}
 function openSpecialList(){if(mode==='michelin'){window.MichelinDirectory?.open(state.city,{preserve:true});return true;}if(mode==='bus'){openBusList();return true;}return false;}
 function renderSpecial(){
  if(mode&&state.map?.setOptions&&(styledMap!==state.map||styledMode!==mode)){state.map.setOptions({styles:[{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',elementType:'labels.icon',stylers:[{visibility:mode==='bus'?'on':'off'}]}]});styledMap=state.map;styledMode=mode;}
  if(!isSpecial()){if(mode)title.textContent=def[mode][1]+' '+items().length+'곳';return false;}
  const rows=mode==='michelin'?(data||[]).filter(p=>(state.city==='all'||p.city===state.city)&&(!michelinIds||michelinIds.has(p.id))):busRows();
  const routes=mode==='bus'?shownBusRoutes():[];title.textContent=mode==='bus'?(activeBusRoute&&routes[0]?routes[0].number+'번 노선':(routes.length?'버스 노선 '+routes.length+'개':'버스 '+rows.length+'곳')):mode==='michelin'&&!data?'미쉐린 불러오는 중…':def[mode][1]+' '+rows.length+'곳';
  if(!window.google?.maps?.Marker||!state.map)return true;
  const fit=fitNext||renderedCity!==state.city;renderedCity=state.city;fitNext=false;
  const bounds=new google.maps.LatLngBounds();
  if(mode==='bus')drawBusRoutes(bounds);
  const visibleRows=mode==='bus'&&activeBusRoute?[]:rows;
  for(const p of visibleRows){
   const loc={lat:Number(p.lat),lng:Number(p.lng)};if(!validMapLocation(p))continue;
   const mic=mode==='michelin';
   const pin=new google.maps.Marker({map:state.map,position:loc,title:p.name,zIndex:180,optimized:false,icon:{path:google.maps.SymbolPath.CIRCLE,scale:mic?12:11,fillColor:mic?'#b32145':'#356eaa',fillOpacity:1,strokeColor:'#fff',strokeWeight:2},label:{text:mic?'✦':'B',color:'#fff',fontSize:mic?'16px':'12px',fontWeight:'700'}});
   pin.addListener('click',()=>mic?window.MichelinDirectory.showOnMap(p):(openBusList(),focusBus(p,{scroll:true})));pins.push(pin);bounds.extend(loc);
  }
  if(fit&&(visibleRows.length||routes.length)){cancelPendingMapWork();const bus=mode==='bus',mobile=window.innerWidth<=900,side=byId('businessSide'),rect=side?.getBoundingClientRect();state.map.fitBounds(bounds,{top:100,bottom:bus&&mobile?Math.round(wrap.clientHeight*.52)+35:75,left:bus&&!mobile?Math.min(420,Math.max(35,(rect?.width||385)+30)):35,right:35});if(!routes.length&&visibleRows.length===1&&state.map.getZoom()>16)state.map.setZoom(16);}
  return true;
 }
 window.TravelQuick={selectMichelin:()=>window.MichelinDirectory?.open(['hcmc','hanoi','danang'].includes(state.city)?state.city:'all'),selectMichelinMap:options=>select('michelin',options),clearMode,resetMode,clearPins,renderSpecial,isSpecial,hasMode:()=>!!mode,isBusMode:()=>mode==='bus',busCount:()=>busRows().length,routeCount:()=>busRoutes().length,renderBusList,changeCity:city=>{if(!mode||mode==='michelin')return false;select(mode,{city});return true;},activeNavId:()=>def[mode]?.[0],openSpecialList};
 // Manual category selection supersedes a travel mode; city changes keep it.
 document.addEventListener('change',e=>{if(e.target?.matches?.('#mapQuickCategory,[data-browse-filter="category"],#browseCategory')&&mode)resetMode();else if(e.target?.id==='mapQuickCity'&&mode==='michelin')michelinIds=null;},true);
 document.addEventListener('click',e=>{if(e.target?.closest?.('#searchBtn,#browseClear')&&mode)resetMode();},true);
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='searchInput'&&!e.isComposing&&mode)resetMode();},true);
})();
