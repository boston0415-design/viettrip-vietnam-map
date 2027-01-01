// Grab Vietnam. Tariff checked 2027-01-01, VND incl. VAT. No live price or dispatch API.
(()=>{
 'use strict';
 const source='https://www.grab.com/vn/blog/bang-thong-tin-cac-dich-vu-tren-ung-dung-grab/';
 const feeSource='https://www.grab.com/vn/blog/grab-cap-nhat-ve-phi-nen-tang/';
 const types={car:'4인승',large:'6인승',bike:'바이크'};
 // id, display area, Grab area, GrabCar 4/6, GrabBike. [first 2 km, additional km, additional minute].
 const rates=[
  ["hanoi","하노이","Hà Nội",[29000,10000,450],[34000,13000,550],[13500,4300,350]],
  ["hcmc","호치민","TP. Hồ Chí Minh",[29000,10000,450],[34000,13000,550],[12500,4300,350]],
  ["vungtau","붕따우","Bà Rịa – Vũng Tàu",[27500,12100,450],[34000,15700,660],[13500,4300,350]],
  ["binhduong","빈즈엉","Bình Dương",[29000,10000,450],[34000,13000,550],[12500,4300,350]],
  ["danang","다낭","Đà Nẵng",[27500,12400,450],[34000,14600,880],[12500,4300,350]],
  ["hoian","호이안","Quảng Nam",[27500,12400,450],[34000,14600,880],[12500,4300,350]],
  ["nhatrang","나트랑","Khánh Hòa",[27500,13200,560],[34000,16100,880],[12500,4300,350]],
  ["ninhthuan","닌투언","Ninh Thuận",[30000,13400,350],[32000,15200,500],[12500,4300,350]],
  ["gialai","잘라이","Gia Lai",[27500,11000,340],[34000,14600,330],[12500,4300,350]],
  ["binhdinh","꾸이년","Bình Định",[27500,12400,450],[34000,14600,880],[12500,4300,350]],
  ["dalat","달랏","Lâm Đồng",[27500,12100,450],[34000,16800,880],[13500,4300,350]],
  ["binhthuan","판티엣","Bình Thuận",[27500,13200,560],[33500,16100,880],[13500,4300,350]],
  ["daknong","닥농","Đắk Nông",[27500,11000,340],null,[12250,3950,290]],
  ["tayninh","떠이닌","Tây Ninh",[30000,13400,350],[32000,15200,500],[12500,4300,350]],
  ["longan","롱안","Long An",[29000,10000,450],[34000,13000,550],[12500,4300,350]],
  ["angiang","안장","An Giang",[23000,11300,360],[34000,15600,220],null],
  ["phuquoc","푸꾸옥","Phú Quốc",[25000,12000,300],[30000,14000,600],[13500,4300,350]],
  ["rachgia","락자","Rạch Giá",[27500,12100,220],[34000,15600,220],[12500,4300,350]],
  ["daklak","닥락","Đắk Lắk",[27500,11000,340],[34000,14600,330],[12500,4300,350]],
  ["phuyen","푸옌","Phú Yên",[27500,12400,450],[34000,14600,880],null],
  ["quangtri","꽝찌","Quảng Trị",[27500,13200,560],[34000,16100,880],[12250,3950,290]],
  ["quangbinh","꽝빈","Quảng Bình",[27500,11000,340],[34000,15200,880],null],
  ["bacninh","박닌","Bắc Ninh",[29000,10000,450],[34000,13000,550],[12500,4300,350]],
  ["bacgiang","박장","Bắc Giang",[29000,10000,450],null,[12250,3950,290]],
  ["vinhphuc","빈푹","Vĩnh Phúc",[29000,10000,450],[30000,10000,1000],[12500,4300,350]],
  ["phutho","푸토","Phú Thọ",[29000,10000,450],null,[12250,3950,290]],
  ["laocai","라오까이","Lào Cai",[27500,15278,815],[33000,18333,978],[13500,4300,350]],
  ["cantho","껀터","Cần Thơ",[27500,12100,220],[34000,15600,220],[12500,4300,350]],
  ["soctrang","속짱","Sóc Trăng",[27500,12100,220],null,[12500,4300,350]],
  ["quangngai","꽝응아이","Quảng Ngãi",[27500,12400,450],[34000,14600,880],[12500,4300,350]],
  ["kontum","꼰뚬","Kon Tum",[27500,11000,340],[34000,14600,330],[12250,3950,290]],
  ["dongnai","동나이","Đồng Nai",[29000,10000,450],[34000,13000,550],[12500,4300,350]],
  ["binhphuoc","빈프억","Bình Phước",[30000,13400,350],null,[12250,3950,290]],
  ["ninhbinh","닌빈","Ninh Bình",[30000,13400,350],[32000,15200,500],[12250,3950,290]],
  ["hanam","하남","Hà Nam",[30000,13400,350],[32000,15200,500],[12250,3950,290]],
  ["namdinh","남딘","Nam Định",[30000,13400,350],[32000,15200,500],[12250,3950,290]],
  ["tiengiang","띠엔장","Tiền Giang",[23000,11300,360],[26000,13000,470],[12500,4300,350]],
  ["dongthap","동탑","Đồng Tháp",[23000,11300,360],null,[12500,4300,350]],
  ["vinhlong","빈롱","Vĩnh Long",[27500,12100,220],null,[12500,4300,350]],
  ["bentre","벤째","Bến Tre",[25000,12000,360],[32000,15200,500],null],
  ["travinh","짜빈","Trà Vinh",[27500,12100,220],null,[12250,3950,290]],
  ["haiphong","하이퐁","Hải Phòng",[27500,11000,340],[34000,12600,660],[12500,4300,350]],
  ["haiduong","하이즈엉","Hải Dương",[27500,11000,340],null,[12500,4300,350]],
  ["nghean","응에안","Nghệ An",[27500,11000,340],[34000,14600,330],[12500,4300,350]],
  ["thanhhoa","타인호아","Thanh Hóa",[27000,12000,350],[30000,15000,470],[12500,4300,350]],
  ["quangninh","하롱","Quảng Ninh",[27500,11000,340],[34000,12600,660],[12500,4300,350]],
  ["hue","후에","Huế",[27500,12400,450],[34000,14600,880],[12500,4300,350]],
  ["camau","까마우","Cà Mau",[27500,12100,220],null,[12500,4300,350]],
  ["baclieu","박리에우","Bạc Liêu",[27500,12100,220],null,[12250,3950,290]],
  ["hungyen","흥옌","Hưng Yên",[30000,13400,350],null,[12250,3950,290]],
  ["thaibinh","타이빈","Thái Bình",[30000,13400,350],null,[12250,3950,290]],
  ["langson","랑선","Lạng Sơn",[30000,13400,350],null,[12250,3950,290]],
  ["hagiang","하장","Hà Giang",[27500,13500,815],null,[12250,3950,290]],
  ["hatinh","하띤","Hà Tĩnh",[27500,11000,340],null,[12250,3950,290]],
  ["hoabinh","호아빈","Hòa Bình",null,null,[12250,3950,290]],
  ["thainguyen","타이응우옌","Thái Nguyên",null,null,[12250,3950,290]],
  ["yenbai","옌바이","Yên Bái",null,null,[12250,3950,290]],
  ["tuyenquang","뚜옌꽝","Tuyên Quang",null,null,[12250,3950,290]],
  ["laichau","라이쩌우","Lai Châu",null,null,[12250,3950,290]],
  ["caobang","까오방","Cao Bằng",null,null,[12250,3950,290]],
  ["dienbien","디엔비엔","Điện Biên",null,null,[12250,3950,290]],
  ["sonla","선라","Sơn La",null,null,[12250,3950,290]]
 ];
 const tariffs=Object.fromEntries(rates.map(([id,name,vi,car,large,bike])=>[id,{name,vi,car,large,bike}]));

 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/đ/g,'d').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const more={
  hcmc:'호찌민|호찌민시|호치민시|ho chi minh|sai gon|saigon|hcm|tphcm|tan son nhat|thu duc|사이공|떤선녓|탄손넛',hanoi:'noi bai|노이바이',
  vungtau:'vung tau|ba ria|ho tram|호짬|붕타우',binhduong:'thu dau mot|빈증',hoian:'hoi an|tam ky|꽝남',
  nhatrang:'nha trang|cam ranh|깜란|나짱',dalat:'da lat|lien khuong|달랏|달라트',phuquoc:'phu quoc|푸꿕',
  binhthuan:'phan thiet|mui ne|무이네',quangninh:'ha long|halong|하롱베이',binhdinh:'quy nhon|퀴논',
  laocai:'sa pa|sapa|사파',dongnai:'bien hoa|비엔호아',cantho:'껀토|깐토',quangbinh:'dong hoi|동허이',
  ninhthuan:'phan rang|판랑',gialai:'pleiku',haiphong:'hai phong|하이퐁',nghean:'vinh city'
 };
 const aliases=rates.flatMap(([id,name,vi])=>[id,name,vi,...(more[id]||'').split('|')].filter(Boolean).map(s=>[id,norm(s)]));
 function cityOf(text){
  if(!text)return '';
  // Nguyễn Huệ is a common Saigon street and must not select the Huế tariff.
  const v=' '+norm(text).replace(/\bnguyen hue\b/g,' ')+' ';
  // Preserve the local fare district in a merged province, e.g. Vũng Tàu, Hồ Chí Minh.
  let best='',index=Infinity;
  for(const [id,token] of aliases){
   const at=v.indexOf(' '+token+' ');
   if(at>=0&&at<index){index=at;best=id;}
  }
  return best;
 }
 function estimate(city,meters,millis,now=Date.now()){
  if(!Object.hasOwn(tariffs,city)||![meters,millis].every(n=>Number.isFinite(n)&&n>0))return null;
  const km=meters/1000,mins=millis/60000,extra=Math.max(0,km-2),time=mins*extra/km;
  const pct=now>=Date.parse('2027-02-26T00:00:00+07:00');
  const quote={km,mins,pct};
  for(const key of Object.keys(types)){
   const rate=tariffs[city][key];
   if(!rate){quote[key]=null;continue;}
   const amount=rate[0]+extra*rate[1]+time*rate[2];
   const lo=pct?amount*.07:key==='bike'?(km<=2?1000:km<=6?2000:3000):(km<=3?3000:km<=4?4000:5000);
   const hi=(!pct&&key!=='bike'&&km>4)?9000:lo;
   quote[key]={low:Math.floor((amount+lo)/1000)*1000,high:Math.ceil((amount+hi)/1000)*1000};
  }
  return quote;
 }
 function approximate(start,end){
  const a=validPoint(start),b=validPoint(end);
  if(!a||!b)return null;
  const rad=Math.PI/180,h=Math.sin((a.lat-b.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lng-b.lng)*rad/2)**2;
  const direct=12742000*Math.asin(Math.sqrt(Math.min(h,1)));
  if(!Number.isFinite(direct)||direct<30||direct>40000)return null;
  const meters=direct*1.3;
  return {meters,millis:meters/1000/25*3600000,direct};
 }
 function validTrip(trip){return [trip?.meters,trip?.millis].every(n=>Number.isFinite(n)&&n>0);}
 const withTimeout=async(work,ms)=>{let id;try{return await Promise.race([work,new Promise((_,reject)=>{id=setTimeout(()=>reject(Error('TIMEOUT')),ms);})]);}finally{clearTimeout(id);}};
 const cityFor=p=>cityOf(p?.address)||cityOf(p?.city)||cityOf(p?.area)||cityOf(p?.name);
  function validPoint(place){
   const lat=Number(place?.lat),lng=Number(place?.lng);
   if(place?.lat==null||place?.lng==null||String(place.lat).trim()===''||String(place.lng).trim()===''||!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return null;
   // Preserve a selected Google entrance across the preview and directions.
   return place.placeId?{lat,lng,placeId:place.placeId}:{lat,lng};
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
   function selectedDestination(){
    const external=window.PlaceSearch?.currentPlace?.();
    if(external&&(validPoint(external)||external.address||external.name))return external;
    const id=typeof focusedBusinessId==='function'?focusedBusinessId():typeof state!=='undefined'?state.selected:null;
    return id&&typeof db==='function'?db().places.find(p=>p.id===id)||null:null;
   }
   function bookingUrlForSelection(){return bookingUrl(selectedDestination()||{});}

 // A detail preview, the fare dialog and driving directions share one pending
 // or completed request. Never retain address searches or round GPS coordinates.
 const routeLifetime=25000;
 let recentRoute=null,routeExpiry;
 function forgetRoute(){clearTimeout(routeExpiry);recentRoute=null;}
 function drivingTrip(start,end){
  const a=validPoint(start),b=validPoint(end),measure=window.DestinationLine?.measureTrip;
  const endpoint=p=>p?.placeId?{placeId:p.placeId}:p;
  if(!a||!b||!measure)return measure?.(endpoint(start),endpoint(end));
  const key=JSON.stringify([a,b]),now=Date.now();
  if(recentRoute?.key===key&&recentRoute.measure===measure&&now>=recentRoute.at&&now-recentRoute.at<routeLifetime)return recentRoute.promise;
  forgetRoute();
  const request={key,at:now,measure};
  const work=Promise.resolve().then(()=>{
    if(document.hidden||recentRoute!==request)throw Error('ABORTED');
    return measure(endpoint(a),endpoint(b));
  });
  request.promise=withTimeout(work,18000).then(trip=>{
    if(!validTrip(trip))throw Error('NO_ROUTE');
    return trip;
  }).catch(error=>{if(recentRoute===request)forgetRoute();throw error;});
  recentRoute=request;
  routeExpiry=setTimeout(forgetRoute,routeLifetime);
  routeExpiry?.unref?.();
  return request.promise;
 }
 async function roadTrip(start,end){
  const trip=await withTimeout(drivingTrip(start,end),11000);
  if(!validTrip(trip))throw Error('NO_ROUTE');
  return {meters:trip.meters,millis:trip.millis,originAddress:trip.originAddress,destinationAddress:trip.destinationAddress};
 }
 function formattedFare(fare){
  const f=n=>n.toLocaleString('ko-KR');
  return f(fare.low)+(fare.high>fare.low?' ~ '+f(fare.high):'')+' ₫';
 }
 window.GrabFarePreview={estimate,cityOf,approximate,roadTrip,drivingTrip,cityFor,validPoint,validTrip,formattedFare,forgetRoute};
 document.addEventListener('DOMContentLoaded',()=>{
  const dialog=document.createElement('dialog');
  dialog.className='travellerDialog';dialog.id='grabDestinationDialog';
  dialog.setAttribute('aria-labelledby','grabDestinationTitle');
  dialog.innerHTML=`<header class="travellerDialogHead"><h2 id="grabDestinationTitle">그랩 예상 요금</h2><button type="button" aria-label="그랩 안내 닫기">×</button></header>
   <div class="grabBody">
    <form id="grabFareForm">
     <div class="grabField"><label for="grabPickup">출발지</label><input id="grabPickup" placeholder="현재 위치 또는 주소 입력" aria-label="그랩 출발지" autocomplete="off" maxlength="300"><button id="grabLocate" type="button">내 위치</button></div>
     <div class="grabField"><label for="grabPlaceAddress">목적지</label><input id="grabPlaceAddress" aria-label="그랩 목적지" placeholder="장소명 또는 주소 입력" autocomplete="off" maxlength="500" required><button type="button" id="copyGrabAddress" aria-label="목적지 주소 복사">복사</button></div>
     <p class="grabHelp" id="grabPlaceName"></p><p class="grabHelp" id="grabPickupNote" hidden>공항 핀은 참고 위치입니다. 정확한 승차 구역은 앱에서 확인하세요.</p>
     <p id="grabCopyStatus" role="status"></p>
     <div class="grabControls"><select id="grabFareRegion" aria-label="출발 지역 요금표"><option value="">출발 지역 자동</option></select><button type="submit" id="grabEstimateBtn">거리·요금 계산</button></div>
    </form>
    <div id="grabFareResult" role="status" aria-live="polite"></div>
    <div id="grabVehicles" role="group" aria-label="예상 요금을 볼 차량 유형" hidden></div>
    <p id="grabQuote" aria-live="polite" hidden></p>
    <p id="grabLimit" class="grabHelp"></p>
    <details class="grabHelp"><summary>계산 기준 · 2027.01.01 확인</summary>
    <p>처음 2km 기본료에 이후 거리·시간 요금과 플랫폼 수수료를 더한 뒤 천 동 단위로 범위를 표시합니다. 처음 2km의 시간은 거리 비율로 계산합니다. 2027년 2월 26일부터 플랫폼 수수료 7%를 적용합니다.</p>
    <p>실시간 배차 요금과 다를 수 있습니다. 수요 할증, 공항·통행료와 할인은 제외합니다. 떤선녓·다낭·깜란·푸꾸옥 공항에서 승차하는 차량에는 공항 운영비 10,000₫이 추가될 수 있습니다.</p>
    <a href="${source}" target="_blank" rel="noopener noreferrer">Grab 공식 요금표</a> · <a href="${feeSource}" target="_blank" rel="noopener noreferrer">플랫폼 수수료</a> · <a href="https://www.grab.com/vn/download/" target="_blank" rel="noopener noreferrer">앱 설치</a></details>
   </div>
   <footer><a id="openGrabApp" class="btn grabButton" href="#">Grab 앱에서 확인 ↗</a><p class="grabHelp">앱에서 출발지·차종을 선택하고 실제 요금을 확인하세요.</p></footer>`;
  document.body.append(dialog);
  const el=id=>document.getElementById(id),pickup=el('grabPickup'),address=el('grabPlaceAddress'),region=el('grabFareRegion'),result=el('grabFareResult'),go=el('grabEstimateBtn'),app=el('openGrabApp'),cars=el('grabVehicles'),price=el('grabQuote'),limit=el('grabLimit'),subtitle=el('grabPlaceName');
  const favorites=['hcmc','hanoi','danang','hoian','nhatrang','dalat','phuquoc','vungtau'];
  for(const id of [...favorites,...Object.keys(tariffs).filter(k=>!favorites.includes(k)).sort((a,b)=>tariffs[a].name.localeCompare(tariffs[b].name,'ko'))]){
   const opt=document.createElement('option');opt.value=id;opt.textContent=tariffs[id].name;region.append(opt);
  }
  let startPlace=null,endPlace=null,serial=0,controller=null,last=null,type='car';
  let originSearch,endSearch,manualResult=null;
  const current=token=>dialog.open&&serial===token;
  function updateLink(){
   const text=address.value.trim();
   app.href=bookingUrl(endPlace||{address:text,name:text});
   el('copyGrabAddress').disabled=!text;
   subtitle.textContent=endPlace?.address&&endPlace.address!==text?endPlace.address:'';
  }
  function reset(){
   serial++;controller?.abort();controller=null;last=null;
   result.textContent='';price.hidden=cars.hidden=true;limit.textContent='';el('grabCopyStatus').textContent='';
   go.disabled=false;go.textContent='거리·요금 계산';
  }
  function showVehicle(){
   if(!last)return;
   const {quote,cross}=last;
   if(!quote[type])type=Object.keys(types).find(k=>quote[k]);
   for(const btn of cars.children){
    const k=btn.dataset.type;
    btn.hidden=!quote[k];btn.setAttribute('aria-pressed',String(type===k));
   }
   const fare=quote[type];if(!fare)return;
   price.textContent='약 '+formattedFare(fare);
   cars.hidden=price.hidden=false;
   limit.textContent=(cross?'도시 간 이동은 별도 요금이 적용될 수 있습니다. ':'')+(type==='bike'?'바이크도 차량 경로 기준이며 실제 이동 경로는 다를 수 있습니다. ':'')+'공시 요금 기준 · 할증·공항비·통행료·할인 제외';
  }
  for(const [key,label] of Object.entries(types)){
   const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.dataset.type=key;btn.onclick=()=>{type=key;showVehicle();};cars.append(btn);
  }
  function renderTrip(trip,city,assumed,cross){
   const km=trip.meters/1000,mins=Math.max(1,Math.round(trip.millis/60000));
   result.replaceChildren();
   const top=document.createElement('strong'),detail=document.createElement('span');
   top.textContent=(trip.direct?'추정 ':'')+(km<.1?Math.round(trip.meters)+'m':km.toFixed(1)+'km')+' · 약 '+mins+'분';
   detail.textContent=(city?tariffs[city].name+(assumed?' 요율 가정':' 출발 요율')+' · ':'')+(trip.direct?'경로 조회 실패. 직선 '+(trip.direct/1000).toFixed(2)+'km × 1.3, 시속 25km 가정':'자동차 도로 경로 기준');
   result.append(top,detail);
   if(!city){limit.textContent='출발 지역을 선택하면 해당 지역 요금으로 계산합니다.';return;}
   if(km>=100){limit.textContent='장거리 별도 요금은 Grab 앱에서 확인하세요.';return;}
   last={quote:estimate(city,trip.meters,trip.millis),cross};showVehicle();
  }

  // A failed road lookup can still use two resolved coordinates. Never assign a city centre to an address.
  async function geocode(value){
   if(validPoint(value))return value;
   if(!window.google?.maps||typeof value!=='string')return null;
   const {Geocoder}=google.maps.Geocoder?google.maps:await google.maps.importLibrary('geocoding');
   const {results}=await new Geocoder().geocode({address:value,componentRestrictions:{country:'VN'}});
   if(results?.length!==1||results[0].partial_match)return null;
   const loc=results[0].geometry?.location;
   return validPoint(loc?.toJSON?.()||loc);
  }
  async function calculate(){
   reset();originSearch?.hide();endSearch?.hide();
   const startText=pickup.value.trim(),endText=address.value.trim(),token=serial;
   if(!endText){result.textContent='목적지를 입력하거나 지도에서 장소를 선택하세요.';address.focus();return;}
   controller=new AbortController();go.disabled=true;go.textContent='계산 중…';
   try{
    const originHint=region.value||cityFor(startPlace)||cityOf(startText);
    const endHint=cityFor(endPlace)||cityOf(endText);
    const qualify=(value,id)=>!id||cityOf(value)?value:value+', '+tariffs[id].vi+', Việt Nam';
    let start=validPoint(startPlace)||qualify(startText,originHint||endHint);
    const end=validPoint(endPlace)||qualify(endText,endHint||originHint);
    if(!startText&&!validPoint(startPlace)){
     result.textContent='기기의 현재 위치를 확인하고 있습니다…';
     start=validPoint(window.DeviceLocation?.currentFix?.());
     if(!start){
      const gps=await window.DeviceLocation?.acquire({signal:controller.signal});
      if(!current(token))return;
      start=gps?.kind==='precise'?validPoint(gps.fix):null;
      if(!start){
       result.textContent=(gps?.kind==='denied'?'위치 권한이 꺼져 있습니다.':'현재 위치를 확인할 수 없습니다.')+' 출발지 주소를 입력해 주세요.';return;
      }
     }
    }
    result.textContent='자동차 도로 경로를 확인하고 있습니다…';
    let trip;
    try{trip=await roadTrip(start,end);}catch{}
    if(!current(token))return;
    if(!validTrip(trip)){
     result.textContent='도로 경로를 찾지 못해 위치를 확인하고 있습니다…';
     let pts;
     try{pts=await withTimeout(Promise.all([geocode(start),geocode(end)]),5000);}catch{}
     if(!current(token))return;
     const endpoints=pts||[start,end];
     if(pts&&(!validPoint(start)||!validPoint(end))&&pts.every(validPoint)){
      try{trip=await roadTrip(...pts);}catch{}
      if(!current(token))return;
     }
     if(!validTrip(trip))trip=approximate(...endpoints);
     if(!trip){result.textContent='도로 경로나 거리를 확인하지 못했습니다. 출발지와 목적지를 검색 결과에서 선택하거나 Grab 앱에서 확인하세요.';return;}
    }
    const origin=region.value||cityFor(startPlace)||cityOf(trip.originAddress)||originHint;
    const target=cityOf(trip.destinationAddress)||endHint;
    renderTrip(trip,origin||target,!origin,Boolean(origin&&target&&origin!==target));
    if(startText&&manualResult&&endPlace===manualResult.place)manualResult.callback(trip,origin,target);
   }catch{if(current(token))result.textContent='계산하지 못했습니다. 주소를 확인한 뒤 다시 시도해 주세요.';}
   finally{if(token===serial){controller=null;go.disabled=false;go.textContent='거리·요금 계산';}}
  }
  function onEdit(start){
   reset();
   if(start){startPlace=null;el('grabPickupNote').hidden=true;}
   else{endPlace=null;updateLink();}
  }
  for(const [field,first] of [[pickup,true],[address,false]]){
   const edit=()=>onEdit(first);
   const search=window.RoutePlaceSearch?.bind(field,p=>{
    edit();if(first)startPlace=p;else endPlace=p;
    updateLink();
    if(address.value.trim())void calculate();else address.focus();
   },edit,calculate);
   if(first)originSearch=search;else endSearch=search;
   if(!search)field.addEventListener('input',edit);
  }
  function present(end=null,start=null,callback=null){
   manualResult=typeof callback==='function'?{place:end,callback}:null;
   reset();originSearch?.hide();endSearch?.hide();region.value='';startPlace=start;endPlace=end;type='car';
   pickup.value=start?.name||start?.address||'';address.value=end?.name||end?.address||'';
   el('grabPickupNote').hidden=!start;updateLink();dialog.querySelector('details').open=false;
   if(!dialog.open)dialog.showModal();
   dialog.querySelector('.grabBody').scrollTop=0;
   if(manualResult){result.textContent='출발지 주소나 장소명을 입력하세요.';pickup.focus();return;}
   if(!end){result.textContent='목적지를 선택하면 거리·시간·예상 요금을 계산합니다.';return;}
   result.textContent='내 위치 사용을 허용하거나 출발지 주소를 입력하세요.';
   if(window.DeviceLocation?.currentFix?.()){void calculate();return;}
   const token=serial;
   navigator.permissions?.query({name:'geolocation'}).then(p=>{
    if(current(token)&&p.state==='granted')void calculate();
   }).catch(()=>{});
  }
  function launchFromCurrent(){present(selectedDestination());}
  function syncQuickButton(){
   const btn=el('quickGrab');if(!btn)return;
   const p=selectedDestination();btn.title=(p?(p.name||p.address)+'까지 ':'')+'그랩 예상 요금과 앱 연결';
   btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-haspopup','dialog');
  }
  window.GrabRide={openDestination:(p,callback)=>present(p,null,callback),openPickup:p=>present(null,p),openFromCurrent:()=>present(),launchFromCurrent,bookingUrl,bookingUrlForSelection,syncQuickButton};
  dialog.querySelector('.travellerDialogHead button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{if(dialog.open)return;reset();originSearch?.hide();endSearch?.hide();pickup.value=address.value='';startPlace=endPlace=manualResult=null;updateLink();});
  el('grabLocate').onclick=()=>{pickup.value='';onEdit(true);void calculate();};
  // Keep the submit target under the pointer until click, even when focusout
  // would otherwise remove the suggestions and resize the centered dialog.
  go.addEventListener('mousedown',e=>{
   if(e.button===0&&[pickup,address].some(input=>input===document.activeElement&&input.getAttribute('aria-expanded')==='true'))e.preventDefault();
  });
  el('grabFareForm').onsubmit=e=>{e.preventDefault();void calculate();};
  region.onchange=()=>{if(address.value.trim())void calculate();else reset();};
  el('copyGrabAddress').onclick=async()=>{
   const text=endPlace?.address||address.value.trim();if(!text)return;
   const token=serial;let ok=false;
   try{ok=await copyTextToClipboard(text);}catch{}
   if(current(token))el('grabCopyStatus').textContent=ok?'목적지 주소를 복사했습니다.':'주소를 길게 눌러 복사하세요.';
  };
  document.addEventListener('click',event=>{
   const btn=event.target.closest?.('[data-grab-place],[data-grab-address]');if(!btn)return;
   const place=btn.hasAttribute('data-grab-place')?db().places.find(p=>p.id===btn.dataset.grabPlace):{name:btn.dataset.grabName,address:btn.dataset.grabAddress,lat:btn.dataset.grabLat,lng:btn.dataset.grabLng};
   if(place){event.preventDefault();present(place);}
  });
 });
})();
