// Personal choices stay in this browser and never change the shared business database.
(()=>{
  const key='viettrip_personal_places_v1';
  let storageFailed=false,view='all';
  const clean=values=>new Set(Array.isArray(values)?values.filter(v=>typeof v==='string'&&v.length>0&&v.length<=160).slice(0,5000):[]);
  function read(){
    try{const data=JSON.parse(window.localStorage.getItem(key)||'{}');return {favorites:clean(data?.favorites),hidden:clean(data?.hidden)}}
    catch{storageFailed=true;return null}
  }
  const empty=()=>({favorites:new Set(),hidden:new Set()});
  let data=window.MapAccount?.hasSession()?empty():(read()||empty());
  function toggle(field,id){
    if(typeof id!=='string'||!id||id.length>160)return {changed:false,saved:false};
    if(!storageFailed)data=read()||data;
    const selected=data[field];selected.has(id)?selected.delete(id):selected.add(id);
    let saved=true;
    try{window.localStorage.setItem(key,JSON.stringify({favorites:[...data.favorites],hidden:[...data.hidden]}));storageFailed=false}
    catch{storageFailed=true;saved=false}
    return {changed:true,saved,active:selected.has(id)};
  }
  window.PersonalPlaces={
    snapshot:()=>({favorites:[...data.favorites],hidden:[...data.hidden]}),
    clearGuest:()=>{try{window.localStorage.removeItem(key)}catch{}},
    replaceAccount:values=>{if(!window.MapAccount?.hasSession())return;data={favorites:clean(values?.favorites),hidden:clean(values?.hidden)};if(document.readyState!=='loading'&&typeof renderList==='function')refresh();},
    isFavorite:id=>data.favorites.has(id),isHidden:id=>data.hidden.has(id),
    toggleFavorite:id=>toggle('favorites',id),toggleHidden:id=>toggle('hidden',id),
    getView:()=>view,
    setView:value=>{if(['all','favorites','hidden'].includes(value))view=value},
    filter:(places,forList=false)=>places.filter(p=>view==='hidden'
      ? forList&&data.hidden.has(p.id)
      : !data.hidden.has(p.id)&&(view!=='favorites'||data.favorites.has(p.id)))
  };
  function announce(message){
    const status=document.getElementById('personalPlaceStatus');
    if(status){status.textContent=message;status.hidden=false;clearTimeout(announce.timer);announce.timer=setTimeout(()=>{status.hidden=true},4500)}
  }
  function refresh(focusId,action){
    const list=document.getElementById('list'),scrollTop=list?.scrollTop||0;
    const side=document.getElementById('businessSide'),sideScroll=side?.scrollTop||0;
    closeSystemInfo();
    if(data.hidden.has(state.selected))state.selected=null;
    renderList();renderMarkers();refreshRegisteredCoverage();renderDetail();
    if(list){
      list.scrollTop=scrollTop;if(side)side.scrollTop=sideScroll;
      if(focusId){
        const button=[...list.querySelectorAll('[data-personal-action]')].find(b=>b.dataset.placeId===focusId&&b.dataset.personalAction===action);
        const fallback=document.querySelector('[data-personal-view][aria-pressed="true"]');
        (button||fallback)?.focus({preventScroll:true});
      }
    }
  }
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('[data-personal-view]').forEach(button=>button.addEventListener('click',()=>{
      window.PersonalPlaces.setView(button.dataset.personalView);refresh();
    }));
    document.getElementById('list')?.addEventListener('click',async event=>{
      const button=event.target.closest('[data-personal-action]');if(!button)return;
      event.stopPropagation();
      const id=button.dataset.placeId,action=button.dataset.personalAction;
      if(action==='recommend'){
        if(!db().places.some(p=>p.id===id))return;
        state.selected=id;
        openReview();
        document.getElementById('rRecommended').checked=true;
        document.getElementById('rRecommended').focus({preventScroll:true});
        return;
      }
      if(!['favorite','hide'].includes(action))return;
      let result;
      if(window.MapAccount?.hasSession()){
        if(button.disabled)return;button.disabled=true;
        try{result=await window.MapAccount.setChoice(id,action==='favorite'?'favorite':'hidden',action==='favorite'?!data.favorites.has(id):!data.hidden.has(id));}
        catch(error){announce(error.message||'저장하지 못했습니다. 다시 시도해 주세요.');return;}
        finally{button.disabled=false;}
      }else result=action==='favorite'?window.PersonalPlaces.toggleFavorite(id):window.PersonalPlaces.toggleHidden(id);
      if(!result.changed)return;
      refresh(id,action);
      announce(!result.saved?'이 브라우저에서 저장할 수 없어 이번 화면에서만 적용됩니다.':action==='favorite'
        ?(result.active?(window.MapAccount?.hasSession()?'내 계정의 즐겨찾기에 저장했습니다.':'이 브라우저의 즐겨찾기에 저장했습니다.'):'즐겨찾기에서 해제했습니다.')
        :(result.active?'업체를 숨겼습니다. 업체 목록 → ‘숨긴 업체’에서 눈 모양을 눌러 복구할 수 있습니다.':'숨기기를 해제했습니다. 전체 목록에서 다시 볼 수 있습니다.'));
    });
  });
  window.addEventListener?.('storage',event=>{
    if(window.MapAccount?.hasSession()||(event.key!==key&&event.key!==null))return;
    data=read()||data;
    if(document.getElementById('list'))refresh();
  });
})();
