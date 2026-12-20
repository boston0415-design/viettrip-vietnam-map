// Grab destination handoff; the fare preview uses the published local tariff, not a live Grab quote.
(() => {
 'use strict';
 const source='https://www.grab.com/vn/blog/driver/thongtindichvu/';
 // Snapshot checked 2026-12-17 (published 2026-11-05). [2km minimum, each later km, each later minute].
 const tariffs={
  hcmc:{name:'호치민',vi:'Hồ Chí Minh',match:/ho chi minh|sai gon|saigon|호치민/,car:[28473,9818,442],large:[33382,12764,540]},
  hanoi:{name:'하노이',vi:'Hà Nội',match:/ha noi|hanoi|하노이/,car:[28473,9818,442],large:[33382,12764,540]},
  danang:{name:'다낭',vi:'Đà Nẵng',match:/da nang|danang|다낭/,car:[27000,12175,442],large:[33382,14335,864]},
  hoian:{name:'호이안',vi:'Hội An',match:/hoi an|quang nam|호이안/,car:[27000,12175,442],large:[33382,14335,864]},
  nhatrang:{name:'나트랑',vi:'Khánh Hòa',match:/nha trang|khanh hoa|나트랑|cam ranh|깜란/,car:[27000,12960,550],large:[33382,15807,864]},
  dalat:{name:'달랏',vi:'Đà Lạt',match:/da lat|dalat|lam dong|달랏|lien khuong/,car:[27000,11880,442],large:[33382,16495,864]},
  phuquoc:{name:'푸꾸옥',vi:'Phú Quốc',match:/phu quoc|phuquoc|푸꾸옥/,car:[24545,11782,295],large:[29455,13745,589]},
  cantho:{name:'껀터',vi:'Cần Thơ',match:/can tho|cantho|껀터|깐토/,car:[27000,11880,216],large:[33382,15316,216]},
  hue:{name:'후에',vi:'Huế',match:/\bhue\b|후에/,car:[27000,12175,442],large:[33382,14335,864]},
  vungtau:{name:'붕따우',vi:'Vũng Tàu',match:/vung tau|vungtau|ba ria|붕따우/,car:[27000,11880,442],large:[33382,15415,648]},
  binhduong:{name:'빈즈엉',vi:'Bình Dương',match:/binh duong|빈즈엉/,car:[28473,9818,442],large:[33382,12764,540]},
  haiphong:{name:'하이퐁',vi:'Hải Phòng',match:/hai phong|하이퐁/,car:[27000,10800,334],large:[33382,12371,648]},
  quangninh:{name:'하롱',vi:'Quảng Ninh',match:/quang ninh|ha long|하롱/,car:[27000,10800,334],large:[33382,12371,648]}
 };
 const normalize=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 function cityOf(text){
  const v=normalize(text);
  // Post-merger addresses can name both a district/old province and the new city.
  const korean=String(text||'').toLowerCase();
  for(const id of ['vungtau','binhduong','hoian','phuquoc','nhatrang','dalat','cantho','haiphong','quangninh','hanoi','danang','hue','hcmc']){
   if(tariffs[id].match.test(v)||tariffs[id].match.test(korean))return id;
  }
  return '';
 }
 function estimate(city,meters,millis){
  if(!Number.isFinite(meters)||!Number.isFinite(millis)||meters<=0||millis<=0||!tariffs[city])return null;
  const km=meters/1000,mins=millis/60000,extra=Math.max(0,km-2);
  // Approximate the time over the first 2km by its share of the measured trip.
  const time=mins*extra/km;
  const calc=([base,perKm,perMin])=>{const amount=base+extra*perKm+time*perMin;return {low:Math.floor((amount+3000)/1000)*1000,high:Math.ceil((amount+9000)/1000)*1000};};
  return {km,mins,car:calc(tariffs[city].car),large:calc(tariffs[city].large)};
 }
 window.GrabFarePreview={estimate,cityOf};
 document.addEventListener('DOMContentLoaded',()=>{
  const dialog=document.createElement('dialog');
  dialog.className='travellerDialog';dialog.id='grabDestinationDialog';
  dialog.setAttribute('aria-labelledby','grabDestinationTitle');
  dialog.innerHTML=`<div class="travellerDialogHead"><div><h2 id="grabDestinationTitle">그랩 부르기</h2></div><button type="button" aria-label="그랩 안내 닫기">×</button></div>
   <p id="grabCurrentSummary" class="grabHelp">출발지 · 현재 위치</p>
   <div class="grabActions grabModeActions"><a id="openGrabApp" class="btn grabButton" href="grab://open?screenType=BOOKING">현재 위치에서 부르기 ↗</a><button type="button" id="grabEnterAddress" class="btn" aria-controls="grabAddressPanel" aria-expanded="false">주소 입력하기</button></div>
   <section id="grabAddressPanel" hidden><div class="grabDestination"><strong id="grabPlaceName"></strong><form id="grabAddressForm"><label for="grabPlaceAddress">목적지 주소</label><input id="grabPlaceAddress" type="text" maxlength="500" aria-label="그랩 목적지 주소" placeholder="업소명 또는 목적지 주소" autocomplete="street-address" required><button type="submit" id="grabAddressGo" class="btn grabButton">그랩으로 이동 ↗</button></form><p id="grabPickupNote" class="grabHelp" hidden></p></div><button type="button" id="copyGrabAddress" class="btn grabCopyButton">주소 복사</button><p id="grabCopyStatus" role="status"></p></section>
   <details id="grabFareOptions"><summary>예상 요금 확인 (선택)</summary><form id="grabFareForm"><div class="grabEstimateFields"><label for="grabPickup">다른 출발지 (선택)<input id="grabPickup" autocomplete="off" type="text" maxlength="250" placeholder="현재 위치 (기본)"></label><label for="grabFareRegion">출발 지역<select id="grabFareRegion"><option value="">자동 확인</option></select></label></div><button type="submit" id="grabEstimateBtn">예상 요금 확인</button></form><div id="grabFareResult" role="status" aria-live="polite" hidden></div></details>
   <p class="grabHelp">Grab 앱에서 출발지·목적지와 실제 요금을 확인한 뒤 호출하세요.</p><details class="grabHelp"><summary>앱 열기 도움말</summary><p>앱이 열리지 않으면 Chrome·Safari에서 다시 시도해 주세요.</p><a href="https://www.grab.com/vn/download/" target="_blank" rel="noopener noreferrer">그랩 설치</a></details>`;
  document.body.append(dialog);
  const el=id=>document.getElementById(id),address=el('grabPlaceAddress'),pickup=el('grabPickup'),region=el('grabFareRegion'),result=el('grabFareResult'),estimateBtn=el('grabEstimateBtn');
  for(const [id,t] of Object.entries(tariffs)){const option=document.createElement('option');option.value=id;option.textContent=t.name;region.append(option);}
  let destination='',selected=null,pickupReference=null,currentPickup=null,currentMode=false,serial=0,controller=null,locationRevision=0;
  const panel=el('grabAddressPanel'),fareOptions=el('grabFareOptions'),enter=el('grabEnterAddress');
  function showAddress(focus=false){panel.hidden=false;enter.setAttribute('aria-expanded','true');enter.textContent='주소 입력하기';if(focus)address.focus();}
  function setQuickView(expanded){panel.hidden=!expanded;enter.setAttribute('aria-expanded',String(expanded));enter.textContent='주소 입력하기';fareOptions.open=false;el('grabCurrentSummary').textContent='출발지 · 현재 위치';el('openGrabApp').textContent='현재 위치에서 부르기 ↗';}
  enter.onclick=()=>showAddress(true);
  fareOptions.addEventListener('toggle',()=>{if(fareOptions.open&&panel.hidden)showAddress(false)});
  el('grabAddressForm').addEventListener('submit',event=>{event.preventDefault();const text=address.value.trim();if(!text){address.focus();return;}buildLink(selected||{name:text,address:text});location.assign(el('openGrabApp').href);});
  function resetEstimate(){serial++;controller?.abort();controller=null;result.hidden=true;result.replaceChildren();estimateBtn.disabled=false;estimateBtn.textContent='예상 요금 확인';}
  function message(text){result.hidden=false;result.textContent=text;}
  function validPoint(place){
   const lat=Number(place?.lat),lng=Number(place?.lng);
   return place?.lat!=null&&place?.lng!=null&&String(place.lat).trim()!==''&&String(place.lng).trim()!==''&&Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180?{lat,lng}:null;
  }
  function bookingUrl(place={}){
   const addressText=place?.address||place?.name||'';
   const params=new URLSearchParams({screenType:'BOOKING'}),p=validPoint(place);
   if(p){params.set('dropOffLatitude',String(p.lat));params.set('dropOffLongitude',String(p.lng));}
   if(addressText){params.set('dropOffAddress',addressText);params.set('dropOffKeywords',place.name||addressText);}
   const link=new URL('https://grab.onelink.me/2695613898');
   link.search=new URLSearchParams({pid:'organic_web',af_force_deeplink:'true',af_dp:'grab://open?'+params.toString().replace(/\+/g,'%20')}).toString();
   return link.href;
  }
   function buildLink(place){destination=place?.address||place?.name||'';const anchor=el('openGrabApp');if(!destination&&!pickupReference&&!currentMode){anchor.removeAttribute('href');return;}anchor.href=bookingUrl(place);}
   function selectedDestination(){
    const external=window.PlaceSearch?.currentPlace?.();
    if(external&&(validPoint(external)||external.address||external.name))return external;
    const id=typeof focusedBusinessId==='function'?focusedBusinessId():typeof state!=='undefined'?state.selected:null;
    return id&&typeof db==='function'?db().places.find(p=>p.id===id)||null:null;
   }
   function bookingUrlForSelection(){return bookingUrl(selectedDestination()||{});}
   function syncQuickButton(){
    const button=el('quickGrab');if(!button)return;
    const place=selectedDestination(),label=place?'현재 위치에서 '+(place.name||place.address)+'까지 그랩':'현재 위치에서 그랩 부르기';
    button.setAttribute('aria-label',label);button.title=label;
   }
   function launchFromCurrent(){window.location.assign(bookingUrlForSelection());}
  function showDestination(place){
   resetEstimate();locationRevision++;currentMode=false;currentPickup=null;setQuickView(true);pickup.placeholder='현재 위치 (기본)';selected=place;pickupReference=null;el('grabPickupNote').hidden=true;
   destination=place.address||place.name||'';
   el('grabPlaceName').textContent=place.name||destination;address.value=destination;pickup.value='';
   region.value=cityOf([place.address,place.area,place.city,place.name].filter(Boolean).join(' '));
   buildLink(place);el('grabCopyStatus').textContent='';
   if(!dialog.open)dialog.showModal();
   // Keep the fare preview the user requested; calculate without a second tap
   // when this browser already has location permission. Never launch a ride
   // or prompt for location just to display the reservation menu.
   const token=serial;
   if(navigator.permissions?.query&&window.DeviceLocation&&window.DestinationLine?.measureTrip){
    navigator.permissions.query({name:'geolocation'}).then(permission=>{
     if(permission.state==='granted'&&dialog.open&&serial===token&&selected===place){fareOptions.open=true;void estimateFare();}
    }).catch(()=>{});
   }
  }
  function showPickup(place){
   resetEstimate();locationRevision++;currentMode=false;currentPickup=null;setQuickView(true);pickup.placeholder='현재 위치';selected=null;pickupReference={...place,point:validPoint(place)};destination='';
   el('grabPlaceName').textContent='공항 승차 위치 · '+place.name;
   el('grabCurrentSummary').textContent='승차 위치 · Grab에서 확인';el('openGrabApp').textContent='그랩 열기 ↗';
   address.value='';pickup.value=place.name||'공항 승차구역';
   region.value=tariffs[place.city]?place.city:cityOf([place.address,place.area,place.name].join(' '));
   const note=el('grabPickupNote');note.hidden=false;note.textContent='지도 핀은 승차구역 참고 위치입니다. 목적지를 입력해 예상 요금을 보거나 Grab 앱에서 정확한 승차지·목적지를 선택하세요.';
   buildLink({});el('grabCopyStatus').textContent='';if(!dialog.open)dialog.showModal();
  }
  function openFromCurrent(){
   resetEstimate();locationRevision++;selected=null;pickupReference=null;currentMode=true;currentPickup=null;destination='';
   setQuickView(false);el('grabPlaceName').textContent='';address.value='';pickup.value='';pickup.placeholder='현재 위치 (기본)';region.value='';el('grabPickupNote').hidden=true;
   // Grab itself can obtain the pickup GPS. Do not wait for browser permission or a fix before opening the app.
   buildLink({});el('grabCopyStatus').textContent='';if(!dialog.open)dialog.showModal();
  }
  window.GrabRide={openDestination:showDestination,openPickup:showPickup,openFromCurrent,launchFromCurrent,bookingUrl,bookingUrlForSelection,syncQuickButton};
  function fmt(value){return value.toLocaleString('ko-KR');}
  function showFare(city,quote){
   result.replaceChildren();result.hidden=false;
   const trip=document.createElement('p');trip.className='grabFareTrip';trip.textContent=tariffs[city].name+' · '+quote.km.toFixed(1)+'km · 약 '+Math.max(1,Math.round(quote.mins))+'분';result.append(trip);
   for(const [label,price] of [['GrabCar 4인승',quote.car],['GrabCar 6인승',quote.large]]){
    const row=document.createElement('div');row.className='grabFareRow';const span=document.createElement('span'),value=document.createElement('strong');span.textContent=label;value.textContent=fmt(price.low)+'~'+fmt(price.high)+'₫';row.append(span,value);result.append(row);
   }
   const note=document.createElement('p');note.className='grabFareNote';note.textContent='기본 운임·플랫폼 수수료 포함 참고치. 할증·공항·통행료 및 할인 제외. 2026.12.17 확인 · ';
   const a=document.createElement('a');a.href=source;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Grab 공식 요금표';note.append(a);result.append(note);
  }
  dialog.querySelector('.travellerDialogHead button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{locationRevision++;resetEstimate();});
  el('copyGrabAddress').onclick=async()=>{
   if(!destination)return;const ok=await copyTextToClipboard(destination);
   el('grabCopyStatus').textContent=ok?'복사 완료 · 그랩에 붙여넣으세요.':'주소를 길게 눌러 복사하세요.';
  };
  address.addEventListener('input',()=>{resetEstimate();const text=address.value.trim();selected=null;el('grabPlaceName').textContent='';const city=cityOf(text);if(city&&!pickup.value.trim())region.value=city;buildLink({name:text,address:text});});
  pickup.addEventListener('input',()=>{resetEstimate();if(pickupReference)pickupReference.point=null;currentPickup=null;locationRevision++;const city=cityOf(pickup.value);if(city)region.value=city;});
  region.addEventListener('change',resetEstimate);
  async function estimateFare(){
   resetEstimate();
   const endText=address.value.trim(),startText=pickup.value.trim();
   if(!endText){showAddress(true);message('목적지 주소를 입력해 주세요.');return;}
   if(Date.now()>=Date.parse('2026-12-31T17:00:00Z')){message('공시 요금표 갱신이 필요합니다. 현재 요금은 Grab 앱에서 확인하세요.');return;}
   const request=serial;controller=new AbortController();
   estimateBtn.disabled=true;estimateBtn.textContent='거리·요금 확인 중…';message(startText?'도로 거리를 확인하고 있습니다…':'현재 위치를 확인하고 있습니다…');
   try{
    let start=startText,end=selected?(validPoint(selected)||selected.address||selected.name):endText;
    if(!startText){
     const fix=currentPickup?{kind:'precise',fix:currentPickup}:await window.DeviceLocation?.acquire({signal:controller.signal});
     if(request!==serial)return;
     if(fix?.kind!=='precise'){message('현재 위치를 정확히 확인하지 못했습니다. 출발지 주소를 직접 입력해 주세요.');pickup.focus();return;}
     start={lat:fix.fix.lat,lng:fix.fix.lng};
    }else if(pickupReference?.point){start=pickupReference.point;}else if(!cityOf(startText)&&region.value){start=startText+', '+tariffs[region.value].vi+', Việt Nam';}
    if(request!==serial)return;
    if(!window.DestinationLine?.measureTrip)throw Error('ROUTE');
    message('도로 거리와 소요 시간을 확인하고 있습니다…');
    let timer;const trip=await Promise.race([window.DestinationLine.measureTrip(start,end),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),18000);})]).finally(()=>clearTimeout(timer));
    if(request!==serial||!dialog.open)return;
    const originCity=cityOf(trip.originAddress)||cityOf(startText)||region.value;
    const endCity=cityOf(trip.destinationAddress)||cityOf(endText);
    if(!originCity){message('출발 지역을 선택한 뒤 다시 예상 요금을 확인해 주세요.');region.focus();return;}
    if(endCity&&endCity!==originCity&&!( ['danang','hoian'].includes(endCity)&&['danang','hoian'].includes(originCity))){message('다른 도시로 이동하는 요금은 별도 요금제가 적용될 수 있습니다. Grab 앱에서 정확한 금액을 확인하세요.');return;}
    region.value=originCity;
    const quote=estimate(originCity,trip.meters,trip.millis);
    if(!quote){message('거리 또는 시간을 확인하지 못했습니다. 주소를 확인하거나 Grab 앱에서 요금을 확인하세요.');return;}
    showFare(originCity,quote);
   }catch(error){if(request===serial&&dialog.open)message('도로 경로를 확인할 수 없습니다. 출발지·목적지 주소를 다시 확인하거나 Grab 앱에서 요금을 확인하세요.');}
   finally{if(request===serial){controller=null;estimateBtn.disabled=false;estimateBtn.textContent='예상 요금 다시 확인';}}
  }
  el('grabFareForm').addEventListener('submit',event=>{event.preventDefault();void estimateFare();});
  document.addEventListener('click',event=>{
   const button=event.target.closest('[data-grab-place],[data-grab-address]');if(!button)return;
   const place=button.hasAttribute('data-grab-place')?db().places.find(p=>p.id===button.dataset.grabPlace):{name:button.dataset.grabName,address:button.dataset.grabAddress,lat:button.dataset.grabLat,lng:button.dataset.grabLng};
   if(place)showDestination(place);
  });
 });
})();
