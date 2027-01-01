function auditCategoryCityIsolation(){
  const result={city:state.city,categories:{}};

  NAV_CATEGORIES.forEach(def=>{
    if(def.kind==='business'){
      result.categories[def.id]=placesForCurrentCity().filter(p=>p.category===def.id).length;
    }else if(def.kind==='shopping'){
      result.categories[def.id]={
        system:currentPoints().filter(p=>p.type==='쇼핑').length,
        registered:placesForCurrentCity().filter(p=>p.category==='shopping').length
      };
    }else if(def.kind==='area'){
      result.categories[def.id]=currentAreas().filter(a=>normalizeAreaType(a)===def.type).length;
    }else if(def.kind==='airport'){
      result.categories[def.id]=currentPoints().filter(p=>['공항','그랩승차','택시승차','터미널','그린SM승차','버스승차'].includes(p.type)).length;
    }else if(def.id==='metro'){
      result.categories[def.id]=currentPoints().filter(p=>p.type==='전철역').length;
    }else if(def.kind==='point'){
      result.categories[def.id]=currentPoints().filter(p=>p.type===def.type).length;
    }else if(def.kind==='golf'){
      result.categories[def.id]=currentGolf().length;
    }
  });

  return result;
}



function isAirportTerminalPoint(p){
  const n=String(p.name||'');
  if(p.type!=='터미널')return false;
  if(/버스터미널|페리터미널/.test(n))return false;
  return /T1|T2|T3|공항|국내선|국제선|여객터미널/.test(n);
}

function isAirportMainPoint(p){
  const n=String(p.name||'');
  if(p.type!=='공항')return false;
  return !/버스|셔틀/.test(n);
}

function airportGroupPoints(group='all'){
  const points=currentPoints();

  if(group==='airport') return points.filter(isAirportMainPoint);
  if(group==='grab') return points.filter(p=>p.type==='그랩승차');
  if(group==='green') return points.filter(p=>p.type==='그린SM승차');
  if(group==='bus') return points.filter(p=>p.type==='버스승차');
  if(group==='taxi') return points.filter(p=>p.type==='택시승차');
  if(group==='terminal') return points.filter(isAirportTerminalPoint);

  return points.filter(p=>
    isAirportMainPoint(p) ||
    p.type==='그랩승차' ||
    p.type==='택시승차' || p.type==='그린SM승차' || p.type==='버스승차' ||
    isAirportTerminalPoint(p)
  );
}

async function showAirportGroup(group='all'){
  cancelPendingMapWork();
  const points=airportGroupPoints(group);

  clearSelectionRanges();
  clearAreaLabels();
  clearSelectedSystemIcons();
  if(state.clickInfo){state.clickInfo.close();state.clickInfo=null}
  if(!points.length)return;

  const token=(state.mapActionToken||0)+1;
  state.mapActionToken=token;

  const resolved=await Promise.all(
    points.map(async p=>({p,location:await resolvePoiLocationPromise(p)}))
  );

  if(state.mapActionToken!==token)return;

  const bounds=makeBounds();
  let shown=0;

  resolved.forEach(({p,location})=>{
    if(!location)return;

    createSelectedPoiMarker(p,location,false);

    // 전체: 공항 본체의 큰 범위만.
    // 소분류: 각 해당 지점 범위를 표시.
    if(group!=='all' || p.type==='공항'){
      addUnifiedPointRange(p.type,location,p);
      extendBoundsByCircle(bounds,location,pointCircleRadius(p.type,p));
    }else{
      // 마커는 지도에 보이되 화면 맞춤에는 위치를 포함.
      bounds.extend(location);
    }

    shown++;
  });

  if(shown){
    fitUnifiedBounds(bounds,{padding:86,maxZoom:16});
  }

  state.rangeSelectionKey=`airport:${state.city}:${group}`;
}

function showAirportCategory(){
  showAirportGroup('all');
}

function subItemsForNav(def){
  if(!def)return [];

  if(def.id==='airport'){
    return [
      {label:'전체',kind:'point-group',value:'all'},
      {label:'공항',kind:'point-group',value:'airport'},
      {label:'Grab',kind:'point-group',value:'grab'},
      {label:'택시',kind:'point-group',value:'taxi'},
      ...(airportGroupPoints('green').length?[{label:'Green SM',kind:'point-group',value:'green'}]:[]),
      ...(airportGroupPoints('bus').length?[{label:'버스·셔틀',kind:'point-group',value:'bus'}]:[]),
      {label:'터미널',kind:'point-group',value:'terminal'}
    ];
  }

  if(def.id==='hospital' && typeof HOSPITAL_SPECIALTIES!=='undefined'){
    return [{label:'전체',kind:'hospital-sub',value:'all'},...HOSPITAL_SPECIALTIES.map(s=>({label:s,kind:'hospital-sub',value:s}))];
  }

  if(def.kind==='business'){
    const cfg=CONFIG.categories[def.id];
    return cfg ? cfg.subs.map(s=>({label:s,kind:'business-sub',value:s})) : [];
  }

  const registeredCategory=({'market-nav':'market','attraction-nav':'attraction',shopping:'shopping'})[def.id];
  const registeredSubs=registeredCategory?['all',...CONFIG.categories[registeredCategory].subs].map(value=>({value,label:value==='all'?'전체':value,kind:'business-sub'})):[];
  if(def.kind==='area'){
    return registeredSubs.concat(currentAreas()
      .filter(a=>normalizeAreaType(a)===def.type)
      .map(a=>({label:a.name,kind:'area',value:a.name})));
  }

  if(def.id==='pharmacy'){
    return [...currentPoints().filter(p=>p.type==='약국').map(p=>({label:p.name,kind:'point',value:p.name,pointType:p.type})),
      ...placesForCurrentCity().filter(p=>p.category==='pharmacy').map(p=>({label:p.name,kind:'member-point',value:p.id}))];
  }

  if(def.kind==='point' || def.kind==='shopping'){
    return registeredSubs.concat(currentPoints()
      .filter(p=>p.type===def.type)
      .map(p=>({label:p.name,kind:'point',value:p.name,pointType:p.type})));
  }

  if(def.kind==='golf'){
    return currentGolf().map(g=>({label:g.name,kind:'golf',value:g.name}));
  }

  return [];
}

// Keep each label outside its horizontal rail, and retain the rail position on selection.
function renderMapFilterRow(selector,label,choices){
  const row=$(selector);
  const previous=row.querySelector?.('.filterChoices');
  const scrollLeft=previous?.getAttribute('aria-label')===label?previous.scrollLeft:0;
  row.innerHTML=`<span class="quickLabel">${esc(label)}</span><div class="filterChoices" role="group" aria-label="${esc(label)}">${choices}</div>`;
  const rail=row.querySelector?.('.filterChoices');
  if(rail)rail.scrollLeft=scrollLeft;
}

function renderHierarchyNav(){
  if(window.NearbyBusinesses?.renderNavigation())return;
  syncMapFilterSummary();
  renderMapFilterRow('#quickAreas','분류',
    NAV_CATEGORIES.filter(c=>state.city!=='all' || c.kind==='business' || ['shopping','market-nav','attraction-nav','golf-nav','hospital','pharmacy'].includes(c.id)).map(c=>
      `<button type="button" aria-pressed="${state.navCategory===c.id?'true':'false'}" class="navCat ${state.navCategory===c.id?'active':''}" data-nav-cat="${c.id}">${c.label}</button>`
    ).join(''));

  document.querySelectorAll('[data-nav-cat]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      resetIndependentBusinessFilters();
      const id=btn.dataset.navCat;
      window.TravelQuick?.resetMode();
      state.navCategory=id;
      state.hospitalSpecialty='all';
      state.selectedNavItem=null;
      state.restaurantTag='all';
      const def=navDef(id);
      setDbStatus(`${def?.label||'분류'} 불러오는 중…`);
      if(def?.kind==='business') state.selectedNavItem='__all__';

      if(def?.kind==='shopping'){
        state.areaType='all';
        state.cat='shopping';
        state.sub='all';
        clearSelectionRanges();
        clearAreaLabels();
        clearSelectedSystemIcons();
        renderAll();
        showShoppingCategory();
      }else if(def?.kind==='business'){
        state.areaType='all';
        focusBusinessCategory(def.id,'all');
      }else{
        state.cat='all';
        state.sub='all';
        state.areaType=def?.type||'all';
        clearSelectedSystemIcons();
        renderAll();

        if(def?.kind==='area'){
          if(state.clickInfo){
            state.clickInfo.close();
            state.clickInfo=null;
          }
          clearSelectedSystemIcons();
          showTypeRanges(def.type);
        }else if(def?.kind==='airport'){
          state.selectedNavItem='all';
          showAirportCategory();
        }else if(def?.id==='metro'){
          showMetroCategory();
        }else if(def?.kind==='point'){
          showPointCategory(def.type);
        }else if(def?.kind==='golf'){
          showGolfCategory();
        }else{
          clearSelectionRanges();
          clearSelectedSystemIcons();
        }
      }

      renderHierarchyNav();
    });
  });

  const def=navDef(state.navCategory);
  const subs=subItemsForNav(def);

  if(!def){
    $('#subNav').classList.remove('show');
    $('#subNav').innerHTML='';
    $('#tagNav').classList.remove('show');
    $('#tagNav').innerHTML='';
    return;
  }

  const allButton = def.kind==='business'
    ? `<button type="button" aria-pressed="${state.sub==='all'?'true':'false'}" class="navSub ${state.sub==='all'?'active':''}" data-business-sub="all">전체</button>`
    : '';

  $('#subNav').classList.add('show');
  renderMapFilterRow('#subNav',`${def.label} ›`,
    allButton+
    subs.map(s=>{
      if(s.kind==='hospital-sub'){
        const active=hospitalSpecialty()===s.value;
        const count=hospitalPoints(s.value).length+registeredHospitals(s.value).length;
        return `<button type="button" aria-pressed="${active}" class="navSub ${active?'active':''}" data-hospital-sub="${esc(s.value)}">${esc(s.label)} (${count})</button>`;
      }
      if(s.kind==='business-sub'){
        const shoppingExamples={
          '마트':'마트 · 롯데마트 등',
          '쇼핑몰':'쇼핑몰 · Vincom 등',
          '백화점':'백화점',
          '아울렛':'아울렛'
        };
        const label=(def.id==='shopping' ? (shoppingExamples[s.label]||s.label) : s.label);
        return `<button type="button" aria-pressed="${state.sub===s.value?'true':'false'}" class="navSub ${state.sub===s.value?'active':''}" data-business-sub="${s.value}">${label}</button>`;
      }
      if(s.kind==='area'){
        return `<button type="button" aria-pressed="${state.selectedNavItem===s.value?'true':'false'}" class="navSub ${state.selectedNavItem===s.value?'active':''}" data-nav-area="${s.value}">${s.label}</button>`;
      }
      if(s.kind==='point-group'){
        return `<button type="button" aria-pressed="${state.selectedNavItem===s.value?'true':'false'}" class="navSub ${state.selectedNavItem===s.value?'active':''}" data-point-group="${s.value}">${s.label}</button>`;
      }
      if(s.kind==='member-point'){
        return `<button type="button" aria-pressed="${state.selected===s.value}" class="navSub ${state.selected===s.value?'active':''}" data-member-point="${esc(s.value)}">${esc(s.label)} · 회원 등록</button>`;
      }
      if(s.kind==='point'){
        return `<button type="button" aria-pressed="${state.selectedNavItem===s.value?'true':'false'}" class="navSub ${s.pointType==='그랩승차'?'grabPickup':''} ${state.selectedNavItem===s.value?'active':''}" data-nav-point="${s.value}">${s.pointType==='그랩승차'?'G · ':''}${s.label}</button>`;
      }
      return `<button type="button" aria-pressed="${state.selectedNavItem===s.value?'true':'false'}" class="navSub ${state.selectedNavItem===s.value?'active':''}" data-nav-golf="${esc(s.value)}">${esc(s.label)}</button>`;
    }).join(''));


  if(def.id==='restaurant'){
    $('#tagNav').classList.add('show');
    renderMapFilterRow('#tagNav','특징 ›',
      `<button type="button" aria-pressed="${state.restaurantTag==='all'?'true':'false'}" class="navSub ${state.restaurantTag==='all'?'active':''}" data-restaurant-tag="all">전체</button>`+
      RESTAURANT_TAGS.map(tag=>
        `<button type="button" aria-pressed="${state.restaurantTag===tag?'true':'false'}" class="navSub ${state.restaurantTag===tag?'active':''}" data-restaurant-tag="${tag}">${tag}</button>`
      ).join(''));
  }else if(def.id==='hospital' && typeof hospitalPoints==='function'){
    $('#tagNav').classList.add('show');
    const points=hospitalPoints();
    const members=registeredHospitals();
    renderMapFilterRow('#tagNav','병원 ›',points.length||members.length?
      points.map(p=>`<button type="button" aria-pressed="${state.selectedNavItem===p.name}" class="navSub ${state.selectedNavItem===p.name?'active':''}" data-nav-point="${esc(p.name)}">${esc(p.name)}</button>`).join('')+
      members.map(p=>`<button type="button" aria-pressed="${state.selected===p.id}" class="navSub ${state.selected===p.id?'active':''}" data-hospital-place="${esc(p.id)}">${esc(p.name)} · 회원 등록</button>`).join('')
      :'<span class="filterEmpty">이 도시에는 확인된 해당 진료과가 없습니다.</span>');
  }else{
    $('#tagNav').classList.remove('show');
    $('#tagNav').innerHTML='';
  }

  document.querySelectorAll('[data-member-point]').forEach(btn=>btn.addEventListener('click',()=>{
    cancelPendingMapWork();state.selectedNavItem=null;selectPlace(btn.dataset.memberPoint,true,true);
  }));
  if(def.id==='pharmacy' && !subs.length)renderMapFilterRow('#subNav','약국 ›','<span class="filterEmpty">이 도시에는 등록된 약국이 없습니다.</span>');

  document.querySelectorAll('[data-hospital-sub]').forEach(btn=>btn.addEventListener('click',()=>selectHospitalSpecialty(btn.dataset.hospitalSub)));
  document.querySelectorAll('[data-hospital-place]').forEach(btn=>btn.addEventListener('click',()=>{
    cancelPendingMapWork();
    state.selectedNavItem=null;
    selectPlace(btn.dataset.hospitalPlace,true,true);
  }));

  document.querySelectorAll('[data-business-sub]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      resetIndependentBusinessFilters();
      const sub=btn.dataset.businessSub;
      const category=({'market-nav':'market','attraction-nav':'attraction',shopping:'shopping'})[def.id];
      if(category)state.cat=category;
      state.selectedNavItem=category?null:sub==='all'?'__all__':sub;
      state.sub=sub;
      renderHierarchyNav();
      focusBusinessCategory(state.cat,sub);
    });
  });


  document.querySelectorAll('[data-restaurant-tag]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      resetIndependentBusinessFilters();
      state.restaurantTag=btn.dataset.restaurantTag;
      renderHierarchyNav();
      focusBusinessCategory('restaurant',state.sub);
    });
  });

  document.querySelectorAll('[data-nav-area]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      const value=btn.dataset.navArea;state.sub='all';
      state.selectedNavItem=value;
      renderHierarchyNav();

      clearSelectionRanges();
      renderAll();
      clearSelectedSystemIcons();
      jumpToPopularArea(value,false);
    });
  });

  document.querySelectorAll('[data-point-group]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      const group=btn.dataset.pointGroup;
      state.selectedNavItem=group;
      renderHierarchyNav();
      showAirportGroup(group);
    });
  });

  document.querySelectorAll('[data-nav-point]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      const pointName=btn.dataset.navPoint;
      state.selectedNavItem=pointName;

      // 클릭 즉시 선택색 표시
      renderHierarchyNav();

      if(state.navCategory==='shopping'){
        // 등록 업체 마커와 쇼핑 전체 마커를 모두 지우고 선택한 장소만 표시
        state.cat='shopping';
        state.sub='all';
        clearBusinessMarkersOnly();
        clearSelectedSystemIcons();
      }

      renderAll();
      jumpToPoi(pointName);
    });
  });

  document.querySelectorAll('[data-nav-golf]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      const golfName=btn.dataset.navGolf;
      state.selectedNavItem=golfName;
      renderHierarchyNav();
      renderAll();
      setDbStatus(`${golfName} 선택 중…`);
      jumpToGolf(golfName);
    });
  });
}

function renderCityControls(){
  const city=currentCity();
  const listCity=document.getElementById('listCity');
  if(listCity){
    listCity.innerHTML=[['all',ALL_CITIES_VIEW],...Object.entries(CITY_DATA)].map(([key,c])=>`<option value="${key}">${esc(c.label)}</option>`).join('');
    listCity.value=state.city;
    listCity.onchange=()=>switchCity(listCity.value);
  }
  $('#activeCityName').textContent=city.label;
  $('#areaPanelTitle').textContent=`${city.label} 주요정보`;
  // Geographic guides need a specific city; the all-city scope is for registered places.
  if($('#cityInfoTools'))$('#cityInfoTools').hidden=state.city==='all';

  renderMapFilterRow('#cityChips','도시',
    [['all',ALL_CITIES_VIEW],...Object.entries(CITY_DATA)].map(([key,c])=>
      `<button type="button" aria-pressed="${state.city===key}" class="cityChip ${state.city===key?'active':''}" data-city="${key}">${c.label}</button>`
    ).join(''));

  document.querySelectorAll('[data-city]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      switchCity(btn.dataset.city);
    });
  });

  renderHierarchyNav();
}


function fitSelectedCityView(key){
  if(key==='all')return fitAllRegisteredPlacesView();
  if(!state.map || !CITY_DATA[key])return;

  const city=CITY_DATA[key];
  const extra=EXTRA_DATA[key]||{};
  const areas=[...(city.areas||[]),...(extra.zones||[])];
  const points=extra.points||[];
  const golf=state.cat==='golf'?currentGolf():[];

  const bounds=new google.maps.LatLngBounds();
  let hasGeometry=false;

  const extendPoint=(pt)=>{
    const location=validMapLocation(pt);
    if(location){
      bounds.extend(location);
      hasGeometry=true;
    }
  };

  extendPoint(city.center);

  areas.forEach(a=>{
    if(a.center)extendPoint(a.center);
    if(validMapLocation(a.center)){
      extendBoundsByCircle(bounds,a.center,areaRangeRadius(a));
    }
  });

  points.forEach(extendPoint);
  golf.forEach(extendPoint);

  if(hasGeometry){
    const maxCityZoom=key==='hanoi'?12.4:12.8;
    return smoothFitBounds(bounds,{padding:82,maxZoom:maxCityZoom,duration:620});
  }

  return focusRangeLocation(city.center,0);
}

function fitAllRegisteredPlacesView(){
  if(!state.map)return;
  const bounds=makeBounds();
  const locations=items().map(validMapLocation).filter(Boolean);
  // Empty results retain a useful country view without inventing a marker location.
  (locations.length?locations:Object.values(CITY_DATA).map(c=>c.center)).forEach(p=>bounds.extend(p));
  return fitUnifiedBounds(bounds,{padding:82,maxZoom:16});
}

function switchCity(key,{deferRender=false}={}){
  clearSearchMarker();
  window.PlaceSearch?.dismiss();
  if(key!=='all' && !CITY_DATA[key])return;
  window.NearbyBusinesses?.clear({refresh:false});
  if(typeof resetAdministrativeRegions==='function')resetAdministrativeRegions();

  cancelPendingMapWork();

  clearAreaLabels();
  clearSelectedSystemIcons();
  clearSelectionRanges();
  closeAreaPanel();

  state.city=key;
  state.hospitalSpecialty='all';
  state.navCategory=null;
  state.selectedNavItem=null;
  state.areaType='all';
  state.cat='all';
  state.sub='all';
  state.query='';
  state.ratingFilter='all';
  state.benefitFilter='all';
  state.restaurantTag='all';
  state.selected=null;

  if($('#searchInput'))$('#searchInput').value='';

  const c=currentCity();

  if(state.map){
    if(state.clickInfo){
      state.clickInfo.close();
      state.clickInfo=null;
    }
    if(state.hoverInfo)state.hoverInfo.close();

    if(!deferRender&&key!=='all'){
      fitSelectedCityView(key);
      showCityRange(key,`city:${key}`);
    }
  }

  // A category change applies the new scope and draws the final result once.
  if(deferRender)return;
  // 도시를 바꿀 때 업체 목록·마커·상세까지 전부 새 도시 기준으로 다시 그림.
  renderCityControls();
  renderRatingFilterState();
  renderAll();
  renderAreaList();
  renderPopularAreas();
  if(key==='all'){
    collapseMobileLegend();
    fitSelectedCityView(key);
  }
  setDbStatus(key==='all'?`전체 도시 · 등록 업소 ${items().length}곳`:`${c.label} 주요정보`,true);
}
function renderAreaList(){
  const city=currentCity();
  const typeLabel=AREA_TYPES.find(([id])=>id===state.areaType)?.[1];
  $('#areaPanelTitle').textContent=`${city.label} · ${state.areaType==='all'?'지역 정보':typeLabel||'지역 정보'}`;

  $('#typeFilters').innerHTML=AREA_TYPES.map(([id,label])=>
    `<button type="button" class="typeChip ${state.areaType===id?'active':''}" data-area-type="${id}">${label}</button>`
  ).join('');
  document.querySelectorAll('[data-area-type]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      cancelPendingMapWork();
      resetIndependentBusinessFilters();
      state.areaType=btn.dataset.areaType;
      state.hospitalSpecialty='all';
      const def=NAV_CATEGORIES.find(d=>d.type===state.areaType);
      state.navCategory=def?.id||null;
      state.selectedNavItem=null;
      state.cat='all';state.sub='all';
      clearSelectedSystemIcons();
      clearSelectionRanges();
      renderAll();
      renderHierarchyNav();
      if(state.clickInfo){
        state.clickInfo.close();
        state.clickInfo=null;
      }
      renderAreaList();

      if(['거리','시장','관광명소','한인생활권'].includes(state.areaType)){
        clearSelectedSystemIcons();
        showTypeRanges(state.areaType);
      }else if(state.areaType==='골프장'){
        showGolfCategory();
      }else if(state.areaType==='공항'){
        showAirportCategory();
      }else if(state.areaType==='전철역'){
        showMetroCategory();
      }else if(def?.kind==='point'){
        showPointCategory(state.areaType);
      }else if(state.areaType==='all'){
        clearSelectedSystemIcons();
        showCityRange(state.city,`type:${state.city}:all`);
      }else{
        clearSelectionRanges();
        clearSelectedSystemIcons();
      }
    });
  });

  const allRows=[];

  currentAreas().forEach(a=>{
    allRows.push({
      kind:'area',
      name:a.name,
      type:normalizeAreaType(a),
      desc:a.desc,
      color:a.color
    });
  });

  currentPoints().forEach(p=>{
    if(p.type==='병원' && state.areaType==='병원' && typeof hospitalPoints==='function' && !hospitalPoints().includes(p))return;
    const airportFamily=isAirportMainPoint(p)||isAirportTerminalPoint(p)||['그랩승차','택시승차','그린SM승차','버스승차'].includes(p.type);
    allRows.push({
      kind:'point',
      name:p.name,
      type:airportFamily?'공항':p.type,
      actualType:p.type,
      desc:p.type==='병원' && p.specialties?`${p.specialties.join(' · ')} · ${p.desc}`:p.desc,
      icon:p.type==='유람선·수상버스'?businessGlyph('boat'):p.type==='시티투어 버스'?businessGlyph('bus'):p.icon||'•'
    });
  });

  currentGolf().forEach(g=>{
    allRows.push({
      kind:'golf',
      name:g.name,
      type:'골프장',
      desc:esc(g.address||""),
      icon:'⛳'
    });
  });

  const filtered=state.areaType==='all'?allRows:allRows.filter(r=>r.type===state.areaType);

  const order=['거리','시장','공항','전철역','기차역','유람선·수상버스','시티투어 버스','한인생활권','병원','약국','관광명소','골프장'];
  const sections=order.map(type=>[type,filtered.filter(r=>r.type===type)]).filter(([,rows])=>rows.length);

  $('#areaList').innerHTML=sections.length?sections.map(([type,rows])=>`
    <div class="areaSectionTitle">${city.label} · ${type} (${rows.length})</div>
    ${rows.map(r=>`
      <button class="areaRow" type="button"
        ${r.kind==='area'?`data-area-row="${r.name}"`:r.kind==='golf'?`data-golf-row="${esc(r.name)}"`:`data-poi-row="${r.name}"`}>
        <div class="areaRowTop">
          ${r.kind==='area'?`<i class="sw" style="background:${r.color}66"></i>`:`<span>${r.icon||'•'}</span>`}
          <span>${esc(r.name)}</span>
          <span class="areaType">${r.actualType||r.type}</span>
        </div>
        <div class="areaRowDesc">${r.desc||''}</div>
      </button>
    `).join('')}
  `).join(''):'<div class="areaRowDesc" style="padding:12px">해당 분류의 위치가 아직 없습니다.</div>';
  $('#areaList').scrollTop=0;

  document.querySelectorAll('[data-area-row]').forEach(btn=>{
    btn.addEventListener('click',()=>jumpToPopularArea(btn.dataset.areaRow,false));
  });
  document.querySelectorAll('[data-golf-row]').forEach(btn=>{
    btn.addEventListener('click',()=>jumpToGolf(btn.dataset.golfRow));
  });
  document.querySelectorAll('[data-poi-row]').forEach(btn=>{
    btn.addEventListener('click',()=>jumpToPoi(btn.dataset.poiRow));
  });
}


function isMobileMapLayout(){
  return window.matchMedia('(max-width: 900px)').matches;
}

let mapResizeFrame=0,mapResizeInstance=null,mapResizeSize='',mapResizeForce=false;
function refreshMapAfterMobileLayout({force=false}={}){
  if(!state.map)return;
  mapResizeForce=mapResizeForce||force;
  if(mapResizeFrame)return;
  mapResizeFrame=requestAnimationFrame(()=>{
    mapResizeFrame=0;
    const map=state.map,node=$('#map');
    if(!map||!node)return;
    const rect=node.getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const size=Math.round(rect.width)+'x'+Math.round(rect.height);
    if(!mapResizeForce&&mapResizeInstance===map&&mapResizeSize===size)return;
    mapResizeForce=false;mapResizeInstance=map;mapResizeSize=size;
    const center=map.getCenter?.();
    google.maps.event.trigger(map,'resize');
    if(center)map.setCenter(center);
  });
}

function mapFilterSummary(){
  const def=navDef(state.navCategory);
  const parts=[state.nearby?'주변':currentCity().label];
  const category=def?.label || CONFIG.categories[state.cat]?.label;
  if(category)parts.push(category);
  if(def?.id==='hospital' && typeof hospitalSpecialty==='function' && hospitalSpecialty()!=='all')parts.push(hospitalSpecialty());
  if(state.sub && state.sub!=='all')parts.push(state.sub);
  const item=state.selectedNavItem;
  if(item && !['all','__all__',state.sub].includes(item)){
    const label=def?.id==='airport'
      ? ({airport:'공항',grab:'Grab',taxi:'택시',green:'Green SM',bus:'버스·셔틀',terminal:'터미널'}[item]||item)
      : item;
    parts.push(label);
  }
  if(state.restaurantTag && state.restaurantTag!=='all')parts.push(state.restaurantTag);
  if(state.ratingFilter && state.ratingFilter!=='all')parts.push(['3plus','4plus','4.5'].includes(state.ratingFilter)?`${state.ratingFilter.replace('plus','')}★ 이상`:`${state.ratingFilter}★`);
  if(state.benefitFilter && state.benefitFilter!=='all')parts.push(state.benefitFilter==='recommended'?'강추업소':'혜택업소');
  if(state.query)parts.push(`검색: ${state.query}`);
  if(parts.length===1)parts.push(state.city==='all'?'등록 업소':'전체');
  return parts;
}

function syncMapFilterSummary(){
  const title=$('#areaLegendTitle');
  if(!title)return;
  const parts=mapFilterSummary();
  const city=$('#activeCityName'),selection=$('#filterSelectionSummary');
  if(city)city.textContent=parts[0];
  if(selection)selection.textContent=` · ${parts.slice(1).join(' · ')}`;
  const expanded=!$('#areaLegend')?.classList.contains('mobileCollapsed');
  const full=parts.join(' · ');
  title.title=full;
  title.setAttribute('aria-label',`지도 필터 ${expanded?'접기':'열기'}: ${full}`);
}

// Both desktop and mobile share one disclosure state; filters and layers are untouched.
function setMobileLegendExpanded(expanded,{restoreFocus=false}={}){
  const legend=$('#areaLegend');
  if(!legend)return;
  const title=$('#areaLegendTitle'),body=$('#areaLegendBody');
  if(!expanded && (restoreFocus || body?.contains(document.activeElement)))title?.focus({preventScroll:true});
  legend.classList.toggle('mobileCollapsed',!expanded);
  if(body)body.hidden=!expanded;
  title?.setAttribute('aria-expanded',String(expanded));
  const label=title?.querySelector('.filterToggleLabel');
  if(label)label.textContent=expanded?'접기':'필터';
  if(expanded){
    closeSystemInfo();
    closeAreaPanel();
    if($('#detail')?.classList.contains('show'))closeDetailPanel();
  }
  syncMapFilterSummary();
}

function collapseMobileLegend(){
  if(isMobileMapLayout())setMobileLegendExpanded(false);
}

function closeMobileBusinessList(){
  $('#businessSide')?.classList.remove('mobileOpen');
  window.MobileSheets?.closeBusiness();
  $('.mapwrap')?.classList.remove('listOpen');
  refreshMapAfterMobileLayout();
}

function openMobileBusinessList(){
  if(!isMobileMapLayout())return;
  window.MapUX?.dismissSearch();
  collapseMobileLegend();
  if($('#detail')?.classList.contains('show'))closeDetailPanel();
  closeAreaPanel();
  $('#businessSide')?.classList.add('mobileOpen');
  window.MobileSheets?.syncBusiness('list','',true);
  $('.mapwrap')?.classList.add('listOpen');
  refreshMapAfterMobileLayout();
}

function syncMobileListCount(){
  const count=$('#mobileListCount');
  if(count){const rows=items({forList:true});count.textContent=String(rows.length+(window.TravelQuick?.extraRows(rows).length||0));}
}

function bindAreaNavigation(){
  const panel=$('#areaPanel');
  const title=$('#areaLegendTitle');
  const legend=$('#areaLegend');

  title.addEventListener('click',()=>{
    setMobileLegendExpanded(legend.classList.contains('mobileCollapsed'));
  });
  $('#closeMapFilters')?.addEventListener('click',()=>setMobileLegendExpanded(false,{restoreFocus:true}));
  $('#openAreaDirectory')?.addEventListener('click',()=>{
    setMobileLegendExpanded(false);
    renderAreaList();
    panel.classList.add('show');
    $('#areaPanelClose')?.focus({preventScroll:true});
  });

  $('#areaPanelClose').addEventListener('click',()=>{
    panel.classList.remove('show');
    title.classList.remove('open');
    title.focus({preventScroll:true});
  });

  $('#mobileListBtn')?.addEventListener('click',openMobileBusinessList);
  $('#mobileListClose')?.addEventListener('click',closeMobileBusinessList);

  renderCityControls();
  renderAreaList();
  syncMobileListCount();

  setMobileLegendExpanded(false);
}

function renderPopularAreas(){
  // 기본 화면에서는 지역 범위를 표시하지 않습니다.
  // 지역/대분류/소분류를 클릭할 때 selectionOverlays로 필요한 범위만 표시합니다.
  clearPopularAreas();
}

function clearUserLocation(){
  if(state.userMarker){state.userMarker.setMap(null);state.userMarker=null}
  if(state.userAccuracyCircle){state.userAccuracyCircle.setMap(null);state.userAccuracyCircle=null}
  if(state.userInfo){state.userInfo.close();state.userInfo=null}
  state.userLocationInfo=null;
  const btn=$('#locBtn');if(btn){btn.title='현재 위치 확인';btn.setAttribute('aria-label','현재 위치 찾기');}
}

function showUserLocation(fix, autoZoom=true){
  if(!state.map||!window.google?.maps)return false;
  const point=validMapLocation(fix),accuracy=fix?.accuracy;
  if(!point||!Number.isFinite(accuracy)||accuracy<=0)return false;
  const name=fix.approximate?'기기 추정 위치':'내 현재 위치';

  if(!state.userMarker){
    state.userMarker=new google.maps.Marker({
      map:state.map,
      position:point,
      title:name,
      zIndex:9999,
      icon:{
        path:google.maps.SymbolPath.CIRCLE,
        scale:9,
        fillColor:'#1a73e8',
        fillOpacity:1,
        strokeColor:'#ffffff',
        strokeWeight:1.5
      }
    });
  }else{
    state.userMarker.setPosition(point);state.userMarker.setTitle?.(name);
  }

  if(!state.userAccuracyCircle){
    state.userAccuracyCircle=new google.maps.Circle({
      map:state.map,
      center:point,
      radius:accuracy,
      fillColor:'#1a73e8',
      fillOpacity:.12,
      strokeColor:'#1a73e8',
      strokeOpacity:.34,
      strokeWeight:1,
      clickable:true,
      zIndex:1
    });
  }else{
    state.userAccuracyCircle.setCenter(point);
    state.userAccuracyCircle.setRadius(accuracy);
  }

  window.DestinationLine?.sync();
  state.userLocationInfo={name,type:'기기가 반환한 위치',description:`추정 오차 약 ±${window.DeviceLocation?.label(accuracy)||accuracy+'m'}. 파란 원은 기기 추정 오차 범위입니다.`,...point,timestamp:fix.timestamp};
  if(!state.userInfo){
    state.userInfo=new google.maps.InfoWindow();
    for(const target of [state.userMarker,state.userAccuracyCircle]){
      target.addListener('mouseover',()=>{if(supportsMapHover())showPositionHover(state.userMarker.getPosition(),mapFeatureHtml(state.userLocationInfo))});
      target.addListener('mouseout',hideHover);
      target.addListener('click',()=>showClickInfo(state.userMarker.getPosition(),mapFeatureHtml(state.userLocationInfo)));
    }
  }

  if(autoZoom){
    cancelPendingMapWork();
    // Center on the validated coordinate; do not queue a second animated pan.
    state.map.setCenter(point);
    const zoom=fix.approximate?Math.max(3,Math.min(16,Math.floor(Math.log2(40000000/(Math.max(accuracy,75)*9))))):17;
    state.map.setZoom(zoom);
  }

  const btn=$('#locBtn');
  btn.title=`${name} · 기기 추정 오차 ±${window.DeviceLocation?.label(accuracy)||accuracy+'m'}`;
  btn.setAttribute('aria-label',btn.title);
  return true;
}
