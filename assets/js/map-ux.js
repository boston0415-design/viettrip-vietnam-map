/* Shared desktop/mobile browsing. No identity guessing or synthetic business data. */
(() => {
  'use strict';
  const el=id=>document.getElementById(id);
  let browse=null,opening=false,closing=false,nearbyKey='',nearbyHTML='';
  let nearbyMode='expanded',nearbyOrigin=null;
  let activeSearch=null;
  const scope=()=>JSON.stringify([state.city,state.cat,state.sub,state.golfRegion,state.sort,state.query,state.benefitFilter,state.ratingFilter,state.restaurantTag,state.nearby,window.PersonalPlaces?.getView()]);
  const mobile=()=>typeof isMobileMapLayout==='function'&&isMobileMapLayout();
  const collection=()=>typeof items==='function'?items({forList:true}):[];
  const safePhoto=value=>{if(!value)return '';try{const u=new URL(value,location.href);return /^(https?:|blob:)$/.test(u.protocol)?u.href:''}catch{return ''}};
  function info(p){
    // Nearby cards receive the stats already computed by items(). Search results do not.
    const st=Array.isArray(p.reviews)&&p.count!=null?p:typeof stats==='function'?stats(p.id):{rating:null,count:0,reviews:[]};
    const category=[catLabel(p.category),p.subcategory].filter((x,i,a)=>x&&a.indexOf(x)===i).join(' · ');
    const score=Number.isFinite(st.rating)?`★ ${st.rating.toFixed(1)} · 회원 평가 ${st.count}개`:'회원 평가 없음';
    return {category,score};
  }
  function benefit(p){return p.memberBenefit?`<span class="uxBenefit"><b>${esc(benefitInfoLabel(p))}</b> ${esc(p.benefitText||'혜택 조건은 업소에 확인해 주세요.')}</span>`:''}
  function searchMeta(id){
    const p=db().places.find(p=>p.id===id);if(!p)return '';
    const meta=info(p);return `<small class="searchMemberMeta">${esc(meta.category)} · ${esc(meta.score)}</small>${benefit(p)}`;
  }
  function validBrowse(){return browse&&browse.scope===scope()&&browse.ids.includes(state.selected)}
  function beginSearch(kind){
    if(activeSearch===kind)return;
    activeSearch=kind;
    document.querySelector('.content')?.classList.add('searchActive');
    if(kind==='ai')window.PlaceSearch?.dismiss();else{window.AIMapSearch?.close({cancelPending:true});window.ChatDock?.close();}
    const oldTrail=window.MapSearchTrail?.forget?.();if(oldTrail&&!oldTrail.detail)oldTrail.clear?.();
    // Close the old view without resetting its filters, places or reviews.
    window.BodySheetDrag?.cancel(el('businessSide'));
    closeMobileBusinessList();window.ListLayout?.setCollapsed(true);
    if(el('detail')?.classList.contains('show')||state.selected||window.PlaceSearch?.currentPlace())closeDetailPanel();
    closeAreaPanel();closeSystemInfo();setMobileLegendExpanded(false);
    syncNearby();
  }
  function endSearch(kind){
    if(activeSearch!==kind)return;
    activeSearch=null;document.querySelector('.content')?.classList.remove('searchActive');syncNearby();
  }
  function dismissSearch(){window.AIMapSearch?.close({cancelPending:true});window.PlaceSearch?.dismiss();}
  function onSelection(){dismissSearch();if(!opening)browse=null;}
  function onDetailClosed(){if(!closing)browse=null;}
  function openBusiness(id,source='list'){
    const open=()=>openFromList(id,source);
    return typeof withMapReadSnapshot==='function'?withMapReadSnapshot(open):open();
  }
  function openFromList(id,source){
    const available=collection();if(!available.some(p=>p.id===id))return;
    browse={source,ids:available.map(p=>p.id),scope:scope(),scroll:el('list')?.scrollTop||0,
      sideScroll:el('businessSide')?.scrollTop||0,railScroll:el('nearbyResultCards')?.scrollLeft||0};
    return choose(id);
  }
  function choose(id){
    if(!browse||!db().places.some(p=>p.id===id))return;
    opening=true;
    let result;
    try{result=selectPlace(id,true,false)}finally{opening=false}
    syncNearby();
    Promise.resolve(result).catch(()=>{ /* Selection already renders before map animation. */ });
    return result;
  }
  function closeDetail({restore=true}={}){
    const previous=validBrowse()?browse:null;
    closing=true;try{if(!window.MapSearchTrail?.exit())closeDetailPanel();window.PlaceSearch?.clearQuery?.();if(typeof clearFocusedMapPlace==='function')clearFocusedMapPlace();if(typeof clearSearchMarker==='function')clearSearchMarker();}finally{closing=false;browse=null}
    if(restore&&previous?.source==='list'&&mobile())openMobileBusinessList();
    if(restore&&previous){
      if(el('list'))el('list').scrollTop=previous.scroll;
      if(el('businessSide'))el('businessSide').scrollTop=previous.sideScroll;
      if(el('nearbyResultCards'))el('nearbyResultCards').scrollLeft=previous.railScroll;
    }
    syncNearby();
    return true;
  }
  function decorateDetail(){
    if(!validBrowse())return;
    const panel=el('detail'),header=panel?.querySelector('.detailHeader');if(!header)return;
    panel.querySelector('.browseNavigation')?.remove();
    const available=new Set(db().places.map(p=>p.id));
    const ids=browse.ids.filter(id=>available.has(id)),index=ids.indexOf(state.selected);
    if(index<0||ids.length<2)return;
    const nav=document.createElement('nav');nav.className='browseNavigation';nav.setAttribute('aria-label','업소 이어보기');
    nav.innerHTML=`<button type="button" data-browse-back>← ${browse.source==='nearby'?'주변목록':'업체목록'}</button><span>${index+1} / ${ids.length}</span><button type="button" data-browse-prev ${index===0?'disabled':''} aria-label="이전 업소">이전</button><button type="button" data-browse-next ${index===ids.length-1?'disabled':''} aria-label="다음 업소">다음</button>`;
    const content=panel.querySelector('.detailScroll');if(content)content.prepend(nav);else header.after(nav);
    nav.querySelector('[data-browse-back]').onclick=()=>closeDetail();
    nav.querySelector('[data-browse-prev]').onclick=()=>{if(index>0)choose(ids[index-1]);};
    nav.querySelector('[data-browse-next]').onclick=()=>{if(index+1<ids.length)choose(ids[index+1]);};
  }
  function syncNearby(){
    const tray=el('nearbyResults');if(!tray)return;
    const origin=state.nearby;
    const key=JSON.stringify(origin);
    if(!origin||origin!==nearbyOrigin||key!==nearbyKey){nearbyMode='expanded';nearbyOrigin=origin;}
    const listOpen=mobile()?el('businessSide')?.classList.contains('mobileOpen'):!document.querySelector('.content')?.classList.contains('desktopListCollapsed');
    const blocked=Boolean(activeSearch)||!origin||Boolean(state.selected)||Boolean(state.registerMode)||Boolean(window.PlaceSearch?.currentPlace())||Boolean(origin&&listOpen);
    tray.hidden=blocked||nearbyMode==='closed';
    const reopen=el('nearbyReopen');if(reopen)reopen.hidden=blocked||nearbyMode!=='closed';
    tray.classList.toggle('isCollapsed',nearbyMode==='collapsed');
    window.MobileSheets?.syncNearby(nearbyMode);
    if(el('nearbyResultsBody'))el('nearbyResultsBody').hidden=nearbyMode==='collapsed';
    el('nearbyResizeGrip')?.setAttribute('aria-valuenow',nearbyMode==='collapsed'?'0':'1');
    const toggle=el('nearbyCollapse');if(toggle){toggle.textContent=nearbyMode==='collapsed'?'펼치기':'접기';toggle.setAttribute('aria-expanded',String(nearbyMode!=='collapsed'));}
    if(!origin){nearbyKey='';return;}
    // Opening details hides both the tray and its reopen button. Refresh on return.
    if(state.selected)return;
    const all=collection(),shown=all.slice(0,30);
    if(reopen)reopen.textContent=`주변 결과 ${all.length}곳 ▴`;
    el('nearbyResultsRadius').value=String(origin.radius);
    const title=el('nearbyResultsTitle');title.textContent=`${origin.name} 주변 · ${all.length}곳`;
    const note=el('nearbyResultsNote');note.textContent=`직선거리순${all.length>30?' · 30곳 표시':''}`;
    // A user may choose another sort in the full list. Describe the actual order.
    if(state.sort!=='distance')note.textContent=`등록업소${all.length>30?' · 30곳 표시':''}`;
    if(origin.kind==='current'&&Number.isFinite(origin.accuracy))note.textContent+=' · 위치 오차 ±'+window.NearbyBusinesses.distanceLabel(origin.accuracy);
    const html=shown.length?shown.map(p=>{
      const meta=info(p),distance=Number.isFinite(p.distanceMeters)?window.NearbyBusinesses.distanceLabel(p.distanceMeters):'';
      return `<button type="button" class="nearbyResultCard${p.memberBenefit?' hasBenefit':''}" data-nearby-business="${esc(p.id)}"><strong>${esc(p.name)}</strong><span>${esc(meta.category)}${distance?' · 직선 '+esc(distance):''}</span><span>${esc(meta.score)}</span>${benefit(p)}</button>`;
    }).join(''):'<p class="nearbyEmpty">이 조건의 등록업소가 없습니다. 반경을 넓히거나 필터를 바꿔주세요.</p>';
    const cards=el('nearbyResultCards');
    if(html!==nearbyHTML){const left=key===nearbyKey?cards.scrollLeft:0;cards.innerHTML=html;cards.scrollLeft=left;nearbyHTML=html;}
    nearbyKey=key;
    positionNearby();
  }
  function setNearbyMode(mode){
    if(!['expanded','collapsed','closed'].includes(mode))return;
    nearbyMode=mode;
    const tray=el('nearbyResults');tray?.style.removeProperty('height');tray?.classList.remove('nearbyDragging','nearbyTall');
    syncNearby();
    // Do not leave keyboard focus in newly hidden cards or controls.
    const focus=mode==='closed'?el('nearbyReopen'):el('nearbyCollapse');
    focus?.focus({preventScroll:true});
  }
  function toggleNearbySize(){
    const tray=el('nearbyResults');if(!tray||tray.hidden)return;
    window.BodySheetDrag?.cancel(tray);
    const max=parseFloat(tray.style.getPropertyValue('--nearby-max-height'))||196;
    if(tray.getBoundingClientRect().height>=max-3&&!tray.classList.contains('isCollapsed'))setNearbyMode('collapsed');
    else{nearbyMode='expanded';syncNearby();tray.classList.add('nearbyTall');tray.style.height=max+'px';}
  }
  function positionNearby(){
    const tray=el('nearbyResults'),legend=el('areaLegend'),wrap=document.querySelector('.mapwrap');if(!tray||!legend||!wrap)return;
    const mapRect=wrap.getBoundingClientRect(),menuRect=legend.getBoundingClientRect();
    const nested=Boolean(legend.closest('#businessSide'));
    const bottom=nested?74:Math.max(8,mapRect.bottom-menuRect.top+8);
    const max=Math.max(52,mapRect.height-bottom-8);
    const filtersOpen=el('areaLegendTitle')?.getAttribute('aria-expanded')==='true';
    for(const node of [tray,el('nearbyReopen')])if(node){
      if(node.style.bottom!==bottom+'px')node.style.bottom=bottom+'px';
      node.classList.toggle('nearbyFiltersOpen',filtersOpen);
    }
    tray.style.setProperty('--nearby-max-height',Math.floor(max)+'px');
  }
  function bindNearbyGrip(tray){
    const grip=el('nearbyResizeGrip');
    window.BodySheetDrag?.bind(tray,{
      enabled:()=>!window.MobileSheets?.enabled(),anywhere:true,includeHeaders:true,headerSelector:'.nearbyResizeGrip,.nearbyResultsHead',
      scrollElement:()=>el('nearbyResultsBody'),
      bounds:()=>({min:52,max:parseFloat(tray.style.getPropertyValue('--nearby-max-height'))||196}),
      start(){tray.classList.add('nearbyDragging');},
      size(h){
        nearbyMode=h<=56?'collapsed':'expanded';
        tray.classList.toggle('isCollapsed',nearbyMode==='collapsed');
        tray.classList.toggle('nearbyTall',h>195);
        el('nearbyResultsBody').hidden=nearbyMode==='collapsed';
        tray.style.height=h+'px';
      },
      end({canceled}){
        tray.classList.remove('nearbyDragging');
        if(canceled){syncNearby();return;}
        const h=tray.getBoundingClientRect().height;
        if(h<72)setNearbyMode('collapsed');else syncNearby();
      }
    });
    grip.addEventListener('keydown',event=>{
      const mode={ArrowDown:'collapsed',ArrowUp:'expanded',Home:'collapsed',End:'expanded',Escape:'closed'}[event.key];
      if(mode){event.preventDefault();setNearbyMode(mode);}
    });
  }
  function syncSearchAction(){
    const box=el('placeSearchResults');if(!box)return;
    let button=el('searchRegisterManually');
    if(!button){button=document.createElement('button');button.type='button';button.id='searchRegisterManually';button.className='searchRegisterManually';box.append(button);button.onclick=registerFromSearch;}
    button.hidden=!el('searchInput')?.value.trim();
    button.textContent='찾는 업소가 없나요? 직접 등록하기 +';
  }
  function registerFromSearch(){
    const name=el('searchInput').value.trim();if(!name)return;
    window.PlaceSearch?.dismiss();el('searchInput').blur();
    closeDetailPanel();closeSystemInfo();closeEditMode();
    // addressMode forbids using the current map center as an invented location.
    openPlace({name,addressMode:true});
  }
  function init(){
    const wrap=document.querySelector('.mapwrap');
    if(wrap&&!el('nearbyResults')){
      const tray=document.createElement('section');tray.id='nearbyResults';tray.className='nearbyResults';tray.hidden=true;
      tray.setAttribute('aria-label','주변 등록업소 미리보기');
      tray.innerHTML='<div id="nearbyResizeGrip" class="nearbyResizeGrip" tabindex="0" role="separator" aria-label="주변 결과 접기·펼치기" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="1" aria-valuenow="1" aria-controls="nearbyResultsBody" title="아래로 끌어 접기 · 위로 끌어 펼치기"><span aria-hidden="true"></span></div><div class="nearbyResultsHead"><strong id="nearbyResultsTitle"></strong><button id="nearbyCollapse" type="button" aria-controls="nearbyResultsBody" aria-expanded="true">접기</button><button id="nearbyClose" type="button" aria-label="주변 결과 닫기">×</button></div><div id="nearbyResultsBody"><div class="nearbyResultsMeta"><select id="nearbyResultsRadius" aria-label="지도 주변 검색 반경"><option value="500">반경 500m</option><option value="1000">반경 1km</option><option value="3000">반경 3km</option><option value="5000">반경 5km</option></select><small id="nearbyResultsNote"></small><button id="nearbyAllResults" type="button">전체 목록 ›</button><button id="nearbyResultsClear" type="button">해제</button></div><div id="nearbyResultCards" class="nearbyResultCards"></div></div>';
      wrap.append(tray);
      const reopen=document.createElement('button');reopen.id='nearbyReopen';reopen.className='nearbyReopen';reopen.type='button';reopen.hidden=true;reopen.setAttribute('aria-controls','nearbyResults');wrap.append(reopen);
      reopen.onclick=()=>setNearbyMode('expanded');
      el('nearbyCollapse').onclick=()=>setNearbyMode(nearbyMode==='collapsed'?'expanded':'collapsed');
      el('nearbyClose').onclick=()=>setNearbyMode('closed');
      el('nearbyResultsRadius').onchange=event=>window.NearbyBusinesses?.setRadius(event.target.value);
      el('nearbyResultsClear').onclick=()=>window.NearbyBusinesses?.clear();
      bindNearbyGrip(tray);
      el('nearbyAllResults').onclick=()=>{if(mobile())openMobileBusinessList();else{if(document.querySelector('.content')?.classList.contains('desktopListCollapsed'))el('desktopListToggle')?.click();el('list')?.scrollIntoView({block:'nearest'});}};
      tray.addEventListener('click',event=>{const b=event.target.closest('[data-nearby-business]');if(b)openBusiness(b.dataset.nearbyBusiness,'nearby');});
    }
    initPhotos();syncNearby();
    if(window.ResizeObserver){const observer=new ResizeObserver(positionNearby);if(el('areaLegend'))observer.observe(el('areaLegend'));if(wrap)observer.observe(wrap);}
    window.addEventListener('resize',positionNearby);
  }
  function initPhotos(){
    if(el('memberPhotoViewer'))return;
    const dialog=document.createElement('dialog');dialog.id='memberPhotoViewer';dialog.className='travellerDialog memberPhotoViewer';
    dialog.setAttribute('data-no-sheet-resize','');dialog.setAttribute('aria-label','업소 사진 크게 보기');
    dialog.innerHTML='<div class="photoViewerHead"><span id="memberPhotoCount" role="status" aria-live="polite"></span><button id="memberPhotoClose" type="button" aria-label="사진 닫기">×</button></div><div class="photoViewerCanvas"><img id="memberPhotoImage" alt="업소 사진"><p id="memberPhotoError" role="status" hidden>사진을 불러오지 못했습니다.</p></div><div id="memberPhotoCredit" class="photoViewerCredit" hidden></div><div class="photoViewerFoot"><button id="memberPhotoPrev" type="button">← 이전 사진</button><span>좌우로 넘기기</span><button id="memberPhotoNext" type="button">다음 사진 →</button></div>';
    document.body.append(dialog);
    let gallery=[],index=0,opener=null,saved=null,swipe=null;
    const paint=()=>{
      const photo=gallery[index];if(!photo)return;
      el('memberPhotoError').hidden=true;
      el('memberPhotoImage').src=photo.url;el('memberPhotoImage').alt=photo.alt||'업소 사진';
      el('memberPhotoCount').textContent=`사진 ${index+1} / ${gallery.length}`;
      const credit=el('memberPhotoCredit');credit.replaceChildren();credit.hidden=!photo.maps;
      if(photo.maps){
        if(photo.credit)credit.append(photo.credit.cloneNode(true));else credit.append('사진: Google 지도');
        if(photo.provider){const provider=photo.provider.cloneNode(true);provider.removeAttribute('id');credit.append(provider);}
        const maps=document.createElement('a');maps.href=photo.maps;maps.target='_blank';maps.rel='noopener noreferrer';maps.textContent='사진 원본 출처 ↗';credit.append(maps);
      }
      el('memberPhotoPrev').disabled=index===0;el('memberPhotoNext').disabled=index===gallery.length-1;
    };
    el('memberPhotoImage').onerror=()=>{el('memberPhotoError').hidden=false;};
    el('memberPhotoClose').onclick=()=>dialog.close();
    el('memberPhotoPrev').onclick=()=>{if(index>0){index--;paint();}};
    el('memberPhotoNext').onclick=()=>{if(index+1<gallery.length){index++;paint();}};
    const canvas=dialog.querySelector('.photoViewerCanvas');
    canvas.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='touch'||event.isPrimary===false){swipe=null;return;}
      if(window.visualViewport?.scale>1.05){swipe=null;return;}
      swipe={id:event.pointerId,x:event.clientX,y:event.clientY};
    });
    canvas.addEventListener('pointercancel',()=>{swipe=null;});
    canvas.addEventListener('pointerup',event=>{
      const start=swipe;swipe=null;if(!start||start.id!==event.pointerId)return;
      const dx=event.clientX-start.x,dy=event.clientY-start.y;
      if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.5)(dx<0?el('memberPhotoNext'):el('memberPhotoPrev')).click();
    });
    dialog.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'){event.preventDefault();el('memberPhotoPrev').click();}
      if(event.key==='ArrowRight'){event.preventDefault();el('memberPhotoNext').click();}
    });
    dialog.addEventListener('close',()=>{
      if(saved){for(const [node,top,left] of saved){if(node.isConnected){node.scrollTop=top;node.scrollLeft=left;}}}
      if(opener?.isConnected)opener.focus({preventScroll:true});
      gallery=[];swipe=null;el('memberPhotoImage').removeAttribute('src');el('memberPhotoCredit').replaceChildren();saved=null;
    });
    document.addEventListener('click',event=>{
      const link=event.target.closest('.googlePhotoGrid figure>a,.placePhotos a,.reviewPhotos a,.communityReviewPhotos a');
      if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||dialog.open)return;
      const rail=link.closest('.googlePhotoGrid');
      const links=rail?[...rail.querySelectorAll('figure>a:has(img)')]:[...link.parentElement.querySelectorAll('a')];
      const provider=rail?.parentElement.querySelector('.googlePhotoProvider')||(rail?.closest('#externalPhotos')?el('externalAttributions'):null);
      gallery=links.map(a=>{
        const img=a.querySelector('img');
        return {link:a,url:safePhoto(rail?(img?.currentSrc||img?.getAttribute('src')):a.getAttribute('href')),alt:img?.alt,maps:rail?safePhoto(a.getAttribute('href')):'',credit:rail?a.closest('figure')?.querySelector('figcaption'):null,provider:provider?.childNodes.length?provider:null};
      }).filter(p=>p.url);
      index=gallery.findIndex(p=>p.link===link);if(index<0)return;
      event.preventDefault();event.stopPropagation();opener=link;
      saved=[];for(let node=link;node;node=node.parentElement)saved.push([node,node.scrollTop,node.scrollLeft]);
      paint();if(!dialog.open)dialog.showModal();el('memberPhotoClose').focus({preventScroll:true});
    },true);
  }
  window.MapUX={setMobileNearbyStage(stage){nearbyMode=stage==='compact'?'collapsed':'expanded';syncNearby();},openBusiness,closeDetail,decorateDetail,onSelection,onDetailClosed,syncNearby,searchMeta,syncSearchAction,registerFromSearch,toggleNearbySize,beginSearch,endSearch,dismissSearch};
  // Register the photo dialog before panel-history collects dialog layers.
  init();
})();
