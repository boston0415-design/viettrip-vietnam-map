/* Shared, persistent place search. Google content stays in this open panel only. */
(() => {
  const byId=id=>document.getElementById(id);
  const text=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9가-힣]+/g,' ').trim();
  let revision=0,timer=null,session=null,service=null,rows=[],active=-1,query='',request=null,composing=false,external=null;
  const input=()=>byId('searchInput');
  const syncClear=()=>{const button=byId('searchClear');if(button)button.hidden=!input()?.value;};
  const rowKey=row=>row.source+':'+(row.id||row.placeId);
  const position=p=>typeof googlePhotoPosition==='function'?googlePhotoPosition(p):null;
  // db() can return newly parsed objects. Key derived search text by stable
  // id, check all searchable fields and drop removed entries on each pass.
  let searchIndex=new Map(),indexSearch,indexVocabulary,indexIntent;
  function localMatches(q){
    const key=text(q),words=key.split(' ');if(!key)return [];
    const compact=key.replace(/ /g,''),search=window.NameSearch;
    if(indexSearch!==search||indexVocabulary!==window.SearchVocabulary||indexIntent!==window.AIQueryIntent){
      searchIndex.clear();
      indexSearch=search;indexVocabulary=window.SearchVocabulary;indexIntent=window.AIQueryIntent;
    }
    const score=search?.matcher?.(q),next=new Map(),hits=[];
    for(const p of db().places||[]){
      if(!CONFIG.categories[p.category]||p.subcategory==='프라이빗 룸')continue;
      const source=[p.name,p.address,p.area,catLabel(p.category),p.subcategory,offersFootMassage(p)?'발마사지 foot massage':'',(p.tags||[]).join(' ')].join(' ');
      let entry=searchIndex.get(p.id);
      if(!entry||entry.source!==source||entry.name!==p.name){
        const haystack=text(source),prepared=score?search.prepareName(p.name,haystack):null;
        entry={source,name:p.name,prepared,haystack,normalized:prepared?.normalized??text(p.name)};
      }
      next.set(p.id,entry);
      const {normalized:name,haystack}=entry;
      const aliasRank=score?score(entry.prepared):search?.score(p.name,q,haystack)??-1;
      if(aliasRank>=0||words.every(word=>haystack.includes(word))||(compact.length>=3&&name.replace(/ /g,'').includes(compact))){
        hits.push({p,rank:aliasRank>=0?aliasRank:name===key?0:name.startsWith(key)?1:name.includes(key)?2:5});
      }
    }
    searchIndex=next;
    return hits.sort((a,b)=>a.rank-b.rank||String(a.p.name).localeCompare(String(b.p.name),'ko'))
      .slice(0,8).map(({p})=>({id:p.id,name:p.name,address:[CITY_DATA[placeCityKey(p)]?.label,p.address||p.area].filter(Boolean).join(' · '),source:'member',placeId:p.googlePlaceId||googlePhotoSavedId(googlePhotoKey(p))||undefined}));
  }
  const cityView=q=>window.NameSearch?.cityViewIntent(q);
  const cityViewA={source:'google',placeId:'ChIJs4ybpH0vdTER3iOzHpY64Ws',name:'Sunrise CityView - Block A',address:'33 Nguyễn Hữu Thọ, Tân Hưng, Hồ Chí Minh 700000, Việt Nam'};
  function matchesCityView(row,intent){
    if(!intent)return true;
    const name=text(row.name).replace(/city\s*view/g,'cityview').replace(/(?:선라이즈|썬라이즈)/g,'sunrise ').replace(/시티\s*뷰/g,'cityview ').replace(/(?:블록|블럭|타워|동)/g,' block ').replace(/\s+/g,' ').trim();
    const address=text(row.address);
    if(row.placeId===cityViewA.placeId)return intent.tower!=='B';
    if(!/\bsunrise\s*cityview\b/.test(name)&&!(/\bcityview\b/.test(name)&&/nguyen huu tho/.test(address)))return false;
    if(!intent.tower)return true;
    const block=new RegExp('(?:^| )(?:(?:block|tower|thap) )?'+intent.tower.toLowerCase()+'(?: |$)');
    return block.test(name);
  }
  function mergeMatches(q,local,googleRows=[]){
    const intent=cityView(q),matchingLocal=local.filter(r=>matchesCityView(r,intent)),memberIds=new Set(matchingLocal.map(row=>row.placeId).filter(Boolean));
    const known=intent&&intent.tower!=='B'?[cityViewA]:[];
    const seen=new Set(memberIds);
    const other=[...known,...googleRows].filter(r=>r.placeId&&!seen.has(r.placeId)&&matchesCityView(r,intent)&&seen.add(r.placeId));
    return [...matchingLocal,...other.slice(0,5)];
  }
  function show(message=''){
    const list=byId('placeSearchList'),box=byId('placeSearchResults');if(!list)return;
    box.hidden=false;input().setAttribute('aria-expanded','true');
    window.MapUX?.syncSearchAction();
    // Keep an option's DOM node while Google suggestions arrive. Replacing the
    // touched row between pointerdown and click would drop that selection.
    const old=new Map([...list.children].map(node=>[node.dataset.rowKey,node]));
    rows.forEach((row,i)=>{
      const key=rowKey(row),node=old.get(key)||document.createElement('button');old.delete(key);
      node.type='button';node.className='placeSearchOption';node.id='placeSuggestion'+i;node.dataset.searchIndex=i;node.dataset.rowKey=key;
      node.setAttribute('role','option');node.setAttribute('aria-selected',String(i===active));
      const html=`<span class="searchResultIcon" aria-hidden="true">${row.source==='member'?'◉':'⌖'}</span><span class="searchResultCopy"><strong>${esc(row.name)}</strong><small>${esc(row.address||'주소 확인 중')}</small><em>${row.source==='member'?'회원 등록 업소':'Google 지도 장소'}</em>${row.source==='member'?(window.MapUX?.searchMeta(row.id)||''):''}</span>`;
      if(node._searchHtml!==html){node.innerHTML=html;node._searchHtml=html;}
      if(list.children[i]!==node)list.insertBefore(node,list.children[i]||null);
    });
    for(const node of old.values())node.remove();
    byId('placeSearchStatus').textContent=message || (rows.length?'업소를 선택하면 상세 정보를 볼 수 있어요.':'일치하는 장소가 없습니다. 이름이나 도로명 주소를 확인해 주세요.');
    byId('placeSearchCredit').hidden=!rows.some(row=>row.source==='google');
    if(active>=0)input().setAttribute('aria-activedescendant','placeSuggestion'+active);else input().removeAttribute('aria-activedescendant');
  }
  function dismiss(){
    revision++;clearTimeout(timer);timer=null;request=null;
    byId('placeSearchResults').hidden=true;input().setAttribute('aria-expanded','false');input().removeAttribute('aria-activedescendant');active=-1;
    window.MapUX?.endSearch('place');
  }
  function services(){
    const lib=window.google?.maps?.places;
    if(!state.map||!lib?.PlacesService)return null;
    return new lib.PlacesService(state.map);
  }
  async function suggestions(q,version){
    if(request?.q===q && request.version===version)return request.promise;
    if(cityView(q)?.tower==='A'){
      rows=mergeMatches(q,localMatches(q));show();return rows;
    }
    const lib=window.google?.maps?.places;
    if(!lib?.AutocompleteService || !state.map){show(rows.length?'회원 등록 업소입니다. Google 검색은 지도 연결 후 사용할 수 있어요.':'지도 연결 후 다시 검색해 주세요.');return rows;}
    service ||= new lib.AutocompleteService();
    session ||= lib.AutocompleteSessionToken?new lib.AutocompleteSessionToken():undefined;
    const promise=(async()=>{
      try{
        const center=position(state.map.getCenter?.())||currentCity()?.center;
        const predictions=await googlePhotoRequest(service,'getPlacePredictions',{
          input:window.NameSearch?.googleQuery(q)||q,componentRestrictions:{country:'vn'},sessionToken:session,
          ...(center?{locationBias:{center,radius:50000}}:{})
        });
        if(version!==revision || q!==input().value.trim())return [];
        const local=localMatches(q);
        const selectedKey=rows[active]?rowKey(rows[active]):null;
        rows=mergeMatches(q,local,(predictions||[]).map(p=>({placeId:p.place_id,name:p.structured_formatting?.main_text||p.description,address:p.structured_formatting?.secondary_text||'',source:'google'})));
        active=selectedKey?rows.findIndex(row=>rowKey(row)===selectedKey):-1;show();return rows;
      }catch{
        if(version===revision)show(rows.length?'Google 연결이 지연됩니다. 회원 등록 업소는 선택할 수 있어요.':'Google 검색에 연결하지 못했습니다. 검색 버튼으로 다시 시도해 주세요.');
        return version===revision?rows:[];
      }
    })();
    request={q,version,promise};return promise;
  }
  function changed(event){
    syncClear();
    if(event?.type==='input' && external?.loading)closeDetailPanel();
    revision++;clearTimeout(timer);request=null;query=input().value.trim();active=-1;
    if(!query){session=null;rows=[];dismiss();return;}
    window.MapUX?.beginSearch('place');
    rows=mergeMatches(query,localMatches(query));show(composing?'입력 중…':query.length<2?'두 글자 이상 입력하면 Google 장소도 찾아드려요.':'Google 장소 확인 중…');
    if(composing||query.length<2)return;
    const version=revision,q=query;timer=setTimeout(()=>suggestions(q,version),350);
  }
  function resetScope(){
    window.NearbyBusinesses?.clear({refresh:false});
    window.PersonalPlaces?.setView('all');
    cancelPendingMapWork();clearSelectionRanges();clearAreaLabels();clearSelectedSystemIcons();
    closeSystemInfo();closeAreaPanel();setMobileLegendExpanded(false);
    if(isMobileMapLayout())closeMobileBusinessList();
    state.query='';state.cat='all';state.sub='all';state.navCategory=null;state.selectedNavItem=null;state.restaurantTag='all';state.ratingFilter='all';state.benefitFilter='all';state.areaType='all';state.hospitalSpecialty='all';
  }
  async function openMember(id){
    const p=db().places.find(p=>p.id===id);if(!p)return;
    dismiss();session=null;input().blur();clearSearchMarker();resetScope();
    state.city=placeCityKey(p)||'all';clearQuery();
    renderCityControls();renderAreaList();renderPopularAreas();renderAll();renderHierarchyNav();
    const selection=selectPlace(p.id,true,false);setDetailExpanded(true);await selection;
  }
  function currentPlace(){return external?.place||null;}
  function shareablePlace(){const p=external?.place;if(!p)return null;return {...p,googleRating:external.raw?.rating,googleReviewCount:external.raw?.user_ratings_total};}
  function clearExternal(){
    if(!external)return;
    window.PlaceTrip?.close();
    external=null;state.searchCandidate=null;
    window.DetailSheetResize?.reset();
    if(state.searchMarker){state.searchMarker.setMap(null);state.searchMarker=null;}
    byId('detail')?.classList.remove('externalDetail','michelinDetail','show');
    document.querySelector('.mapwrap')?.classList.remove('detailOpen');
  }
  function resultPlace(raw,fallback){
    const pos=position(raw)||position(fallback.position)||{};
    return {name:raw?.name||fallback.name||'선택한 장소',address:raw?.formatted_address||fallback.address||'',placeId:raw?.place_id||fallback.placeId,types:raw?.types||[],...pos};
  }
  async function openGoogle(row){
    window.MapUX?.dismissSearch();
    if(external?.place.placeId===row.placeId){dismiss();input().blur();setDetailExpanded(true);return true;}
    const searchSession=session;clearQuery();
    closeDetailPanel();clearSearchMarker();resetScope();state.selected=null;
    const entry={place:resultPlace(null,row),loading:true,raw:null,error:false,version:0,rendered:-1};external=entry;
    detailPlaceId='google:'+row.placeId;detailExpanded=true;
    renderAll();byId('detail').scrollTop=0;renderHierarchyNav();
    const svc=services();
    try{
      if(!svc)throw Error('UNAVAILABLE');
      const raw=await googlePhotoRequest(svc,'getDetails',{
        placeId:row.placeId,fields:['place_id','name','formatted_address','geometry','types','business_status','formatted_phone_number','international_phone_number','website','opening_hours','utc_offset_minutes','rating','user_ratings_total','photos','url'],
        ...(searchSession?{sessionToken:searchSession}:{})
      });
      if(external!==entry)return true;
      if(!raw)throw Error('NOT_FOUND');
      entry.raw=raw;entry.place=resultPlace(raw,row);entry.loading=false;entry.version++;window.MapSearchTrail?.syncTravel();
      const p=entry.place,registered=findRegisteredMatchForSearch(p);
      if(registered){await openMember(registered.id);return true;}
      clearQuery();state.searchCandidate=p;
      if(position(p)){
        state.searchMarker=new google.maps.Marker({map:state.map,position:position(p),title:p.name,zIndex:9998});
        state.searchMarker.addListener('click',()=>revealOnPin(entry));
      }
      renderDetail();
      if(position(p)){await focusLocationAtZoom(position(p),17);if(external===entry)positionSelectedPlaceInView();}
    }catch{
      if(external!==entry)return true;
      entry.loading=false;entry.error=true;entry.version++;renderDetail();
    }
    return true;
  }
  // A Michelin directory result already names one official venue and address. 
  // Require both matching name and street address before placing a Google pin.
  function verifiedMichelinCandidate(official,results){
    const canonical=v=>text(v).replace(/\b(street|road|ward|district|floor|vietnam)\b/g,' ').replace(/\s+/g,' ').trim();
    const cityPattern={hcmc:/\b(ho chi minh|hcmc|saigon)\b/,hanoi:/\b(ha noi|hanoi)\b/,danang:/\b(da nang|danang|hoi an)\b/}[official.city];
    const streetParts=String(official.address||'').split(',').map(canonical).filter(part=>/\d/.test(part)&&part.split(' ').length>=3&&/[a-z]{2,}/.test(part));
    const name=canonical(official.name);
    if(!name||!streetParts.length)return null;
    const matches=(results||[]).filter(raw=>{
      const actual=canonical(raw.name),address=canonical(raw.formatted_address),loc=position(raw);
      const sameName=actual===name||actual.startsWith(name+' ')||name.startsWith(actual+' ');
      return raw.place_id&&loc&&actual.length>=3&&sameName&&(!cityPattern||cityPattern.test(address))&&streetParts.some(part=>(' '+address+' ').includes(' '+part+' '));
    });
    return matches.length===1?matches[0]:null;
  }
  function revealOnPin(entry){
    if(external!==entry)return;
    if(entry.mapOnly){entry.mapOnly=false;entry.version++;}
    renderDetail();setDetailExpanded(true);
    if(byId('businessSide')?.dataset.mobileSheetStage==='compact')window.MobileSheets?.businessStage?.('middle');
  }
  async function openMichelin(official,back){
    window.MapSearchTrail?.exit();window.MapUX?.dismissSearch();dismiss();session=null;input().blur();
    window.ChatDock?.close();window.DestinationLine?.clear();closeDetailPanel();clearSearchMarker();resetScope();state.selected=null;
    state.city=official.city;input().value='';syncClear();
    const place={name:official.name,address:official.address,category:'restaurant',subcategory:official.cuisineLabel||official.cuisine||'',area:official.cityLabel||'',michelinId:official.id,michelinTier:official.tierLabel||'',michelinGreen:official.green,description:official.tierLabel||'',officialUrl:official.url,lat:official.lat,lng:official.lng};
    const entry={michelin:official,place,back,loading:!position(place),raw:null,error:false,version:0,rendered:-1};external=entry;
    detailPlaceId='michelin:'+official.id;detailExpanded=true;
    renderCityControls();renderAreaList();renderPopularAreas();renderAll();renderHierarchyNav();
    try{
      if(!state.map)await loadGoogle();
      if(external!==entry)return;
      if(position(place)){state.searchCandidate=place;state.map.setCenter(position(place));state.map.setZoom?.(17);renderDetail();positionSelectedPlaceInView();}
      const svc=services();if(!svc)throw Error('UNAVAILABLE');
      const city=CITY_DATA[official.city];
      const candidates=await googlePhotoRequest(svc,'findPlaceFromQuery',{
        query:official.name+', '+official.address,
        fields:['place_id','name','formatted_address','geometry'],
        ...(city?.center?{locationBias:{center:city.center,radius:50000}}:{})
      });
      if(external!==entry)return;
      const match=verifiedMichelinCandidate(official,candidates);
      if(!match)throw Error('UNVERIFIED_LOCATION');
      const loc=position(match);
      entry.place={...place,placeId:match.place_id,...loc};
      entry.loading=false;entry.version++;state.searchCandidate=entry.place;
      const registered=findRegisteredMatchForSearch(entry.place);
      if(registered){window.MichelinDirectory?.rememberMember(registered,official);await openMember(registered.id);return;}
      state.searchMarker=new google.maps.Marker({map:state.map,position:loc,title:place.name,zIndex:10000,icon:businessMarkerIcon('restaurant','베트남',true),label:selectedBusinessLabel(place),optimized:false});
      state.searchMarker.addListener('click',()=>revealOnPin(entry));
      cancelPendingMapWork();state.map.setCenter(loc);if((state.map.getZoom?.()||0)<17)state.map.setZoom?.(17);
      renderDetail();positionSelectedPlaceInView();
      // Additional details are optional. A verified map pin remains even if they fail.
      try{
        const raw=await googlePhotoRequest(svc,'getDetails',{placeId:match.place_id,fields:['place_id','name','formatted_address','geometry','types','business_status','formatted_phone_number','international_phone_number','website','opening_hours','utc_offset_minutes','rating','user_ratings_total','photos','url']});
        if(external!==entry)return;
        if(raw){entry.raw=raw;entry.place.types=raw.types||[];entry.version++;renderDetail();}
      }catch{}
    }catch{
      if(external!==entry)return;
      entry.loading=false;entry.error=!position(entry.place);entry.version++;
      if(!entry.error&&state.map&&!state.searchMarker&&!window.TravelQuick?.isSpecial()){
        state.searchMarker=new google.maps.Marker({map:state.map,position:position(entry.place),title:place.name,zIndex:10000,icon:businessMarkerIcon('restaurant','베트남',true),label:selectedBusinessLabel(place),optimized:false});
        state.searchMarker.addListener('click',()=>revealOnPin(entry));
      }
      renderDetail();
    }
  }
  function renderMichelin(entry){
    const panel=byId('detail');
    if(entry.mapOnly)return true;
    if(entry.rendered>=0&&window.MobileSheets?.deferUpdate?.(panel,renderDetail))return true;
    if(window.DetailSheetResize?.isInteracting()){window.DetailSheetResize.deferRefresh();return true;}
    if(entry.rendered===entry.version&&panel.classList.contains('show')){syncDetailPanelLayout();return true;}
    const readingTop=entry.rendered>=0?panel.querySelector('.detailScroll')?.scrollTop||0:0;
    entry.rendered=entry.version;
    const p=entry.place,raw=entry.raw||{},maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+p.address)+(p.placeId?'&query_place_id='+encodeURIComponent(p.placeId):'');
    const status=entry.loading?'지도 위치 확인 중…':entry.error?'정확한 위치를 확인하지 못했습니다. 공식 주소 또는 Google 지도에서 확인해 주세요.':'';
    const phone=raw.formatted_phone_number||raw.international_phone_number,dial=String(raw.international_phone_number||phone||'').replace(/[^+0-9]/g,''),website=googlePhotoSafeUrl(raw.website);
    const confirmed=Boolean(position(p));
    const booking=typeof michelinBookingLinkHtml==='function'?michelinBookingLinkHtml(entry.michelin,raw,p.placeId):'';
    panel.classList.add('show','externalDetail','michelinDetail');document.querySelector('.mapwrap').classList.add('detailOpen');
    panel.innerHTML=`<div class="detailHeader"><div class="detailTitleWrap"><h2><span class="detailName">${esc(p.name)}</span></h2><span class="micDetailTier">${esc(p.michelinTier)}${p.michelinGreen?` <span class="micDetailGreen">· 그린 스타</span>`:''} </span></div><button type="button" id="detailMapFocusBtn" class="detailMapFocusBtn" aria-label="선택한 업소 지도에서 크게 보기">지도 크게</button><button id="detailCloseBtn" class="detailClose" type="button" aria-label="상세 닫기">×</button></div>
    <div class="detailSummary"><div class="detailSummaryMeta"><span>식당 · ${esc(p.subcategory)}</span></div></div>
    <div class="detailQuickActions${booking?' hasBooking':''}" role="group" aria-label="업소 주요 기능">${confirmed?businessDirectionsLinkHtml(p,true):`<a class="directionsButton" href="${esc(maps)}" target="_blank" rel="noopener noreferrer">길찾기 ↗</a>`}<button type="button" class="grabButton" data-grab-address="${esc(p.address)}" data-grab-name="${esc(p.name)}" data-grab-lat="${esc(p.lat??'')}" data-grab-lng="${esc(p.lng??'')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 10 2-5h10l2 5M4 10h16v8H4zM7 18v2m10-2v2M7 13h1m8 0h1"/></svg><span>그랩</span></button>${window.BusinessShare?.html(p)||''}${booking}<button type="button" id="detailExpandBtn" aria-expanded="false" aria-controls="detailBody">상세보기</button></div>
    ${businessAddressHtml(p)}
    <div id="detailBody" class="detailBody">${status?`<p class="externalLoad" role="status">${esc(status)}</p>`:''}${entry.error?'<button type="button" id="retryMichelin" class="btn">위치 다시 확인</button>':''}${window.BusinessContacts?.html(p,raw,entry.michelin,!entry.loading)||''}
    ${Number.isFinite(raw.rating)?`<p class="externalMeta"><span>Google 평점 ★ ${raw.rating.toFixed(1)}</span> · <a href="${esc(maps)}" target="_blank" rel="noopener noreferrer">후기 ${Number(raw.user_ratings_total||0).toLocaleString()}개 ↗</a></p>`:''}
    <section id="externalPhotos" class="googlePlacePhotos" aria-label="업소 사진"></section>
    ${window.MichelinDirectory?.detailInfoHtml(entry.michelin)||''}

    <div class="externalFooter"><a href="${esc(p.officialUrl)}" target="_blank" rel="noopener noreferrer">미쉐린 공식 가이드 ↗</a>${entry.error?`<a href="${esc(maps)}" target="_blank" rel="noopener noreferrer">외부 지도에서 위치 확인 ↗</a>`:''}<div id="externalAttributions"></div></div></div>`;
    photos(entry);
    for(const html of raw.html_attributions||[])byId('externalAttributions').append(googlePhotoAttribution(html));
    byId('detailCloseBtn').onclick=()=>{closeDetailPanel();entry.back?.();};
    byId('detailExpandBtn').onclick=()=>setDetailExpanded(!detailExpanded);
    byId('detailMapFocusBtn').onclick=()=>{if(window.MobileSheets?.toggleBusinessDetail())return;if(!confirmed)return;entry.mapOnly=true;window.PlaceTrip?.close();panel.classList.remove('show');byId('businessSide')?.removeAttribute('data-detail');document.querySelector('.mapwrap')?.classList.remove('detailOpen');window.ListLayout?.setCollapsed(true);state.map?.setCenter(position(p));};
    if(byId('retryMichelin'))byId('retryMichelin').onclick=()=>openMichelin(entry.michelin,entry.back);
    syncDetailPanelLayout();
    const reading=panel.querySelector('.detailScroll');
    if(reading&&readingTop)reading.scrollTop=readingTop;
    return true;
  }
  function clearQuery(){dismiss();session=null;if(input()){input().value='';input().blur();syncClear();}}
   function exitSelection(){clearQuery();closeDetailPanel();clearSearchMarker();resetScope();renderCityControls();renderAll();renderHierarchyNav();if(state.map&&typeof fitSelectedCityView==='function')fitSelectedCityView(state.city);}
  function travelDestination(row,member=false){
    if(!row)return null;
    if(member||row.source==='member')return db().places.find(p=>p.id===row.id)||null;
    if(external?.place?.placeId&&external.place.placeId===row.placeId)return external.place;
    const pos=position(row)||position(row.position)||{};
    return {name:row.name,address:row.address,placeId:row.placeId,...pos};
  }
  function select(row){if(!row)return;window.TravelQuick?.resetMode();const original=input().value.trim();window.MapSearchTrail?.show(row.name,{label:'검색 결과',detail:true,back:()=>{input().value=original;input().focus();changed();},clear:exitSelection,destination:()=>travelDestination(row)});return row.source==='member'?openMember(row.id):openGoogle(row);}
  // Explicit search submits can immediately open a unique result. Genuine
  // ambiguity still needs the user to choose the correct branch.
  function directMatch(candidates,q){
    if(!Array.isArray(candidates)||!candidates.length)return null;
    const intent=cityView(q);if(intent&&!intent.tower)return null;
    if(candidates.length===1)return candidates[0];
    const keys=new Set([text(q),text(window.NameSearch?.googleQuery(q)||q)].map(v=>v.replace(/\s+(?:vietnam|viet nam)$/,'').trim()).filter(Boolean));
    const exact=candidates.filter(row=>keys.has(text(row.name))||keys.has(text(row.name+' '+(row.address||''))));
    return exact.length===1?exact[0]:null;
  }
  function openQuery(q){
    if(!input()||!String(q||'').trim())return;
    input().value=String(q).trim();changed();return submit();
  }
  async function submit(){
    if(composing)return;
    const q=input().value.trim();
    if(!q){window.MapSearchTrail?.forget?.();exitSelection();return;}
    if(!byId('placeSearchResults').hidden && active>=0&&rows[active])return select(rows[active]);
    const matches=localMatches(q),exact=matches.filter(p=>text(p.name)===text(q));
    if(exact.length===1)return select(exact[0]);
    if(q!==query || byId('placeSearchResults').hidden)changed();
    clearTimeout(timer);timer=null;
    const version=revision;const found=await suggestions(q,version);
    if(version!==revision)return;
    const direct=directMatch(found,q);if(direct)return select(direct);
    if(found.length){show('검색 결과가 여러 곳입니다. 원하는 지점을 선택하세요.');return;}
    // Explicit submit fallback only: no text-search/nearby calls on every keystroke.
    const svc=services();if(!svc)return;
    try{
      const result=await googlePhotoRequest(svc,'findPlaceFromQuery',{query:(window.NameSearch?.googleQuery(q)||q)+' Vietnam',fields:['place_id','name','formatted_address','geometry'],...(currentCity()?.center?{locationBias:{center:currentCity().center,radius:50000}}:{})});
      if(version!==revision)return;
      rows=mergeMatches(q,localMatches(q),(result||[]).map(p=>({placeId:p.place_id,name:p.name,address:p.formatted_address,position:p.geometry?.location,source:'google'})));
      const direct=directMatch(rows,q);if(direct)return select(direct);show();
    }catch{if(version===revision)show('검색 연결이 지연됩니다. 잠시 후 검색 버튼을 다시 눌러주세요.');}
  }
  function photos(entry){
    const slot=byId('externalPhotos');if(!slot)return;
    const curated=window.MichelinDirectory?.detailMedia(entry.michelin);if(curated){slot.replaceChildren(curated);return;}
    if(!entry.raw)return;
    if(entry.photos){slot.append(entry.photos);return;}
    const grid=document.createElement('div');grid.className='googlePhotoGrid';grid.setAttribute('data-no-sheet-drag','');grid.tabIndex=0;grid.setAttribute('aria-label','업소 사진 · 좌우로 이동');entry.photos=grid;slot.append(grid);
    for(const photo of (entry.raw.photos||[]).slice(0,3)){
      let url;try{url=googlePhotoSafeUrl(photo.getUrl({maxWidth:480,maxHeight:360}))}catch{continue;}
      if(!url)continue;
      const figure=document.createElement('figure'),link=document.createElement('a'),img=document.createElement('img'),caption=document.createElement('figcaption');
      link.href=googlePhotoMapsUrl(entry.place,entry.place.placeId);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',entry.place.name+' 사진 크게 보기');
      img.src=url;img.draggable=false;img.alt=entry.place.name+' · Google 지도 사진';img.loading='lazy';img.width=240;img.height=180;img.decoding='async';
      img.addEventListener('error',()=>figure.remove(),{once:true});link.append(img);
      caption.append('사진: ');const authors=photo.html_attributions||[];if(authors.length)for(const [i,html] of authors.entries()){if(i)caption.append(' · ');caption.append(googlePhotoAttribution(html));}else caption.append('Google 지도');
      figure.append(link,caption);grid.append(figure);
    }
  }
  function renderExternal(){
    const entry=external;if(!entry)return false;
    if(entry.michelin)return renderMichelin(entry);
    const panel=byId('detail');
    if(entry.rendered>=0&&window.MobileSheets?.deferUpdate?.(panel,renderDetail))return true;
    if(window.DetailSheetResize?.isInteracting()){window.DetailSheetResize.deferRefresh();return true;}
    if(entry.rendered===entry.version && panel.classList.contains('externalDetail')){syncDetailPanelLayout();return true;}
    const readingTop=entry.rendered>=0?panel.querySelector('.detailScroll')?.scrollTop||0:0;
    entry.rendered=entry.version;
    const p=entry.place,raw=entry.raw||{},maps=googlePhotoMapsUrl(p,p.placeId);
    const phone=raw.formatted_phone_number||raw.international_phone_number,dial=String(raw.international_phone_number||phone||'').replace(/[^+0-9]/g,''),website=googlePhotoSafeUrl(raw.website);
    let opened=null;try{opened=raw.opening_hours?.isOpen?.()}catch{}
    const hours=raw.business_status==='CLOSED_PERMANENTLY'?'폐업':raw.business_status==='CLOSED_TEMPORARILY'?'임시 휴업':opened===true?'영업 중':opened===false?'영업시간 외':'';
    const directions=position(p)?businessDirectionsLinkHtml(p,true):'';
    panel.classList.add('show','externalDetail');document.querySelector('.mapwrap').classList.add('detailOpen');
    panel.innerHTML=`<div class="detailHeader"><div class="detailTitleWrap"><h2>${esc(p.name)}</h2><p class="externalSource">Google 지도 장소</p></div><button id="detailCloseBtn" class="detailClose" type="button" aria-label="상세 닫기">×</button></div>
      <div class="externalMeta">${Number.isFinite(raw.rating)?`<span class="externalRating">★ ${raw.rating.toFixed(1)}</span><a href="${esc(maps)}" target="_blank" rel="noopener noreferrer">Google 후기 ${(raw.user_ratings_total||0).toLocaleString()}개 ↗</a>`:''}${hours?`<span>${hours}</span>`:''}</div>
      <div class="detailQuickActions externalActions"><button type="button" id="detailExpandBtn" aria-controls="detailBody">상세보기</button>${directions}<button type="button" class="grabButton" data-grab-address="${esc(p.address||p.name)}" data-grab-name="${esc(p.name)}" data-grab-lat="${esc(p.lat??'')}" data-grab-lng="${esc(p.lng??'')}">그랩</button>${window.BusinessShare?.html(p)||''}${phone?`<a class="externalCall" href="tel:${esc(dial)}">전화</a>`:website?`<a class="externalCall" href="${esc(website)}" target="_blank" rel="noopener noreferrer">웹사이트 ↗</a>`:''}</div>
      <div class="externalRegisterBar">${!entry.loading&&!entry.error&&position(p)?'<button type="button" id="registerSearchPlace" class="btn primary">이 업소 등록</button>':''}</div>
      <div id="detailBody" class="detailBody"><p class="externalLoad" role="status">${entry.loading?'장소 정보를 불러오는 중…':entry.error?'상세 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.':''}</p>
      ${entry.error?'<button type="button" id="retryPlaceDetails" class="btn">다시 불러오기</button>':''}${window.BusinessContacts?.html(p,raw,null,!entry.loading)||''}
      <section id="externalPhotos" class="googlePlacePhotos" aria-label="장소 사진"></section>
      <div class="externalInfo">${p.address?`<div><strong>주소</strong><p>${esc(p.address)}</p>${copyButtonHtml('주소 복사',p.address)}</div>`:''}
      ${raw.opening_hours?.weekday_text?.length?`<details><summary>영업시간</summary>${raw.opening_hours.weekday_text.map(day=>`<p>${esc(day)}</p>`).join('')}</details>`:''}</div>
      <div class="externalFooter">${entry.error?`<a href="${esc(maps)}" target="_blank" rel="noopener noreferrer">외부 지도에서 장소 확인 ↗</a>`:''}<div id="externalAttributions"></div></div></div>`;
    photos(entry);
    for(const html of raw.html_attributions||[])byId('externalAttributions').append(googlePhotoAttribution(html));
    byId('detailCloseBtn').onclick=()=>window.MapUX?window.MapUX.closeDetail():exitSelection();byId('detailExpandBtn').onclick=()=>setDetailExpanded(!detailExpanded);
    if(byId('registerSearchPlace'))byId('registerSearchPlace').onclick=openSearchResultRegistration;
    if(byId('retryPlaceDetails'))byId('retryPlaceDetails').onclick=()=>{const retry={...p};clearExternal();openGoogle(retry)};
    syncDetailPanelLayout();
    const reading=panel.querySelector('.detailScroll');
    if(reading&&readingTop)reading.scrollTop=readingTop;
    return true;
  }
  function init(){
    const field=input();if(!field || field.dataset.placeSearchBound)return;field.dataset.placeSearchBound='true';
    field.addEventListener('compositionstart',()=>{composing=true;revision++;clearTimeout(timer)});
    field.addEventListener('compositionend',()=>{composing=false;changed()});
    field.addEventListener('input',changed);
    byId('searchClear')?.addEventListener('click',()=>{window.MapSearchTrail?.exit();clearQuery();changed();field.focus();});
    syncClear();
    field.addEventListener('focus',()=>{window.MapUX?.beginSearch('place');if(field.value.trim())changed()});
    field.addEventListener('keydown',event=>{
      if(event.isComposing||composing||event.keyCode===229)return;
      if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();dismiss();return;}
      if(event.key==='Enter'){event.preventDefault();submit();return;}
      if(['ArrowDown','ArrowUp'].includes(event.key) && rows.length){event.preventDefault();active=(active+(event.key==='ArrowDown'?1:-1)+rows.length)%rows.length;show();byId('placeSuggestion'+active)?.scrollIntoView({block:'nearest'});}
    });
    byId('placeSearchList').addEventListener('mousedown',event=>event.preventDefault());
    byId('placeSearchList').addEventListener('click',event=>{const item=event.target.closest('[data-search-index]');if(item)select(rows[Number(item.dataset.searchIndex)])});
    document.addEventListener('pointerdown',event=>{if(!event.target.closest('.search'))dismiss()});
    document.addEventListener('focusin',event=>{if(!event.target.closest('.search'))dismiss()});
    // Shrinking mobile keyboards must not clip the suggestion list.
    const resize=()=>{const rect=field.closest('.search').getBoundingClientRect(),viewport=window.visualViewport;byId('placeSearchResults').style.maxHeight=Math.max(100,(viewport?.height||innerHeight)+(viewport?.offsetTop||0)-rect.bottom-12)+'px'};
    window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);field.addEventListener('focus',resize);resize();
  }
  window.PlaceSearch={init,submit,openQuery,directMatch,openGoogle,openMember,openMichelin,verifiedMichelinCandidate,currentPlace,shareablePlace,clearExternal,renderDetail:renderExternal,localMatches,dismiss,clearQuery,exitSelection,travelDestination};
})();
