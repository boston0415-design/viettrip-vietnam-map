// One map surface and one active panel. Move existing controls to preserve their handlers and permissions.
(()=>{
 'use strict';
 const byId=id=>document.getElementById(id),top=document.querySelector('.top'),wrap=document.querySelector('.mapwrap');
 if(!top||!wrap)return;
 document.body.classList.add('cleanMap');
 // Keep editor actions inside the visible viewport when the phone keyboard opens.
 const syncModalViewport=()=>{const viewport=window.visualViewport;document.documentElement.style.setProperty('--modal-viewport-height',(viewport?.height||innerHeight)+'px');document.documentElement.style.setProperty('--modal-viewport-top',(viewport?.offsetTop||0)+'px');};
 window.visualViewport?.addEventListener('resize',syncModalViewport);window.visualViewport?.addEventListener('scroll',syncModalViewport);window.addEventListener('resize',syncModalViewport);syncModalViewport();
 const menu=document.createElement('dialog');menu.id='mapMainMenu';menu.setAttribute('aria-label','베트남맵 메뉴');menu.setAttribute('data-no-sheet-resize','');
 const head=document.createElement('div');head.className='cleanMenuHead';
 const title=document.createElement('strong');title.textContent='일상탈출 베트남맵';
 const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','메뉴 닫기');close.onclick=()=>menu.close();head.append(title,close);menu.append(head);
 const content=document.createElement('div');content.className='cleanMenuContent';menu.append(content);document.body.append(menu);
 const controls=[document.querySelector('.brand'),byId('shareMapApp'),byId('homeScreenBar'),document.querySelector('.communityStats'),document.querySelector('.operatorOptions')];
 const section=(id,label)=>{const group=document.createElement('section');group.className='cleanMenuSection';group.dataset.menuSection=id;const h=document.createElement('h3');h.textContent=label;group.append(h);content.append(group);return group;};
 const discover=section('discover','맛집·여행'),community=section('community','카페·커뮤니티'),account=section('account','회원'),app=section('app','지도 이용'),admin=section('admin','관리자');
 // Travel materials have a permanent tab. Keep the existing guide link and café link, but group them by purpose.
 const legacyBrand=controls[0],guide=legacyBrand?.querySelector('#mapGuideLink');
 legacyBrand?.querySelector('a[href="./guide/materials/"]')?.remove();
 if(guide){const links=document.createElement('div');links.className='brandLinks';links.append(guide);discover.append(links);}
 if(legacyBrand)community.append(legacyBrand);
 if(controls[3])community.append(controls[3]);
 for(const node of controls.slice(1,3))if(node)app.append(node);
 if(controls[4]){admin.append(controls[4]);const syncAdmin=()=>{admin.hidden=controls[4].hidden;};new MutationObserver(syncAdmin).observe(controls[4],{attributes:true,attributeFilter:['hidden']});syncAdmin();}else admin.hidden=true;
 const button=document.createElement('button');button.id='mapMenuButton';button.type='button';button.setAttribute('aria-label','메뉴 열기');button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',menu.id);button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';button.onclick=()=>menu.showModal();top.append(button);
 menu.addEventListener('click',e=>{if(e.target===menu)menu.close();else if(e.target.closest('button,a')&&!e.target.closest('.cleanMenuHead'))menu.close();});
 const location=byId('locBtn');
 const mapControls=document.createElement('div');mapControls.id='mapQuickControls';mapControls.setAttribute('role','group');mapControls.setAttribute('aria-label','지도 조작');
 const zoom=document.createElement('div');zoom.className='mapZoomPair';
 for(const [delta,label,sign] of [[1,'지도 확대','+'],[-1,'지도 축소','−']]){
   const btn=document.createElement('button');btn.type='button';btn.textContent=sign;btn.setAttribute('aria-label',label);btn.title=label;
   btn.onclick=()=>{if(!state.map)return;cancelPendingMapWork();const z=state.map.getZoom();if(Number.isFinite(z))state.map.setZoom(Math.max(3,Math.min(21,z+delta)));};zoom.append(btn);
 }
 mapControls.append(zoom);
 if(location){mapControls.append(location);location.classList.add('cleanLocation');location.setAttribute('aria-label','현재 위치 찾기');}
 wrap.append(mapControls);
 const register=byId('addBtn');if(register){register.classList.add('mapRegisterAction');wrap.append(register);}
 const focused=document.createElement('div');focused.id='focusedMapPlace';focused.hidden=true;focused.setAttribute('role','group');focused.setAttribute('aria-label','지도에서 선택한 업소');
 focused.innerHTML='<button type="button" class="mapFocusedDetail"><small>선택한 업소</small><strong></strong><span>상세 보기 ›</span></button><button type="button" class="mapFocusedClear" aria-label="선택 업소 표시 해제">×</button>';
 focused.querySelector('.mapFocusedDetail').onclick=()=>{const id=focusedBusinessId();if(id)selectPlace(id,true,false);};
 focused.querySelector('.mapFocusedClear').onclick=()=>{window.MapSearchTrail?.exit();window.PlaceSearch?.clearQuery?.();clearFocusedMapPlace();renderMarkers();};
 wrap.append(focused);
 // Search handoff stays visible on the map; returning does not rerun the query.
 const trail=document.createElement('section');trail.id='mapSearchTrail';trail.hidden=true;trail.setAttribute('aria-label','선택한 검색 결과');
 const trailTitle=document.createElement('strong'),trailReturn=document.createElement('button'),trailExit=document.createElement('button'),trailToggle=document.createElement('button');
 const trailHead=document.createElement('div');trailHead.className='searchTrailHead';
 trailReturn.type=trailExit.type='button';trailExit.textContent='×';trailExit.setAttribute('aria-label','검색 종료');trailExit.title='검색 종료';trailToggle.type='button';trailToggle.id='searchTrailToggle';trailToggle.textContent='이동';trailToggle.setAttribute('aria-label','길찾기·그랩 표시');trailToggle.setAttribute('aria-expanded','false');trailHead.append(trailTitle,trailToggle,trailReturn,trailExit);
 const trailActions=document.createElement('div');trailActions.className='searchTrailActions';trailActions.hidden=true;
 const routeLink=document.createElement('a');routeLink.id='searchTrailDirections';routeLink.textContent='실시간 길찾기';routeLink.target='_blank';routeLink.rel='noopener noreferrer';
 const grabRide=document.createElement('button');grabRide.id='searchTrailGrab';grabRide.type='button';grabRide.textContent='그랩 부르기';
 trailActions.append(routeLink,grabRide);trail.append(trailHead,trailActions);wrap.append(trail);
 let searchTrail=null,travelExpanded=false;
 function resolvedDestination(){try{return typeof searchTrail?.destination==='function'?searchTrail.destination():searchTrail?.destination||null;}catch{return null;}}
 function routeUrl(place){
   if(!place||typeof businessDirectionsUrl!=='function')return '';
   const hasPoint=place.lat!=null&&place.lng!=null&&String(place.lat).trim()!==''&&String(place.lng).trim()!==''&&Number.isFinite(Number(place.lat))&&Number.isFinite(Number(place.lng))&&Math.abs(Number(place.lat))<=90&&Math.abs(Number(place.lng))<=180;
   if(!hasPoint&&!place.placeId&&!String(place.address||'').trim())return '';
   const base=businessDirectionsUrl(place,{travelmode:searchTrail?.pickup?'walking':'driving'});if(!base)return '';
   const url=new URL(base);if(place.placeId)url.searchParams.set('destination_place_id',place.placeId);
   return url.href;
 }
 function syncTravel(){
   const place=resolvedDestination(),href=routeUrl(place);
   trail.hidden=!searchTrail||Boolean(searchTrail.detail);trailToggle.hidden=!href;trailActions.hidden=!href||!travelExpanded||trail.hidden;trailToggle.setAttribute('aria-expanded',String(travelExpanded&&!trailActions.hidden));if(href)routeLink.href=href;else routeLink.removeAttribute('href');
   routeLink.title=searchTrail?.pickup?'참고 위치까지 도보 길찾기':'현재 위치에서 베트남맵 길찾기';
   grabRide.title=searchTrail?.pickup?'Grab에서 정확한 승차 위치와 목적지 확인':'선택한 목적지로 Grab 예상 요금과 호출 안내';
 }
 routeLink.addEventListener('click',e=>{const p=resolvedDestination(),href=routeUrl(p);if(!href){e.preventDefault();return;}routeLink.href=href;if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(window.DestinationLine?.openFor(p,{mode:searchTrail?.pickup?'WALKING':'DRIVING'}))e.preventDefault();});
 grabRide.onclick=()=>{const p=resolvedDestination();if(!p)return;if(searchTrail.pickup)window.GrabRide?.openPickup(p);else window.GrabRide?.openDestination(p);};
 function forgetSearch(){const previous=searchTrail;searchTrail=null;travelExpanded=false;syncTravel();return previous;}
  function exitSearch(){const previous=forgetSearch();if(!previous)return false;previous.clear?.();return true;}
 function backToSearch(){const previous=searchTrail;if(!previous)return;exitSearch();previous.back?.();}
 trailReturn.onclick=backToSearch;trailExit.onclick=exitSearch;trailToggle.onclick=()=>{travelExpanded=!travelExpanded;syncTravel();};
 window.MapSearchTrail={show(name,actions){exitSearch();searchTrail=actions;trailTitle.textContent=name||'선택한 위치';trailTitle.title=trailTitle.textContent;trailReturn.textContent=actions.label;travelExpanded=false;syncTravel();},syncTravel,exit:exitSearch,forget:forgetSearch,back:backToSearch};
 // Use one navigation everywhere. Keep the original controls and their event handlers.
 const nav=document.createElement('nav');nav.id='mapBottomNav';nav.setAttribute('aria-label','주요 메뉴');
 const brand=document.createElement('a');brand.className='vietBrand';brand.href='./';brand.setAttribute('aria-label','일상탈출 베트남맵 지도');brand.innerHTML='<img src="./assets/icons/vietmap.svg?v=20261216-v2" alt=""><span><small>일상탈출</small>베트남맵</span>';top.prepend(brand);
 const explore=document.createElement('button');explore.type='button';explore.id='cleanExplore';explore.textContent='지도';
 function showMap(){
   window.ChatDock?.close();exitSearch();window.MapUX?.dismissSearch();window.PlaceSearch?.clearQuery?.();
   if(typeof closeDetailPanel==='function')closeDetailPanel();
   if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();
   if(typeof clearSearchMarker==='function')clearSearchMarker();
   if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();
   window.ListLayout?.setCollapsed(true);if(window.TravelQuick?.hasMode())window.TravelQuick.fitCurrent();updateNav();
 }
 explore.onclick=showMap;brand.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();showMap();}});nav.append(explore);
 const browse=byId('browseShowList');if(browse){browse.addEventListener('click',e=>{window.ChatDock?.close();if(window.BrowseExperience?.openCurrentList){e.preventDefault();e.stopImmediatePropagation();if(!window.TravelQuick?.openSpecialList())window.BrowseExperience.openCurrentList();}else exitSearch();},{capture:true});nav.prepend(browse);}
 const materials=document.createElement('button');materials.type='button';materials.id='cleanTravelMaterials';materials.textContent='여행자료';materials.setAttribute('aria-label','여행자료 62개 보기');materials.onclick=()=>window.location.assign('./guide/materials/');nav.append(materials);
 const mic=document.createElement('button');mic.type='button';mic.id='cleanMichelin';mic.textContent='미쉐린';mic.setAttribute('aria-label','미쉐린 맛집 189곳');mic.onclick=()=>window.TravelQuick?window.TravelQuick.toggle('michelin'):window.MichelinDirectory?.open();nav.insertBefore(mic,materials);
 const favorite=document.createElement('button');favorite.type='button';favorite.id='menuFavorites';favorite.textContent='즐겨찾기';favorite.onclick=()=>{menu.close();window.BrowseExperience?.openAll();const scope=byId('compactScope');if(scope){scope.value='favorites';scope.dispatchEvent(new Event('change',{bubbles:true}));}};discover.append(favorite);
 for(const [id,label] of [['chatQuickPeople','채팅'],['chatQuickAi','AI 질문']]){const node=byId(id);if(!node)continue;const text=[...node.childNodes].find(n=>n.nodeType===3);if(text)text.textContent=label;node.querySelector('[aria-hidden="true"]')?.remove();node.addEventListener('click',()=>exitSearch(),{capture:true});node.addEventListener('click',()=>{window.DestinationLine?.clear();if(byId('detail')?.classList.contains('show')&&typeof closeDetailPanel==='function')closeDetailPanel();if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();window.ListLayout?.setCollapsed(true);});nav.append(node);}
 const accountEntry=byId('memberLoginEntry');if(accountEntry)account.append(accountEntry);
 const membership=byId('openMapMembership');if(membership){membership.setAttribute('aria-label','내 계급 보기');membership.classList.add('cleanMenuQuickAction');account.append(membership);}
 button.textContent='더보기';button.setAttribute('aria-label','더보기 메뉴 열기');nav.append(button);
 document.body.append(nav);
 // Navigation is below the map on every viewport. No header space measurement is needed.
 const menuEntry=()=>menu.close();for(const node of controls)node?.addEventListener('click',menuEntry);
 document.addEventListener('click',e=>{if(e.target.closest?.('#browseShowList,#desktopListToggle'))window.ChatDock?.close();});
 // Personal-place scope lives in the single list dropdown.
 const side=byId('businessSide'),contentArea=document.querySelector('.content');
 const mapTools=byId('areaLegendTitle');if(mapTools)mapTools.title='주변 검색·지도 도구';
 const statistics=menu.querySelector('.communityStats');
 if(statistics){const syncStats=()=>{statistics.dataset.statsReady=String(['onlineUsers','totalVisits'].some(id=>/[0-9]/.test(byId(id)?.textContent||'')));};new MutationObserver(syncStats).observe(statistics,{childList:true,subtree:true,characterData:true});syncStats();}
 // Reset belongs with the other filters. Keep one control, including its
 // original listener, without making a separate row above the first business.
 const reset=byId('browseClear');
 if(reset&&side){
  reset.setAttribute('aria-label','초기화');reset.title='필터 초기화';
  const holder=document.createElement('span');holder.className='listResetBar';holder.append(reset);
  byId('mobileFilterToggle').before(holder);
 }
 let lastActive='';
 function updateNav(){
   const chat=document.body.classList.contains('chatExpanded');
   const mobile=window.matchMedia?.('(max-width:900px)')?.matches??(window.innerWidth<=900);
   const list=side&&(mobile?side.classList.contains('mobileOpen')||side.dataset.detail==='true':!contentArea?.classList.contains('desktopListCollapsed')||side.dataset.detail==='true');
   const active=mobile&&window.MobileSheets?.mapView()?'cleanExplore':chat?(byId('aiTab')?.getAttribute('aria-selected')==='true'?'chatQuickAi':'chatQuickPeople'):(list?'browseShowList':'cleanExplore');
   if(active!==lastActive){
    nav.querySelector('[aria-current="page"]')?.removeAttribute('aria-current');
    byId(active)?.setAttribute('aria-current','page');lastActive=active;
   }
   const titleNode=[...byId('chatToggle')?.childNodes||[]].find(n=>n.nodeType===3);
   const label=byId('aiTab')?.getAttribute('aria-selected')==='true'?'AI 질문':'회원 채팅';
   if(titleNode&&titleNode.textContent!==label)titleNode.textContent=label;
 }
 const navObserver=new MutationObserver(updateNav);
 navObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
 if(contentArea)navObserver.observe(contentArea,{attributes:true,attributeFilter:['class']});
 if(side)navObserver.observe(side,{attributes:true,attributeFilter:['class','data-detail']});
 if(byId('aiTab'))navObserver.observe(byId('aiTab'),{attributes:true,attributeFilter:['aria-selected']});
 window.addEventListener('resize',updateNav);document.addEventListener('mobile-sheet-change',updateNav);document.addEventListener('travel-quick-change',updateNav);updateNav();
 // Phones open the map itself; desktop retains simultaneous map and list.
 const initial=()=>{if(!document.getElementById('sharedAIData')&&!new URLSearchParams(window.location.search).has('place')&&!new URLSearchParams(window.location.search).has('google_place')){if(window.matchMedia('(max-width:900px)').matches)showMap();else window.BrowseExperience?.openAll();}updateNav();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initial,{once:true});else initial();
})();
