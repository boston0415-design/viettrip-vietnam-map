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
  if(place.michelinId){const name=tidy(place.name,120),ratingText=tidy(place.michelinTier,55)||'미쉐린 선정 업소',labels=[tidy(place.area,40),'식당',tidy(place.subcategory,40)].filter(Boolean).join(' · '),detail=tidy(place.address,145);return {name,title:name+' · '+ratingText,description:tidy([ratingText,labels,detail].filter(Boolean).join(' | '),190),image:fallbackImage,hasPhoto:false,rating:null,count:0,ratingText,labels,detail};}
  if(!place.id&&place.placeId){
    const name=tidy(place.name,120)||'Google 지도 장소',detail=tidy(place.address,145),rating=Number.isFinite(place.googleRating)?place.googleRating.toFixed(1):null,count=Math.max(0,Number(place.googleReviewCount)||0);
    const ratingText=rating!==null?'Google 평점 ★ '+rating+' · 후기 '+count+'개':'Google 평가 정보 없음',labels='Google 지도 장소';
    return {name,title:name+(rating?' · ★ '+rating:''),description:tidy([ratingText,labels,detail].filter(Boolean).join(' | '),190),image:fallbackImage,hasPhoto:false,rating,count,ratingText,labels,detail};
  }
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
 function businessUrl(place){return place?.id&&/^[a-zA-Z0-9_-]{1,160}$/.test(place.id)?origin+'/share/business/'+encodeURIComponent(place.id):'';}
 function michelinUrl(id){return typeof id==='string'&&/^[a-zA-Z0-9_%.-]{1,200}$/.test(id)?origin+'/share/michelin/'+encodeURIComponent(id):'';}
 function googleUrl(place){
  if(!/^[a-zA-Z0-9_-]{1,250}$/.test(place?.placeId||''))return '';
  const u=new URL('/share/google/'+encodeURIComponent(place.placeId),origin);
  if(place.name)u.searchParams.set('name',tidy(place.name,120));
  if(place.address)u.searchParams.set('address',tidy(place.address,145));
  return u.href;
 }
 async function copyUrl(link,container){
  if(!link)return false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(link);return true;}}catch{}
  const holder=document.createElement('textarea');holder.value=link;holder.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
  const focused=document.activeElement;(container||document.body).append(holder);holder.select();
  try{return Boolean(document.execCommand?.('copy'));}catch{return false;}finally{holder.remove();focused?.focus({preventScroll:true});}
 }
 function payload(place){
  const p=preview(place);return {title:p.title,text:p.description,url:(place?.michelinId?michelinUrl(place.michelinId):businessUrl(place)||googleUrl(place))||origin+'/'};
 }

 // HTML-aware editors receive the actual picture, rating and summary. Text-only
 // apps still receive the same information and a standalone URL.
 const htmlEscape=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function clipboardCard(place){
  const p=preview(place),link=payload(place).url,x=htmlEscape;
  const plain=[p.name,p.ratingText,p.labels,p.detail,link].filter(Boolean).join('\n');
  const html='<div style="max-width:360px;font-family:Arial,sans-serif;color:#243449;line-height:1.55;">'
   +'<p style="margin:0 0 8px;"><a href="'+x(link)+'"><img src="'+x(p.image)+'" alt="'+x(p.hasPhoto?p.name+' 사진':'일상탈출 베트남맵')+'" width="320" style="width:320px;max-width:100%;height:auto;border-radius:8px;display:block;"></a></p>'
   +'<p style="margin:0 0 3px;font-size:18px;font-weight:bold;"><a style="color:#243449;text-decoration:none;" href="'+x(link)+'">'+x(p.name)+'</a></p>'
   +'<p style="margin:0 0 4px;font-weight:bold;color:#9a630d;">'+x(p.ratingText)+'</p>'
   +'<p style="margin:0 0 6px;color:#526174;font-size:13px;">'+x(p.labels)+'</p>'
   +'<p style="margin:0 0 8px;font-size:14px;">'+x(p.detail)+'</p>'
   +'<p style="margin:0;font-size:14px;"><a href="'+x(link)+'" style="color:#1d4ed8;">베트남맵에서 위치 보기 ↗</a></p></div>';
  return {plain,html,link,preview:p};
 }
 function legacyCardCopy(card,dialog){
  const holder=document.createElement('textarea');
  holder.value=card.plain;holder.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
  const focused=document.activeElement;
  let handled=false;
  const write=e=>{if(!e.clipboardData)return;try{e.clipboardData.setData('text/plain',card.plain);e.clipboardData.setData('text/html',card.html);e.preventDefault();handled=true;}catch{}};
  (dialog||document.body).append(holder);holder.select();
  document.addEventListener('copy',write,{once:true});
  let ok=false;
  try{ok=Boolean(document.execCommand?.('copy'));}catch{}
  finally{document.removeEventListener('copy',write);holder.remove();focused?.focus({preventScroll:true});}
  return ok?(handled?'rich':'text'):'failed';
 }
 async function copyCard(place,dialog){
  const card=clipboardCard(place);
  try{
   if(typeof ClipboardItem==='function'&&navigator.clipboard?.write){
    await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([card.html],{type:'text/html'}),'text/plain':new Blob([card.plain],{type:'text/plain'})})]);
    return 'rich';
   }
  }catch{}
  const mode=legacyCardCopy(card,dialog);if(mode!=='failed')return mode;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(card.plain);return 'text';}}catch{}
  return 'failed';
 }
 // Optional attachment: real venue photo wherever available; otherwise the
 // map's logo. No external map-photo request or invented venue photograph.
 function loadCardImage(src){
  return new Promise((resolve,reject)=>{
   const img=new Image();img.crossOrigin='anonymous';
   const timeout=setTimeout(()=>reject(Error('image timeout')),6500);
   img.onload=()=>{clearTimeout(timeout);resolve(img);};img.onerror=()=>{clearTimeout(timeout);reject(Error('image unavailable'));};img.src=src;
  });
 }
 function wrapCanvas(ctx,str,width,maxLines){
  const text=Array.from(String(str||'')),lines=[];let line='';
  for(let i=0;i<text.length;i++){
   const next=line+text[i];
   if(line&&ctx.measureText(next).width>width){
    if(lines.length===maxLines-1){while(line&&ctx.measureText(line+'…').width>width)line=line.slice(0,-1);lines.push(line.trim()+'…');return lines;}
    lines.push(line.trim());line=text[i].trimStart();
   }else line=next;
  }
  if(line&&lines.length<maxLines)lines.push(line.trim());return lines;
 }
 async function cardImage(place){
  const p=preview(place);
  let img,isPhoto=p.hasPhoto;
  try{img=await loadCardImage(p.image);}catch{isPhoto=false;img=await loadCardImage(fallbackImage);}
  const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=560;
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('canvas unavailable');
  ctx.fillStyle='#f3f6fa';ctx.fillRect(0,0,1000,560);ctx.fillStyle='#fff';ctx.fillRect(20,20,960,520);
  ctx.fillStyle='#e6edf4';ctx.fillRect(36,36,350,488);
  const ratio=isPhoto?Math.max(350/img.naturalWidth,488/img.naturalHeight):Math.min(260/img.naturalWidth,260/img.naturalHeight);
  const w=img.naturalWidth*ratio,h=img.naturalHeight*ratio;
  ctx.save();ctx.beginPath();ctx.rect(36,36,350,488);ctx.clip();ctx.drawImage(img,36+(350-w)/2,36+(488-h)/2,w,h);ctx.restore();
  const font=' "Noto Sans KR","Malgun Gothic",sans-serif';let y=75;const x=414,max=536;
  const draw=(str,size,weight,color,lines,lineHeight)=>{ctx.fillStyle=color;ctx.font=weight+' '+size+'px'+font;for(const line of wrapCanvas(ctx,str,max,lines)){ctx.fillText(line,x,y);y+=lineHeight;}};
  draw('일상탈출 베트남맵',22,600,'#66758a',1,37);
  draw(p.name,34,700,'#1c2939',2,43);y+=9;
  draw(p.ratingText,25,700,'#98640d',2,32);y+=7;
  draw(p.labels,22,500,'#526174',2,28);y+=10;
  draw(p.detail,25,400,'#27374b',4,33);
  ctx.fillStyle='#1d4ed8';ctx.fillRect(x,471,536,48);ctx.fillStyle='#fff';ctx.font='600 23px'+font;ctx.fillText('베트남맵에서 업소 검색',x+19,503);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('image unavailable')),'image/png'));
 }
 async function saveCardImage(place,prepared){
  const blob=prepared||await cardImage(place);
  const href=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=href;a.download='베트남맵-'+preview(place).name.replace(/[\\/:*?"<>|]/g,'_').slice(0,60)+'.png';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
 }

 // Image-only clipboard works in editors that strip HTML or remote images.
 async function copyCardImage(place){
  const image=cardImage(place);
  try{
   if(typeof ClipboardItem==='function'&&navigator.clipboard?.write){
    await navigator.clipboard.write([new ClipboardItem({'image/png':image})]);
    return 'copied';
   }
  }catch{}
  await saveCardImage(place,await image);
  return 'saved';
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
 window.MapSharing={preview,payload,businessUrl,michelinUrl,googleUrl,copyUrl,clipboardCard,copyCard,cardImage,saveCardImage,copyCardImage,share,nativeAvailable,helpText,get kakaoReady(){return ready},get kakaoState(){return kakaoState}};
})();
