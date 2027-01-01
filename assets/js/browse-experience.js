/* One set of browsing conditions for map and list; edits are applied together. */
(() => {
  'use strict';
  const el=id=>document.getElementById(id);
  const ratings={all:'평점 전체','5':'5점','4':'4점','3':'3점','2':'2점','1':'1점'};
  const benefits={all:'전체 업소',benefit:'혜택업소',recommended:'강추업소'};
  const wrap=document.querySelector('.mapwrap');if(!wrap)return;
  const tools=document.createElement('nav');tools.className='browseTools';tools.setAttribute('aria-label','업소 찾기 조건');
  tools.innerHTML='<div class="browseFilterButtons">'+[['city','지역'],['category','업종'],['rating','평점']].map(([key,label])=>`<label><small>${label}</small><select data-browse-filter="${key}" aria-label="${label} 바로 선택"></select></label>`).join('')+'</div><div class="browseResultBar"><button id="browseShowList" type="button" aria-controls="businessSide">업소 목록</button><span id="browseConditions"></span><button id="browseClear" type="button" hidden>초기화</button></div>';
  (document.querySelector('.mapUtilityBar')||wrap).prepend(tools);
  const quick=tools.querySelector('.browseFilterButtons');quick.classList.add('browseQuickFilters');
  const side=el('businessSide');
  side.querySelector('.browseListTabs').after(quick);
  quick.querySelector('[data-browse-filter="rating"]').parentElement.hidden=true;
  quick.insertAdjacentHTML('beforeend','<label><small>업소 구분</small><select id="compactScope" aria-label="업소 구분"><option value="all">전체 업소</option><option value="benefit">혜택업소</option><option value="recommended">강추업소</option><option value="favorites">즐겨찾기</option><option value="hidden">숨긴 업소</option></select></label>');
  quick.after(el('hiddenPlacesHelp'));
  // Map selection stays accessible after the list closes on phones.
  wrap.append(el('nearbyPickControls'));
  const dialog=document.createElement('dialog');dialog.id='browseFilterDialog';dialog.className='travellerDialog browseFilterDialog';dialog.setAttribute('data-no-sheet-resize','');dialog.setAttribute('aria-labelledby','browseFilterTitle');
  dialog.innerHTML='<div class="browseDialogHead"><div><h2 id="browseFilterTitle">상세 조건</h2></div><button type="button" id="browseFilterClose" aria-label="찾기 조건 닫기">×</button></div><form id="browseFilterForm"><div class="browseFields"><label>지역<select id="browseCity"></select></label><label>업종<select id="browseCategory"></select></label><label>세부 업종<select id="browseSub"></select></label><label>회원 평점<select id="browseRating"></select></label><label>혜택·추천<select id="browseBenefit"></select></label><label>정렬<select id="browseSort"><option value="newest">최근 등록순</option><option value="rating">평점 높은순</option><option value="reviews">후기 많은순</option><option value="name">이름순</option><option value="distance">가까운 순</option></select></label><label class="browseWide">동네·주소·업소명<input id="browseQuery" type="search" maxlength="200" placeholder="예: 푸미흥, 미딩, 업소 이름"></label><label id="browseTagField" class="browseWide">식당 메뉴<select id="browseTag"></select></label><p id="browseNearbyNote" class="browseWide" hidden></p></div><button type="button" id="compactMapTools" class="compactMapTools">지도 도구 · 지역 안내</button><div class="browseDialogFoot"><button type="button" id="browseReset">조건 초기화</button><button type="submit" id="browseApply">업소 보기</button><p id="browsePreview" role="status" aria-live="polite"></p></div></form>';
  document.body.append(dialog);

  const options=values=>values.map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join('');
  el('browseCity').innerHTML=options([['all','전체 지역'],...Object.entries(CITY_DATA).map(([k,v])=>[k,v.label])]);
  el('browseCategory').innerHTML=businessCategoryOptions('전체 업종');
  el('browseRating').innerHTML=options(['all','5','4','3','2','1'].map(key=>[key,ratings[key]]));el('browseBenefit').innerHTML=options(Object.entries(benefits));
  el('browseTag').innerHTML=groupedOptionsHtml(RESTAURANT_TAG_GROUPS.map(g=>({label:g.label,items:g.tags.map(t=>[t,t])})),{allLabel:'전체 메뉴'});
  for(const [key,id] of Object.entries({city:'browseCity',category:'browseCategory',rating:'browseRating'})){
    const select=quick.querySelector(`[data-browse-filter="${key}"]`);select.innerHTML=el(id).innerHTML;
    // Retain the descriptive first option when labels are visually hidden.
  }
  // Keep the same three controls and sheet height, including on short phone screens.
  quick.insertAdjacentHTML('beforeend','<label hidden class="golfChoice"><small>골프 지역</small><select id="golfRegion" aria-label="골프 지역"></select></label><label hidden class="golfChoice"><small>홀 수·시설</small><select id="golfHoles" aria-label="홀 수·시설"></select></label>');
  const region=el('golfRegion'),holes=el('golfHoles');
  function syncGolf(){
    const active=state.cat==='golf';
    quick.classList.toggle('golfActive',active);
    for(const key of ['city','category'])quick.querySelector('[data-browse-filter="'+key+'"]').parentElement.hidden=active;
    region.parentElement.hidden=holes.parentElement.hidden=!active;
    if(!active)return;
    const clubs=db().places.filter(p=>p.category==='golf');
    const hubs=['hcmc','danang','hanoi','nhatrang','vungtau','phuquoc','dalat','hoian','muine'];
    const hubOptions=hubs.filter(k=>CITY_DATA[k]).map(k=>[k,({hcmc:'호치민권',hanoi:'하노이권',danang:'다낭·호이안',nhatrang:'나트랑·깜란',muine:'무이네·판티엣'})[k]||CITY_DATA[k].label]);
    const group=(label,pairs)=>pairs.length?'<optgroup label="'+esc(label)+'">'+options(pairs)+'</optgroup>':'';
    const areas=GOLF_ZONES.map(z=>{
      const names=[...new Set(clubs.filter(p=>p.tags?.includes(z)&&p.area).map(p=>p.area))].sort((a,b)=>a.localeCompare(b,'ko'));
      return group(z,names.map(a=>['area:'+a,a]));
    }).join('');
    const cities=options([['all','베트남 전체']])+group('주요 여행지와 근교',hubOptions)+group('권역',GOLF_ZONES.map(z=>[z,z+' 전체']))+areas;
    const subs=options([[GOLF_FIELDS,GOLF_FIELDS],[GOLF_FULL,GOLF_FULL],[GOLF_SHORT,GOLF_SHORT],...CONFIG.categories.golf.subs.filter(h=>clubs.some(p=>p.subcategory===h)).map(h=>[h,h==='골프장'?'홀 수 미확인':h]),['all','모든 시설']]);
    // Never detach the active option while the compact picker is open.
    if(region._choices!==cities){region.innerHTML=cities;region._choices=cities;}
    if(holes._choices!==subs){holes.innerHTML=subs;holes._choices=subs;}
    region.value=state.golfRegion||state.city;holes.value=state.sub;
    region.parentElement.classList.toggle('isSet',region.value!=='all');
    holes.parentElement.classList.toggle('isSet',holes.value!=='all');
  }
  function changeGolf(){
    const key=region.value,city=CITY_DATA[key]?key:'all';
    const golfRegion=city==='all'&&key!=='all'?key:'';
    window.NearbyBusinesses?.clear({refresh:false});
    if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();
    apply({...current(),city,golfRegion,sub:holes.value||GOLF_FIELDS},{keepSpecial:true,personalView:window.PersonalPlaces?.getView()||'all'});
  }
  region.onchange=()=>{
    window.TravelQuick?.rememberCity(CITY_DATA[region.value]?region.value:'all');
    changeGolf();
  };
  holes.onchange=changeGolf;
  function subOptions(value='all'){
    const category=draftCategory();
    el('browseSub').innerHTML=businessSubcategoryOptions(category,'전체 세부 업종');if(category==='golf')[GOLF_FIELDS,GOLF_FULL,GOLF_SHORT].forEach((s,i)=>el('browseSub').add(new Option(s,s),i+1));
    el('browseSub').value=value;
    if(!el('browseSub').value)el('browseSub').value='all';
    el('browseSub').disabled=category==='all';el('browseTagField').hidden=category!=='restaurant';
  }
  const selectedLayers='__picked__';
  const draftCategory=()=>el('browseCategory').value===selectedLayers?'all':el('browseCategory').value;
  function setSelectionLabel(select,label){
    let item=select.querySelector('option[value="__picked__"]');
    if(!label){item?.remove();return;}
    if(!item){item=new Option(label,selectedLayers);select.prepend(item);}
    if(item.textContent!==label)item.textContent=label;
    select.value=selectedLayers;
  }
  function draft(){return {golfRegion:el('browseCategory').value==='golf'&&el('browseCity').value==='all'?state.golfRegion||'':'',city:el('browseCity').value,cat:draftCategory(),sub:el('browseSub').value,ratingFilter:el('browseRating').value,benefitFilter:el('browseBenefit').value,sort:el('browseSort').value,query:el('browseQuery').value.trim(),restaurantTag:el('browseCategory').value==='restaurant'?el('browseTag').value:'all'};}
  function matching(d,keep=true){
    let rows=db().places.filter(p=>CONFIG.categories[p.category]&&p.subcategory!=='프라이빗 룸'&&placeInCity(p,d.city));
    if(keep&&d.cat===state.cat&&window.TravelQuick?.isFiltered())rows=rows.filter(p=>window.TravelQuick.matches(p,d.city));
    rows=rows.filter(p=>(d.cat==='all'||p.category===d.cat)&&(d.cat==='golf'?matchesGolfFilter(p,d):matchesVenueSub(p,d.sub)))
      .filter(p=>matchesRatingFilter(stats(p.id).rating,d.ratingFilter)&&matchesBenefitFilter(p,d.benefitFilter))
      .filter(p=>d.cat!=='restaurant'||d.restaurantTag==='all'||hasRestaurantTag(p,d.restaurantTag))
      .filter(p=>!d.query||matchesBusinessQuery(p,d.query));
    if(state.nearby&&d.city===state.city)rows=rows.filter(p=>validMapLocation(p)&&geoDistanceMeters(state.nearby,p)<=state.nearby.radius);
    const personal=window.PersonalPlaces?.getView()||'all';
    if(personal==='hidden')return db().places.filter(p=>window.PersonalPlaces?.isHidden(p.id)&&CONFIG.categories[p.category]&&p.subcategory!=='프라이빗 룸');
    return rows.filter(p=>!window.PersonalPlaces?.isHidden(p.id)&&(personal!=='favorites'||window.PersonalPlaces?.isFavorite(p.id)));
  }
  function preview(){
    const run=()=>{
      const d=draft(),keep=el('browseCategory').value!=='all';
      const available=matching({...d,sub:'all'},keep);
      const includes=sub=>p=>d.cat==='golf'?matchesGolfFilter(p,{...d,sub}):matchesVenueSub(p,sub);
      if(d.cat!=='all')for(const opt of el('browseSub').options)opt.dataset.count=String(available.filter(includes(opt.value)).length);
      const rows=available.filter(includes(d.sub));
      const count=rows.length+(keep&&d.cat===state.cat?(window.TravelQuick?.extraRows(rows,d).length||0):0);
      return {d,count};
    };
    const {d,count}=typeof withMapReadSnapshot==='function'?withMapReadSnapshot(run):run();
    el('browseApply').textContent=`${count}곳 보기`;
    el('browsePreview').textContent=state.sharedDbLoading?'업소를 불러오고 있습니다.':count?'지도와 목록에 같은 조건이 적용됩니다.':'조건에 맞는 업소가 없습니다. 지역이나 조건을 넓혀보세요.';
    el('browseNearbyNote').hidden=!state.nearby;
    if(state.nearby)el('browseNearbyNote').textContent=d.city===state.city?`${state.nearby.name} 주변 반경 ${state.nearby.radius/1000}km 내에서 찾습니다.`:'지역을 변경하면 주변 반경 검색은 해제됩니다.';
    const distance=el('browseSort').querySelector('[value="distance"]');distance.disabled=!state.nearby||d.city!==state.city;
    if(distance.disabled&&d.sort==='distance')el('browseSort').value='newest';
  }
  function open(key='rating'){
    el('browseCity').value=state.city;el('browseCategory').value=state.cat;setSelectionLabel(el('browseCategory'),state.cat==='all'&&window.TravelQuick?.isFiltered()?window.TravelQuick.selectionName():'');subOptions(state.sub);
    el('browseRating').value=state.ratingFilter;el('browseBenefit').value=state.benefitFilter;el('browseSort').value=state.sort;el('browseQuery').value=state.query;el('browseTag').value=state.restaurantTag;
    preview();if(!dialog.open)dialog.showModal();
    const id={city:'browseCity',category:'browseCategory',rating:'browseRating',benefit:'browseBenefit'}[key];el(id)?.focus({preventScroll:true});
  }
  function showList(){
    window.MapUX?.dismissSearch();
    if(state.selected||window.PlaceSearch?.currentPlace())closeDetailPanel();
    if(isMobileMapLayout())openMobileBusinessList();else if(document.querySelector('.content')?.classList.contains('desktopListCollapsed'))el('desktopListToggle')?.click();
    // A previously minimized sheet must show actual businesses when explicitly opened.
    const side=el('businessSide'),available=document.querySelector('.content').getBoundingClientRect().height;
    side.classList.remove('mobileFiltersOpen');el('mobileFilterToggle').setAttribute('aria-expanded','false');el('mobileFilterToggle').textContent='더보기';
    const openingHeight=Math.min(available*(isMobileMapLayout() ? .72 : .44),available-14);
    if(side.getBoundingClientRect().height<openingHeight-1){
      window.BodySheetDrag?.cancel(side);side.classList.remove('menuSized');side.style.removeProperty('--menu-height');
    }
    window.MapUX?.syncNearby();
  }
  function current(){return {golfRegion:state.golfRegion||'',city:state.city,cat:state.cat,sub:state.sub,ratingFilter:state.ratingFilter,benefitFilter:state.benefitFilter,sort:state.sort,query:state.query,restaurantTag:state.restaurantTag};}
  const categoryCity=()=>window.TravelQuick?.categoryCity?.()||state.city;
  function apply(d,{personalView='all',showResults=true,keepSpecial=false}={}){
    window.MapSearchTrail?.exit();window.PlaceSearch?.clearQuery?.();
    if(d.cat!=='golf'||d.city!=='all'||!d.golfRegion)d.golfRegion='';
    if(window.TravelQuick?.isFiltered()&&d.cat===state.cat&&(d.cat!=='stay'||!window.TravelQuick.has('hotel')||d.sub==='호텔'))keepSpecial=true;
    if(!keepSpecial)window.TravelQuick?.resetMode();else if(window.TravelQuick?.isSpecial())window.TravelQuick.clearPins();
    const changedCity=d.city!==state.city;
    if(changedCity)switchCity(d.city,{deferRender:true});
    else{cancelPendingMapWork();clearSelectionRanges();clearAreaLabels();clearSelectedSystemIcons();clearSearchMarker();}
    closeSystemInfo();closeDetailPanel({deferList:true});
    state.navCategory=null;state.selectedNavItem=null;state.areaType='all';state.hospitalSpecialty='all';
    window.PersonalPlaces?.setView(personalView);Object.assign(state,d);
    if(!window.TravelQuick?.isFiltered())window.TravelQuick?.reflect(d);
    el('searchInput').value=d.query;
    const filtered=window.TravelQuick?.isFiltered();
    if(filtered)window.TravelQuick.prepareFit();
    // A city and its filters form one render. Avoid briefly painting all venues
    // and avoid drawing all markers again solely to adjust the camera.
    setMobileLegendExpanded(false);renderAll();renderRatingFilterState();
    if(changedCity){
      renderCityControls();renderAreaList();renderPopularAreas();
      if(d.city==='all')collapseMobileLegend();
      setDbStatus(currentCity().label+' 주요정보',true);
    }else renderHierarchyNav();
    if(dialog.open)dialog.close();
    if(showResults)showList();else{closeMobileBusinessList();window.ListLayout?.setCollapsed(true);}
    el('businessSide').scrollTop=0;el('list').scrollTop=0;
    if(filtered)return;
    // Fit multiple results without selecting or dismissing a business on map idle.
    const found=items().filter(validMapLocation);
    const camera=d.cat!=='all'&&!d.query&&window.TravelQuick?.cameraCity?.();
    const rows=camera?window.TravelQuick.localRows(found,camera):found;
    if(camera&&!rows.length){window.TravelQuick.focusCity(camera);return;}
    if(changedCity&&!rows.length){fitSelectedCityView(d.city);return;}
    if(!window.TravelQuick?.isSpecial()&&state.map&&window.google?.maps?.LatLngBounds&&rows.length){
      const bounds=new google.maps.LatLngBounds();
      if(camera)bounds.extend(CITY_DATA[camera].center);
      rows.forEach(p=>bounds.extend({lat:Number(p.lat),lng:Number(p.lng)}));
      const map=state.map,exchange=d.cat==='exchange',maxZoom=exchange?13:rows.length===1?(d.cat==='golf'?14:16):null;
      if(maxZoom!=null&&google.maps.event?.addListenerOnce)google.maps.event.addListenerOnce(map,'idle',()=>{if(state.map===map&&state.cat===d.cat&&state.city===d.city&&map.getZoom()>maxZoom)map.setZoom(maxZoom);});
      map.fitBounds(bounds,{top:100,bottom:showResults&&isMobileMapLayout()?Math.round(el('businessSide').getBoundingClientRect().height)+30:65,left:showResults&&!isMobileMapLayout()?420:30,right:60});
      if(maxZoom!=null&&!google.maps.event?.addListenerOnce&&map.getZoom()>maxZoom)map.setZoom(maxZoom);
    }
  }
  function resetForm(){el('browseQuery').value='';el('browseCategory').value='all';subOptions();for(const id of ['browseRating','browseTag','browseBenefit'])el(id).value='all';el('browseSort').value=state.nearby?'distance':'newest';preview();}
  function sync(){
    syncGolf();
    const values={city:state.city,category:state.cat,rating:state.ratingFilter};
    quick.querySelectorAll('[data-browse-filter]').forEach(select=>{select.value=values[select.dataset.browseFilter];select.parentElement.classList.toggle('isSet',select.value!=='all');});
    if(el('mapQuickCity'))el('mapQuickCity').value=state.city;
    if(el('mapQuickCategory'))el('mapQuickCategory').value=state.cat;
    if(el('mapNearbyButton'))el('mapNearbyButton').classList.toggle('active',Boolean(state.nearby));
    const personal=window.PersonalPlaces?.getView()||'all';
    el('compactScope').value=personal==='all'?state.benefitFilter:personal;
    el('compactScope').parentElement.classList.toggle('isSet',el('compactScope').value!=='all');
    el('compactNearby')?.classList.toggle('isActive',Boolean(state.nearby));
    if(el('compactFilter'))el('compactFilter').classList.toggle('isActive',state.sub!=='all'||state.ratingFilter!=='all'||(state.restaurantTag&&state.restaurantTag!=='all')||state.sort!==(state.nearby?'distance':'newest'));
    el('businessSide').querySelectorAll('.browseListTabs button').forEach(button=>{const active=button.dataset.benefitFilter===state.benefitFilter;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
    const found=items({forList:true}),count=found.length+(window.TravelQuick?.extraRows(found).length||0);el('browseShowList').innerHTML=`<span class="navLabel">업소<span class="navLongLabel"> 목록 </span></span><span class="navCount">${count}곳</span>`;el('browseShowList').setAttribute('aria-label',`업소 목록 ${count}곳`);
    el('browseConditions').textContent=[state.sub!=='all'?state.sub:'',state.query?`“${state.query}”`:'',state.nearby?'주변 검색':''].filter(Boolean).join(' · ');
    el('browseClear').hidden=!window.TravelQuick?.isFiltered()&&state.cat==='all'&&state.sub==='all'&&state.ratingFilter==='all'&&(!state.restaurantTag||state.restaurantTag==='all')&&!state.query&&!state.navCategory&&!state.nearby&&state.sort==='newest';
    const bus=window.TravelQuick?.isBusMode?.(),sideTitle=side.querySelector('.mobileSideHead strong');if(sideTitle?.firstChild?.nodeType===3)sideTitle.firstChild.nodeValue=window.TravelQuick?.selectionName()||(state.cat==='golf'?'골프장':'업소 목록');
    const summary=window.TravelQuick?.isMixed()||window.TravelQuick?.has('michelin')||bus||window.TravelQuick?.isEmpty()?window.TravelQuick.selectionName():'';
    for(const node of [el('mapQuickCategory'),quick.querySelector('[data-browse-filter="category"]')]){
      setSelectionLabel(node,summary);
    }
    if(el('browseListCount'))el('browseListCount').textContent=bus?(window.TravelQuick.routeCount()?`${window.TravelQuick.routeCount()}개 노선`:`${window.TravelQuick.busCount()}곳`):`${count}곳`;
  }
  el('browseFilterClose').onclick=()=>dialog.close();el('browseReset').onclick=resetForm;el('browseShowList').onclick=()=>openCurrentList();
  el('browseClear').onclick=()=>{window.NearbyBusinesses?.clear({refresh:false});apply({city:state.city,cat:'all',sub:'all',ratingFilter:'all',benefitFilter:'all',query:'',restaurantTag:'all',sort:'newest'});};
  el('browseCategory').onchange=()=>{subOptions();preview();};dialog.addEventListener('input',preview);dialog.addEventListener('change',preview);
  el('browseFilterForm').onsubmit=e=>{
    e.preventDefault();const d=draft();
    if(d.city!==state.city)window.TravelQuick?.rememberCity(d.city);
    else if(d.cat!==state.cat)d.city=categoryCity();
    if(el('browseCategory').value==='all')window.TravelQuick?.resetMode();
    apply(d,{personalView:window.PersonalPlaces?.getView()||'all'});
  };
  quick.addEventListener('change',e=>{
    if(e.target.id==='compactScope'){const value=e.target.value;const personal=['favorites','hidden'].includes(value)?value:'all';apply({...current(),benefitFilter:personal==='all'?value:'all'},{personalView:personal});return;}
    const key=e.target.dataset.browseFilter;if(!key)return;
    if(key==='city'&&window.TravelQuick?.changeCity?.(e.target.value))return;
    const d=current();if(key==='city')d.city=e.target.value;
    if(key==='category'){d.city=categoryCity();d.cat=e.target.value;d.sub='all';d.restaurantTag='all';}
    if(key==='rating')d.ratingFilter=e.target.value;apply(d,{personalView:window.PersonalPlaces?.getView()||'all'});
  });
  el('businessSide').querySelector('.browseListTabs').addEventListener('click',e=>{
    const button=e.target.closest('[data-benefit-filter]');if(!button)return;
    // Tabs select a scope; tapping the selected tab never silently turns it off.
    e.stopImmediatePropagation();apply({...current(),benefitFilter:button.dataset.benefitFilter});
  },true);
  const count=document.createElement('small');count.id='browseListCount';el('businessSide').querySelector('.mobileSideHead strong').append(count);
  const find=document.createElement('button');find.id='compactFilter';find.type='button';find.className='browseListFilters';find.textContent='필터·정렬';find.setAttribute('aria-label','상세 검색 조건');find.onclick=()=>open();el('mobileFilterToggle').before(find);
  const nearby=document.createElement('button');nearby.id='compactNearby';nearby.type='button';nearby.textContent='주변';nearby.setAttribute('aria-controls','areaLegend');nearby.setAttribute('aria-expanded','false');find.before(nearby);
  function toggleNearby(open){side.classList.toggle('compactNearbyOpen',open);nearby.setAttribute('aria-expanded',String(open));}
  nearby.onclick=()=>{const open=!side.classList.contains('compactNearbyOpen');if(open)setMobileLegendExpanded(false);toggleNearby(open);};
  el('compactMapTools').onclick=()=>{dialog.close();toggleNearby(false);setMobileLegendExpanded(true);};
  for(const id of ['nearbyStay','nearbyPick','nearbyCurrent'])el(id).addEventListener('click',()=>toggleNearby(false));
  // A map-first toolbar changes filters without opening the business list.
  const mapFilters=document.createElement('div');mapFilters.id='mapQuickFilters';mapFilters.setAttribute('aria-label','지도 빠른 검색');
  mapFilters.innerHTML='<select id="mapQuickCity" aria-label="지도 지역"></select><select id="mapQuickCategory" aria-label="지도 업종"></select><button type="button" id="mapNearbyButton" aria-controls="mapNearbyMenu" aria-expanded="false">주변</button><div id="mapNearbyMenu" hidden><button type="button" data-nearby-action="nearbyCurrent">내 주변</button><button type="button" data-nearby-action="nearbyStay">숙소 주변</button><button type="button" data-nearby-action="nearbyPick">지도 선택</button><p id="mapNearbyMessage" role="status" hidden></p><button type="button" id="mapNearbyApproximate" hidden></button></div>';
  wrap.append(mapFilters);
  el('mapQuickCity').innerHTML=el('browseCity').innerHTML;el('mapQuickCategory').innerHTML=el('browseCategory').innerHTML;
  el('mapQuickCity').onchange=()=>window.TravelQuick?.changeCity?.(el('mapQuickCity').value)||apply({...current(),city:el('mapQuickCity').value},{personalView:window.PersonalPlaces?.getView()||'all',showResults:false,keepSpecial:true});
  el('mapQuickCategory').onchange=()=>apply({...current(),city:categoryCity(),cat:el('mapQuickCategory').value,sub:'all',restaurantTag:'all'},{personalView:window.PersonalPlaces?.getView()||'all',showResults:false});
  const mapNear=el('mapNearbyButton'),mapMenu=el('mapNearbyMenu');
  function openMapNearby(open){mapMenu.hidden=!open;mapNear.setAttribute('aria-expanded',String(open));}
  mapNear.onclick=()=>openMapNearby(mapMenu.hidden);
  mapMenu.querySelectorAll('[data-nearby-action]').forEach(btn=>btn.onclick=()=>{openMapNearby(false);el(btn.dataset.nearbyAction).click();});
  el('mapNearbyApproximate').onclick=()=>{el('nearbyApproximate').click();openMapNearby(false);};
  const mirrorNear=()=>{
    const source=el('nearbyMessage'),approx=el('nearbyApproximate'),currentButton=el('nearbyCurrent'),status=el('mapNearbyMessage'),choice=el('mapNearbyApproximate'),currentProxy=mapMenu.querySelector('[data-nearby-action="nearbyCurrent"]');
    status.textContent=source.textContent;status.hidden=source.hidden;choice.textContent=approx.textContent;choice.hidden=approx.hidden;currentProxy.disabled=currentButton.disabled;currentProxy.textContent=currentButton.disabled?'위치 확인 중':'내 주변';
    if(state.nearby&&source.hidden&&approx.hidden&&!currentButton.disabled)openMapNearby(false);
  };
  const observer=new MutationObserver(mirrorNear);for(const id of ['nearbyMessage','nearbyApproximate','nearbyCurrent','nearbySelection'])observer.observe(el(id),{attributes:true,childList:true,subtree:true,characterData:true});
  document.addEventListener('click',e=>{if(!mapMenu.hidden&&!mapFilters.contains(e.target))openMapNearby(false);});
  document.addEventListener('map-data-saved',sync);
  function openCurrentList(){window.ChatDock?.close();showList();if(isMobileMapLayout())window.MobileSheets?.businessStage('middle');}
   function openAll(){window.MapSearchTrail?.exit();window.NearbyBusinesses?.clear({refresh:false});window.DestinationLine?.clear();window.MapUX?.dismissSearch();apply({city:state.city,cat:'all',sub:'all',ratingFilter:'all',benefitFilter:'all',restaurantTag:'all',query:'',sort:'newest'});if(isMobileMapLayout())window.MobileSheets?.businessStage('middle');}
   window.BrowseExperience={open,sync,matching,openAll,openCurrentList,selectCategory(cat='all',sub='all',options={}){const showResults=Boolean(options.showResults);apply({...current(),golfRegion:options.golfRegion||'',city:options.city||state.city,cat,sub,ratingFilter:'all',benefitFilter:'all',restaurantTag:'all',query:'',sort:cat==='golf'?'name':'newest'},{showResults,keepSpecial:true});if(showResults&&isMobileMapLayout())window.MobileSheets?.businessStage('middle');}};sync();
})();
