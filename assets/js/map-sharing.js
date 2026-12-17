/* Kakao JavaScript key is public and domain-restricted, never an Admin key. */
(()=>{
 'use strict';
 const origin='https://viettrip-vietnam-map.pages.dev';
 const key=document.querySelector('meta[name="kakao-javascript-key"]')?.content.trim();
 let ready=false,kakaoState=key?'loading':'unconfigured';
 function changed(){document.dispatchEvent(new Event('map-sharing-change'));}
 if(key){
  const sdk=document.createElement('script');
  sdk.src='https://t1.kakaocdn.net/kakao_js_sdk/2.8.3/kakao.min.js';
  sdk.async=true;
  const timeout=setTimeout(()=>{if(!ready){kakaoState='error';changed();}},8000);
  sdk.onload=()=>{
   clearTimeout(timeout);
   try{
    if(!window.Kakao.isInitialized())window.Kakao.init(key);
    ready=Boolean(window.Kakao.isInitialized()&&window.Kakao.Share?.sendDefault);
   }catch{ready=false;}
   kakaoState=ready?'ready':'error';changed();
   if(ready)document.dispatchEvent(new Event('map-sharing-ready'));
  };
  sdk.onerror=()=>{clearTimeout(timeout);kakaoState='error';changed();};
  document.head.append(sdk);
 }
 const fallbackImage=origin+'/assets/icons/vietmap-512.png?v=20261216-v2';
 const tidy=(value,max=140)=>{const chars=Array.from(String(value??'').replace(/[\s\u0000-\u001f\u007f]+/g,' ').trim());return chars.length>max?chars.slice(0,max-1).join('')+'…':chars.join('');};
 const safeImage=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
 function preview(place){
  if(!place)return {name:'일상탈출 베트남맵',title:'일상탈출 베트남맵',description:'베트남 맛집·숙소·회원 후기와 공항 승차장까지',image:fallbackImage,rating:null,count:0};
  let record={rating:null,count:0},reviews=[],available=true;
  try{if(typeof state!=='undefined'&&state.reviewsLoadFailed)available=false;if(available&&typeof stats==='function')record=stats(place.id);if(typeof db==='function')reviews=(db().reviews||[]).filter(r=>r.placeId===place.id);}catch{available=false;}
  const value=record?.rating==null?null:Number(record.rating),rating=available&&Number.isFinite(value)&&value>=1&&value<=5?value.toFixed(1):null;
  const count=rating===null?0:Math.max(0,Number(record.count)||0);
  const name=tidy(place.name,120)||'등록 업소',category=tidy(typeof catLabel==='function'?catLabel(place.category):place.category,36);
  const labels=[...new Set([tidy(place.area,40),category,tidy(place.subcategory,36)].filter(Boolean))].join(' · ');
  const detail=tidy(place.description,135)||tidy(place.address,145)||'지도에서 업소 위치와 회원 후기를 확인하세요.';
  const photos=[...(Array.isArray(place.photoUrls)?place.photoUrls:[]),...reviews.flatMap(row=>Array.isArray(row.photoUrls)?row.photoUrls:[])];
  const actualImage=photos.map(safeImage).find(Boolean);
  const ratingText=rating!==null?'회원 평균 ★ '+rating+' · 평가 '+count+'개':available?'아직 회원 평가 없음':'회원 평가 정보 확인 중';
  return {name,title:name+(rating!==null?' · ★ '+rating:''),description:tidy([ratingText,labels,detail].filter(Boolean).join(' | '),190),image:actualImage||fallbackImage,hasPhoto:Boolean(actualImage),rating,count,ratingText,labels,detail};
 }
 function payload(place){
  const url=new URL('/',origin);
  if(place?.id&&/^[a-zA-Z0-9_-]{1,160}$/.test(place.id)){url.pathname='/share/place/'+encodeURIComponent(place.id);url.searchParams.set('v','2');}
  const p=preview(place);return {title:p.title,text:p.description,url:url.href};
 }
 function nativePayload(place){const data=payload(place);return place?{title:data.title,url:data.url}:data;}
 function nativeAvailable(place){
  if(typeof navigator.share!=='function')return false;
  try{return typeof navigator.canShare!=='function'||navigator.canShare(nativePayload(place));}catch{return false;}
 }
 function helpText(place){
  if(ready)return place?'공유 링크 복사 후 대화창이나 게시물에 붙여넣으세요.':'카카오톡이나 링크 복사로 지도를 공유하세요.';
  if(nativeAvailable(place))return '공유 앱에서 카카오톡을 선택하세요. 없으면 복사해 붙여넣으세요.';
  if(kakaoState==='loading')return '카카오톡 연결 중 · 지금 복사할 수 있어요.';
  if(kakaoState==='error')return '카카오톡을 연결하지 못했습니다. 복사해 붙여넣으세요.';
  return '직접 공유가 지원되지 않으면 복사해 붙여넣으세요.';
 }
 async function share(place,{kakao=false}={}){const data=payload(place),p=preview(place);
  if(kakao){if(!ready)return false;try{window.Kakao.Share.sendDefault({objectType:'feed',content:{title:data.title,description:data.text,imageUrl:p.image,link:{mobileWebUrl:data.url,webUrl:data.url}},buttons:[{title:place?'업소 위치 보기':'베트남맵 열기',link:{mobileWebUrl:data.url,webUrl:data.url}}]});return true;}catch{return false;}}
  if(!nativeAvailable(place))return false;try{await navigator.share(nativePayload(place));return true;}catch(error){return error?.name==='AbortError';}
 }
 window.MapSharing={preview,payload,share,nativeAvailable,helpText,get kakaoReady(){return ready},get kakaoState(){return kakaoState}};
})();
