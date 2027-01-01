// Cafe posts share a registered business ID, never the sender's filters or location.
(() => {
  'use strict';
  const publicOrigin='https://viettrip-vietnam-map.pages.dev';
  const validId=id=>typeof id==='string' && /^[a-zA-Z0-9_-]{1,160}$/.test(id);
  let openedId=null;

  // Only the ESCAPE ON composer may request the selected public map card.
  const cafeOrigin='https://escapeonvn-community.yujin75.chatgpt.site';
  function cafeCard(place){
    if(!place||['karaoke','bar'].includes(place.category))return null;
    const map=url(place);
    if(!map||!place.name)return null;
    return {map,name:String(place.name).slice(0,120),address:String(place.address||'').slice(0,300),
      area:String(place.area||'').slice(0,48),category:String(place.category||'').slice(0,32)};
  }
  function cafeChoice(){
    if(!document.getElementById('detail')?.classList.contains('show'))return null;
    const p=typeof state!=='undefined'&&state.selected&&typeof db==='function'
      ?db().places.find(row=>row.id===state.selected):window.PlaceSearch?.shareablePlace?.();
    return cafeCard(p);
  }
  function setupCafePicker(){
    const token=new URLSearchParams(location.search).get('escape_pick');
    if(window.parent===window||!/^[a-f0-9]{32}$/.test(token||''))return;
    let observer,previous;
    function report(force){
      let place=null;
      try{place=cafeChoice();}catch{}
      const next=JSON.stringify(place);
      if(force||previous!==next){
        previous=next;
        window.parent.postMessage({type:'escape-map-selection',token,place},cafeOrigin);
      }
    }
    window.addEventListener('message',event=>{
      if(event.origin!==cafeOrigin||event.source!==window.parent||event.data?.type!=='escape-map-connect'||event.data.token!==token)return;
      const detail=document.getElementById('detail');
      if(!observer&&detail){
        observer=new MutationObserver(()=>report(false));
        observer.observe(detail,{childList:true,attributes:true,attributeFilter:['class']});
      }
      report(true);
    });
  }
  setupCafePicker();


  function url(place){
    if(place?.michelinId)return window.MapSharing?.michelinUrl(place.michelinId)||'';
    if(!validId(place?.id))return window.MapSharing?.googleUrl(place)||'';
    return window.MapSharing?.businessUrl(place)||new URL('/share/business/'+encodeURIComponent(place.id),publicOrigin).href;
  }
  function text(place){
    const link=url(place);
    return link?(window.MapSharing?.clipboardCard(place).plain||link):'';
  }
  function html(place){
    if(!url(place))return '';
    return `<button type="button" class="businessShareButton" ${place.michelinId?`data-michelin-share="${esc(place.michelinId)}"`:place.id?`data-business-share="${esc(place.id)}"`:`data-google-share="${esc(place.placeId)}"`} aria-haspopup="dialog" aria-controls="businessShareDialog"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3m-6 7 6 3"/></svg><span>공유</span></button>`;
  }
  let shareTrigger=null;
  function open(id,trigger){return openPlace(db().places.find(p=>p.id===id),trigger);}
  function openPlace(place,trigger){
    const dialog=document.getElementById('businessShareDialog');
    if(!place || !url(place) || !dialog)return false;
    shareTrigger=trigger;
    const card=window.MapSharing?.preview(place);
    dialog.querySelector('#businessSharePlace').textContent=place.name;
    const previewImage=dialog.querySelector('#businessShareImage');
    if(card&&previewImage){
      previewImage.classList.toggle('shareLogo',!card.hasPhoto);
      previewImage.alt=card.hasPhoto?card.name+' 사진':'베트남맵';
      previewImage.onerror=()=>{previewImage.onerror=null;previewImage.classList.add('shareLogo');previewImage.src=publicOrigin+'/assets/icons/vietmap-512.png?v=20261216-v2';};
      previewImage.src=card.image;
      dialog.querySelector('#businessShareRating').textContent=!place.id&&place.placeId?card.ratingText:card.rating!==null?'★ '+card.rating+' · 회원 평가 '+card.count+'개':card.ratingText;
      dialog.querySelector('#businessShareSummary').textContent=[card.labels,card.detail].filter(Boolean).join(' · ');
    }
    dialog.querySelector('#businessShareOptions').innerHTML=[
      copyButtonHtml('공유 링크 복사',url(place)).replace('class="copyBtn"','class="copyBtn shareInfoCopy"'),
      '<button type="button" class="copyBtn" data-native-share hidden>앱으로 공유</button>',
      '<button type="button" class="copyBtn kakaoShareButton" data-kakao-share hidden>카카오톡 공유</button>',
      '<details class="shareFallback"><summary>미리보기가 안 보일 때</summary><div class="shareFallbackBody"><p>카드 내용을 글쓰기 창에 붙여넣거나, 이미지를 첨부하세요.</p><button type="button" class="copyBtn shareCardCopy" data-card-copy>사진·별점·설명 복사</button><button type="button" class="copyBtn shareImageSave" data-card-save>이미지 파일 저장</button></div></details>'
    ].join('');
    const cafeData=window.parent===window?cafeCard(place):null;
    if(cafeData){
      const link=document.createElement('a');
      link.href=cafeOrigin+'/#write?'+new URLSearchParams(cafeData);
      link.target='_blank';link.rel='noopener noreferrer';link.className='copyBtn';
      link.textContent='ESCAPE ON에 이 장소로 글쓰기';
      link.style.cssText='display:flex;justify-content:center;align-items:center;grid-column:1/-1;line-height:1.45;min-height:44px;text-decoration:none;background:#145947;color:white;border-radius:10px;padding:9px 12px';
      dialog.querySelector('#businessShareOptions').prepend(link);
    }
    const hint=dialog.querySelector('#businessShareHint');
    const kakaoButton=dialog.querySelector('[data-kakao-share]');
    const nativeButton=dialog.querySelector('[data-native-share]');
    hint.textContent='복사한 링크를 카페·블로그·메신저에 붙여넣으세요. 미리보기는 앱에 따라 다릅니다.'+(card&&!card.hasPhoto?' 등록 사진이 없어 지도 로고를 표시합니다.':'');
    hint.hidden=false;
    const cardButton=dialog.querySelector('[data-card-copy]'),saveButton=dialog.querySelector('[data-card-save]');
    const stillCurrent=()=>dialog.open&&dialog.querySelector('[data-card-copy]')===cardButton;
    const notify=message=>{if(stillCurrent()){hint.textContent=message;hint.hidden=false;}};
    cardButton.onclick=async()=>{
      cardButton.disabled=true;
      let mode='failed';
      try{mode=await window.MapSharing?.copyCard(place,dialog);}catch{}
      if(!stillCurrent())return;
      cardButton.disabled=false;
      if(mode==='rich'){cardButton.textContent='카드 복사됨 ✓';notify('글쓰기 창에 붙여넣으세요. 사진이 빠지면 이미지 파일 저장을 이용하세요.');}
      else if(mode==='text')notify('글자와 링크만 복사되었습니다. 사진은 이미지 파일로 저장해 첨부하세요.');
      else notify('카드를 복사하지 못했습니다. 이미지 파일 저장 또는 공유 링크 복사를 이용하세요.');
    };
    saveButton.onclick=async()=>{
      saveButton.disabled=true;
      try{await window.MapSharing.saveCardImage(place);notify('이미지 파일을 저장했습니다. 글에 첨부하고 공유 링크도 함께 붙여넣으세요.');}
      catch{notify('이미지를 저장하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요.');}
      finally{if(stillCurrent())saveButton.disabled=false;}
    };
    const update=()=>{
      const native=Boolean(window.MapSharing?.nativeAvailable(place));
      nativeButton.hidden=!native;
      // Keep one sharing choice only; direct Kakao is a fallback when no app chooser exists.
      kakaoButton.hidden=native||!window.MapSharing?.kakaoReady;
    };
    update();
    // One listener per opening; never retain callbacks for previous businesses.
    dialog._sharingUpdate&&document.removeEventListener('map-sharing-change',dialog._sharingUpdate);
    dialog._sharingUpdate=update;
    document.addEventListener('map-sharing-change',update);
    const share=async kakao=>{
      const ok=await window.MapSharing?.share(place,{kakao});
      if(!ok && dialog.open && dialog.querySelector('#businessShareOptions [data-native-share]')===nativeButton){
        hint.textContent='공유창을 열지 못했습니다. 링크 복사를 이용하세요.';
        hint.hidden=false;
      }
    };
    dialog.querySelector('[data-native-share]')?.addEventListener('click',()=>share(false));
    kakaoButton.onclick=()=>share(true);
    if(!dialog.open)dialog.showModal();
    return true;
  }
  function initControls(){
    const dialog=document.getElementById('businessShareDialog');
    if(!dialog || dialog.dataset.bound)return;
    dialog.dataset.bound='true';
    document.addEventListener('click',event=>{
      const trigger=event.target.closest?.('[data-business-share]');
      if(trigger){event.preventDefault();open(trigger.dataset.businessShare,trigger);return;}
      const mic=event.target.closest?.('[data-michelin-share]');
      if(mic){event.preventDefault();const place=window.PlaceSearch?.currentPlace();if(place?.michelinId===mic.dataset.michelinShare)openPlace(place,mic);return;}
      const google=event.target.closest?.('[data-google-share]');
      if(google){event.preventDefault();const place=window.PlaceSearch?.shareablePlace?.();if(place?.placeId===google.dataset.googleShare)openPlace(place,google);}
    });
    dialog.querySelector('#businessShareClose').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{
      document.removeEventListener('map-sharing-change',dialog._sharingUpdate);
      dialog._sharingUpdate=null;
      const target=shareTrigger?.isConnected?shareTrigger:document.querySelector('#detail [data-business-share],#detail [data-michelin-share],#detail [data-google-share]');
      target?.focus({preventScroll:true});shareTrigger=null;
    });
  }
  const isSharedSelection=place=>Boolean(openedId && place?.id===openedId && state.selected===openedId);
  function includeSelectedPlace(visible){
    // Explicitly opened links show their pin without changing a saved hidden preference.
    const place=db().places.find(isSharedSelection);
    return place && !visible.some(p=>p.id===place.id)?[...visible,place]:visible;
  }

  function init(){
    initControls();
    const params=new URL(location.href).searchParams;
    if(params.has('google_place')){
      const placeId=params.get('google_place');
      if(!/^[a-zA-Z0-9_-]{1,250}$/.test(placeId||''))return;
      const row={placeId,name:'공유된 장소',source:'google'};
      const box=document.createElement('div');box.className='businessShareNotice';box.setAttribute('role','status');box.textContent='공유된 장소를 불러오는 중…';document.querySelector('.mapwrap')?.append(box);
      async function openShared(){
        box.textContent='공유된 장소를 불러오는 중…';
        try{
          await Promise.allSettled([loadGoogle(),sharedBootstrapPromise||Promise.resolve()]);
          if(!state.map||!window.PlaceSearch?.openGoogle)throw Error('map not ready');
          await window.PlaceSearch.openGoogle(row);box.remove();
        }catch{
          box.textContent='지도를 연결하지 못했습니다. ';
          const retry=document.createElement('button');retry.type='button';retry.textContent='다시 열기';retry.onclick=openShared;box.append(retry);
        }
      }
      openShared();return;
    }
    if(!params.has('place'))return;
    const id=params.get('place');
    const box=document.createElement('div');
    box.id='businessShareNotice';box.className='businessShareNotice';
    const message=document.createElement('span'),retry=document.createElement('button'),close=document.createElement('button');
    message.setAttribute('role','status');
    retry.type='button';retry.textContent='다시 열기';retry.hidden=true;
    close.type='button';close.textContent='×';close.setAttribute('aria-label','공유 위치 안내 닫기');
    box.append(message,retry,close);document.querySelector('.mapwrap')?.append(box);
    let canceled=false,busy=false,done=false,displayed=false;
    function cancel(event){
      if(done || event.target.closest('#businessShareNotice') || event.type==='keydown'&&event.key==='Tab')return;
      canceled=true;
      if(displayed){box.hidden=true;return;}
      message.textContent='공유된 위치로 이동을 멈췄습니다. 다시 열기를 누르면 해당 업소로 이동합니다.';
      retry.hidden=false;
    }
    document.querySelectorAll('.content,.top').forEach(node=>{
      node.addEventListener('pointerdown',cancel,{passive:true});
      node.addEventListener('keydown',cancel);
      node.addEventListener('input',cancel);
    });
    close.addEventListener('click',()=>{canceled=true;box.hidden=true});
    if(!validId(id)){
      done=true;message.textContent='올바른 업소 위치 링크가 아닙니다. 업소 상세창에서 링크를 다시 복사해 주세요.';
      return;
    }
    async function connect(refresh=false){
      if(busy)return;
      busy=true;canceled=false;done=false;displayed=false;box.hidden=false;retry.hidden=true;retry.disabled=true;
      message.textContent='업소 정보를 불러오는 중…';
      try{
        // Start both loads together. A slow map must not block the business details.
        const mapReady=loadGoogle().then(()=>Boolean(state.map),()=>false);
        const findPlace=()=>db().places.find(p=>p.id===id);
        let place=findPlace(),dbFailed=Boolean(state.sharedDbError);
        if(!place||refresh){
          const pending=sharedBootstrapPromise || (refresh || state.sharedDbLoading?bootstrapSharedDb():null);
          if(pending)try{await pending;dbFailed=false}catch{dbFailed=true}
          place=findPlace();
        }
        if(canceled)return;
        if(!place){
          message.textContent=dbFailed?'업소 정보를 불러오지 못했습니다. 연결을 확인하고 다시 열어주세요.':'공유된 업소를 찾을 수 없습니다. 삭제되었거나 아직 등록이 완료되지 않았을 수 있습니다.';
          retry.hidden=false;return;
        }
        window.PersonalPlaces?.setView('all');
        openedId=id;
        // Selecting a shared pin does not opt the visitor into a city filter.
        cancelPendingMapWork();
        await selectPlace(id,false,false);
        if(canceled||state.selected!==id)return;
        displayed=true;box.hidden=true;
        document.title=place.name+' · 베트남맵';
        if(window.MobileSheets?.enabled())window.MobileSheets.businessStage('full');
        const hasMap=await mapReady;
        if(canceled||state.selected!==id)return;
        const position=validMapLocation(findPlace()||place);
        const hasPosition=Boolean(position);
        if(hasMap && hasPosition){
          state.map.setZoom(17);
          state.map.setCenter(position);
          positionSelectedPlaceInView();
        }
        done=true;
        if(hasMap&&hasPosition){
          if(params.get('navigate')==='1')window.DestinationLine?.open?.();
          return;
        }
        box.hidden=false;
        if(!hasMap){message.textContent='업소 정보는 열었습니다. 지도를 연결하지 못해 위치는 다시 열기를 눌러 확인해 주세요.';retry.hidden=false}
        else message.textContent='업소 정보는 열었지만 등록된 위치 좌표가 없습니다.';
      }catch{
        if(!canceled){box.hidden=false;message.textContent='공유된 위치를 열지 못했습니다. 연결을 확인하고 다시 열어주세요.';retry.hidden=false}
      }finally{busy=false;retry.disabled=false}
    }
    retry.addEventListener('click',()=>connect(true));
    connect();
  }
  window.BusinessShare={url,text,html,isSharedSelection,includeSelectedPlace};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
