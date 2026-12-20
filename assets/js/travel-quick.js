/* A single map category scope and visible shortcuts. Michelin pins use reviewed static coordinates. */
(()=>{
 const byId=id=>document.getElementById(id),nav=byId('mapBottomNav'),wrap=document.querySelector('.mapwrap');
 if(!nav||!wrap)return;
 let mode='',pins=[],data=null,loading=null,fitNext=false,renderedCity='',michelinIds=null,activeBus='',styledMap=null,styledMode='';
 const def={exchange:['quickExchange','환전','exchange','all'],restaurant:['quickRestaurant','식당','restaurant','all'],massage:['quickMassage','마사지','spa','all'],hotel:['quickHotel','호텔','stay','호텔'],bus:['quickBus','버스'],michelin:['cleanMichelin','미쉐린']};
 const row=document.createElement('div');row.id='travelQuickNav';row.setAttribute('aria-label','여행 편의 메뉴');
 const bar=document.createElement('div');bar.id='travelQuickStatus';bar.hidden=true;
 const title=document.createElement('strong'),list=document.createElement('button'),clear=document.createElement('button');list.type=clear.type='button';clear.textContent='전체 지도';clear.onclick=()=>clearMode();bar.append(title,list,clear);wrap.append(bar);
 for(const [key,id,label] of [['exchange','quickExchange','환전'],['restaurant','quickRestaurant','식당'],['massage','quickMassage','마사지'],['hotel','quickHotel','호텔'],['grab','quickGrab','그랩'],['bus','quickBus','버스']]){
  const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.onclick=()=>key==='grab'?window.GrabRide?.launchFromCurrent():select(key);row.append(b);
 }
 nav.insertBefore(row,byId('mapMenuButton'));window.GrabRide?.syncQuickButton?.();
 function signal(){document.dispatchEvent(new Event('travel-quick-change'));}
 function clearPins(){for(const pin of pins)pin.setMap(null);pins=[];}
 function resetMode(){if(mode&&state.map?.setOptions)state.map.setOptions({styles:null});styledMap=null;styledMode='';mode='';fitNext=false;renderedCity='';michelinIds=null;activeBus='';byId('businessSide')?.removeAttribute('data-travel-mode');clearPins();bar.hidden=true;signal();}
 function clearMode(){resetMode();window.BrowseExperience?.selectCategory('all');}
 function isSpecial(){return mode==='michelin'||mode==='bus';}
 function busRows(){
  const data=state.city==='all'?Object.values(EXTRA_DATA):[EXTRA_DATA[state.city]];
  return data.flatMap(x=>x?.points||[]).filter(x=>x.type==='버스승차'||x.type==='시티투어 버스'||x.name.includes('버스터미널')||x.name.includes('공항버스')).filter(validMapLocation);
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
  activeBus=busKey(p);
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
  root.replaceChildren();byId('count').textContent=rows.length+'개 버스 위치';const mobileCount=byId('mobileListCount');if(mobileCount)mobileCount.textContent=rows.length;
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
  if(!rows.length){const empty=document.createElement('div');empty.className='empty';empty.textContent='이 지역에 등록된 버스 위치가 없습니다.';root.append(empty);}
  const a=document.createElement('a');a.className='quickBusGuide';a.href='./guide/materials/';a.textContent='공항·시외 교통 여행자료 ↗';root.append(a);
  window.BrowseExperience?.sync();return true;
 }
 function openBusList(){window.BrowseExperience?.openCurrentList();renderBusList();}
 function openSpecialList(){if(mode==='michelin'){window.MichelinDirectory?.open(state.city,{preserve:true});return true;}if(mode==='bus'){openBusList();return true;}return false;}
 function renderSpecial(){
  if(mode&&state.map?.setOptions&&(styledMap!==state.map||styledMode!==mode)){state.map.setOptions({styles:[{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',elementType:'labels.icon',stylers:[{visibility:mode==='bus'?'on':'off'}]}]});styledMap=state.map;styledMode=mode;}
  if(!isSpecial()){if(mode)title.textContent=def[mode][1]+' '+items().length+'곳';return false;}
  const rows=mode==='michelin'?(data||[]).filter(p=>(state.city==='all'||p.city===state.city)&&(!michelinIds||michelinIds.has(p.id))):busRows();
  title.textContent=mode==='michelin'&&!data?'미쉐린 불러오는 중…':def[mode][1]+' '+rows.length+'곳';
  if(!window.google?.maps?.Marker||!state.map)return true;
  const fit=fitNext||renderedCity!==state.city;renderedCity=state.city;fitNext=false;
  const bounds=new google.maps.LatLngBounds();
  for(const p of rows){
   const loc={lat:Number(p.lat),lng:Number(p.lng)};if(!validMapLocation(p))continue;
   const mic=mode==='michelin';
   const pin=new google.maps.Marker({map:state.map,position:loc,title:p.name,zIndex:180,optimized:false,icon:{path:google.maps.SymbolPath.CIRCLE,scale:mic?12:11,fillColor:mic?'#b32145':'#356eaa',fillOpacity:1,strokeColor:'#fff',strokeWeight:2},label:{text:mic?'✦':'B',color:'#fff',fontSize:mic?'16px':'12px',fontWeight:'700'}});
   pin.addListener('click',()=>mic?window.MichelinDirectory.showOnMap(p):(openBusList(),focusBus(p,{scroll:true})));pins.push(pin);bounds.extend(loc);
  }
  if(fit&&rows.length){cancelPendingMapWork();const bus=mode==='bus',mobile=window.innerWidth<=900,side=byId('businessSide'),rect=side?.getBoundingClientRect();state.map.fitBounds(bounds,{top:100,bottom:bus&&mobile?Math.round(wrap.clientHeight*.52)+35:75,left:bus&&!mobile?Math.min(420,Math.max(35,(rect?.width||385)+30)):35,right:35});if(rows.length===1&&state.map.getZoom()>16)state.map.setZoom(16);}
  return true;
 }
 window.TravelQuick={selectMichelin:()=>window.MichelinDirectory?.open(['hcmc','hanoi','danang'].includes(state.city)?state.city:'all'),selectMichelinMap:options=>select('michelin',options),clearMode,resetMode,clearPins,renderSpecial,isSpecial,hasMode:()=>!!mode,isBusMode:()=>mode==='bus',busCount:()=>busRows().length,renderBusList,changeCity:city=>{if(!mode||mode==='michelin')return false;select(mode,{city});return true;},activeNavId:()=>def[mode]?.[0],openSpecialList};
 // Manual category selection supersedes a travel mode; city changes keep it.
 document.addEventListener('change',e=>{if(e.target?.matches?.('#mapQuickCategory,[data-browse-filter="category"],#browseCategory')&&mode)resetMode();else if(e.target?.id==='mapQuickCity'&&mode==='michelin')michelinIds=null;},true);
 document.addEventListener('click',e=>{if(e.target?.closest?.('#searchBtn,#browseClear')&&mode)resetMode();},true);
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='searchInput'&&!e.isComposing&&mode)resetMode();},true);
})();
