(()=>{
 'use strict';
 const button=document.getElementById('shareMapApp');if(!button)return;
 const url='https://viettrip-vietnam-map.pages.dev/';
 const dialog=document.createElement('dialog');dialog.className='appShareDialog';dialog.setAttribute('aria-label','베트남맵 공유');
 dialog.setAttribute('data-no-sheet-resize','');dialog.innerHTML='<header class="simpleShareHead"><h3>베트남맵 공유</h3><button type="button" data-close aria-label="공유 창 닫기">×</button></header><div class="simpleShareOptions"><button type="button" data-copy>링크 복사</button></div><input aria-label="공유할 지도 주소" readonly hidden><p role="status" aria-live="polite"></p>';
 document.body.append(dialog);const input=dialog.querySelector('input'),status=dialog.querySelector('[role=status]');input.value=url;
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.addEventListener('close',()=>button.focus({preventScroll:true}));
 dialog.querySelector('[data-copy]').onclick=async event=>{const ok=await copyTextToClipboard(url,event.currentTarget);status.textContent=ok?'복사 완료 · 카카오톡 대화방에 붙여넣으세요.':'주소를 길게 누르거나 Ctrl+C로 복사해 주세요.';if(!ok){input.hidden=false;input.focus();input.select();}else input.hidden=true;};
 const kakao=document.createElement('button');kakao.type='button';kakao.className='kakaoShareButton';kakao.textContent='카카오톡으로 공유';dialog.querySelector('div').prepend(kakao);
 kakao.onclick=async()=>{if(!await window.MapSharing?.share(null,{kakao:true}))status.textContent='카카오톡을 열지 못했어요. 링크 복사를 이용해 주세요.';};
 const other=document.createElement('button');other.type='button';other.dataset.nativeShare='';other.textContent='공유 앱 선택';dialog.querySelector('.simpleShareOptions').insertBefore(other,dialog.querySelector('[data-copy]'));other.onclick=async()=>{if(!await window.MapSharing?.share())status.textContent='공유창을 열지 못했어요. 링크 복사를 이용해 주세요.';};
 const update=()=>{kakao.hidden=!window.MapSharing?.kakaoReady;other.hidden=!window.MapSharing?.nativeAvailable();other.textContent=window.MapSharing?.kakaoReady?'다른 앱으로 공유':'공유 앱 선택';status.textContent=window.MapSharing?.helpText()||'링크를 복사해 카카오톡 대화방에 붙여넣어 주세요.';};
 document.addEventListener('map-sharing-change',update);update();
 button.onclick=()=>{input.hidden=true;update();if(!dialog.open)dialog.showModal();};
})();
