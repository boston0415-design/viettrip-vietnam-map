/* A single map category scope and visible shortcuts. Michelin pins use reviewed static coordinates. */
(()=>{
 const byId=id=>document.getElementById(id),nav=byId('mapBottomNav'),wrap=document.querySelector('.mapwrap');
 if(!nav||!wrap)return;
 let mode='',pins=[],data=null,loading=null,fitNext=false,renderedCity='',michelinIds=null;
 const def={exchange:['quickExchange','환전','exchange','all'],restaurant:['quickRestaurant','식당','restaurant','all'],hotel:['quickHotel','호텔','stay','호텔'],bus:['quickBus','버스'],michelin:['cleanMichelin','미쉐린']};
 const row=document.createElement('div');row.id='travelQuickNav';row.setAttribute('aria-label','여행 편의 메뉴');
 const bar=document.createElement('div');bar.id='travelQuickStatus';bar.hidden=true;
 const title=document.createElement('strong'),list=document.createElement('button'),clear=document.createElement('button');list.type=clear.type='button';clear.textContent='전체 지도';clear.onclick=()=>clearMode();bar.append(title,list,clear);wrap.append(bar);
 for(const [key,id,label] of [['exchange','quickExchange','환전'],['restaurant','quickRestaurant','식당'],['hotel','quickHotel','호텔'],['grab','quickGrab','그랩'],['bus','quickBus','버스']]){
  const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.onclick=()=>key==='grab'?window.GrabRide?.launchFromCurrent():select(key);row.append(b);
 }
 nav.insertBefore(row,byId('mapMenuButton'));
 function signal(){document.dispatchEvent(new Event('travel-quick-change'));}
 function clearPins(){for(const pin of pins)pin.setMap(null);pins=[];}
 function resetMode(){if(mode&&state.map?.setOptions)state.map.setOptions({styles:null});mode='';fitNext=false;renderedCity='';michelinIds=null;clearPins();bar.hidden=true;signal();}
 function clearMode(){resetMode();window.BrowseExperience?.selectCategory('all');}
 function isSpecial(){return mode==='michelin'||mode==='bus';}
 function busRows(){
  const data=state.city==='all'?Object.values(EXTRA_DATA):[EXTRA_DATA[state.city]];
  return data.flatMap(x=>x?.points||[]).filter(x=>x.type==='버스승차'||x.type==='시티투어 버스'||x.name.includes('버스터미널')||x.name.includes('공항버스')).filter(validMapLocation);
 }
 function select(key,{city,ids}={}){
  if(!def[key])return;window.MapSearchTrail?.exit();window.MapUX?.dismissSearch();window.ChatDock?.close();window.DestinationLine?.clear();window.NearbyBusinesses?.clear({refresh:false});
  resetMode();if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();mode=key;fitNext=true;bar.hidden=false;if(key==='michelin'&&Array.isArray(ids))michelinIds=new Set(ids);
  title.textContent=def[key][1];list.textContent=key==='bus'?'이용 안내':'목록';list.onclick=()=>openSpecialList()||window.BrowseExperience?.openCurrentList();
  if(key==='michelin'){
   if(!data&&!loading)loading=Promise.resolve(window.MichelinDirectory.getData()).then(result=>{data=result.restaurants;loading=null;if(mode==='michelin'){fitNext=true;renderMarkers();}}).catch(()=>{loading=null;if(mode==='michelin'){title.textContent='미쉐린 불러오기 실패';list.textContent='다시 시도';list.onclick=()=>select('michelin');}});
   title.textContent=data?'미쉐린':'미쉐린 불러오는 중…';
  }
  window.BrowseExperience?.selectCategory(def[key][2]||'all',def[key][3]||'all',{city,showResults:key==='restaurant'||key==='hotel'});signal();
 }
 function showBus(p){
  const d=document.createElement('dialog');d.className='travellerDialog quickBusDialog';const head=document.createElement('div');head.className='travellerDialogHead';const h=document.createElement('h2');h.textContent=p.name;const c=document.createElement('button');c.type='button';c.textContent='×';c.setAttribute('aria-label','닫기');c.onclick=()=>d.close();head.append(h,c);d.append(head);
  const desc=document.createElement('p');desc.textContent=p.desc||p.address||'';d.append(desc);
  if(p.address){const a=document.createElement('p');a.textContent=p.address;d.append(a);}
  const route=document.createElement('button');route.className='btn primary';route.type='button';route.textContent='길찾기';route.onclick=()=>{d.close();window.DestinationLine?.openFor(p);};d.append(route);
  if(p.sourceUrl){try{const u=new URL(p.sourceUrl);if(u.protocol==='https:'){const a=document.createElement('a');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent='공식 안내 ↗';d.append(a);}}catch{}}
  d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
 }
 function openBusList(){
  const d=document.createElement('dialog');d.className='travellerDialog quickBusDialog';const head=document.createElement('div');head.className='travellerDialogHead';const h=document.createElement('h2');h.textContent='버스·터미널';const close=document.createElement('button');close.type='button';close.textContent='×';close.onclick=()=>d.close();head.append(h,close);d.append(head);
  const rows=busRows();for(const p of rows){const b=document.createElement('button');b.type='button';b.className='quickBusRow';b.textContent=p.name;b.onclick=()=>{d.close();state.map?.setCenter({lat:Number(p.lat),lng:Number(p.lng)});state.map?.setZoom(16);showBus(p);};d.append(b);}
  const a=document.createElement('a');a.href='./guide/materials/';a.textContent='공항·시외 교통 여행자료 ↗';d.append(a);if(!rows.length){const p=document.createElement('p');p.textContent='이 지역에 등록된 버스 위치가 없습니다.';d.insertBefore(p,a);}
  d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();
 }
 function openSpecialList(){if(mode==='michelin'){window.MichelinDirectory?.open(state.city,{preserve:true});return true;}if(mode==='bus'){openBusList();return true;}return false;}
 function renderSpecial(){
  if(mode&&state.map?.setOptions)state.map.setOptions({styles:[{featureType:'poi',stylers:[{visibility:'off'}]},{featureType:'transit',elementType:'labels.icon',stylers:[{visibility:mode==='bus'?'on':'off'}]}]});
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
   pin.addListener('click',()=>mic?window.MichelinDirectory.showOnMap(p):showBus(p));pins.push(pin);bounds.extend(loc);
  }
  if(fit&&rows.length){cancelPendingMapWork();state.map.fitBounds(bounds,{top:100,bottom:75,left:35,right:35});if(rows.length===1&&state.map.getZoom()>16)state.map.setZoom(16);}
  return true;
 }
 window.TravelQuick={selectMichelin:()=>window.MichelinDirectory?.open(['hcmc','hanoi','danang'].includes(state.city)?state.city:'all'),selectMichelinMap:options=>select('michelin',options),clearMode,resetMode,clearPins,renderSpecial,isSpecial,hasMode:()=>!!mode,activeNavId:()=>def[mode]?.[0],openSpecialList};
 // Manual category selection supersedes a travel mode; city changes keep it.
 document.addEventListener('change',e=>{if(e.target?.matches?.('#mapQuickCategory,#compactCategory,#browseCategory')&&mode)resetMode();else if(e.target?.id==='mapQuickCity'&&mode==='michelin')michelinIds=null;},true);
 document.addEventListener('click',e=>{if(e.target?.closest?.('#searchBtn,#browseClear')&&mode)resetMode();},true);
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='searchInput'&&!e.isComposing&&mode)resetMode();},true);
})();
