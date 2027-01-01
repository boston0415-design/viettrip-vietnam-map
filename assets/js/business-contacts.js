/* Contact links are branch-specific, public and never guessed. */
(()=>{
 const labels={phone:'전화',zalo:'Zalo',kakao:'카카오톡',messenger:'메신저',facebook:'페이스북',whatsapp:'WhatsApp',website:'홈페이지',guide:'코스 안내'};
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^\p{L}\p{N}]+/gu,' ');
 const identity=p=>String(p.id||p.michelinId||p.placeId||p.name);
 function phone(value){
  let n=String(value||'').trim().replace(/[^+\d]/g,'');if(/^0\d{8,10}$/.test(n))n='+84'+n.slice(1);
  if(/^84\d{8,10}$/.test(n))n='+'+n;
  if(!/^\+[1-9]\d{7,14}$/.test(n)&&n!=='19003332')return null;
  return {kind:'phone',url:'tel:'+n,display:String(value).trim()};
 }
 function classify(url){
  try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
   const kind=Object.keys(labels).find(k=>BOOKING_CONTACT_TYPES[k]?.hosts.includes(u.hostname))||'website';
   return {kind,url:u.href};
  }catch{return null}
 }
 function channels(p,raw={},official){
  raw=raw||{};const out=[];
  const golf=p.category==='golf'?window.GolfContacts?.[p.id]:null;
  if(golf&&p.name===golf.name){
   if(golf.phone)out.push(phone(golf.phone));
   const site=golf.url&&classify(golf.url);
   if(site)out.push(golf.guide?{...site,kind:'guide'}:site);
  }
  const curated=VERIFIED_BUSINESS_CONTACTS.find(x=>x.id===p.id&&['name','category','address'].every(k=>bookingIdentity(x[k])===bookingIdentity(p[k])));
  if(curated)out.push(...curated.channels.filter(c=>labels[c.kind]&&validBookingContact(c)));
  if(p.category==='hospital'&&/닥터펫|dr pet/.test(norm(p.name))&&/23 duong nguyen van linh|23 nguyen van linh/.test(norm(p.address))){
   // Published branch contact: https://chamsocthucung.vn/en/dichvu/benh-vien-thu-y-dr-pet-quan-7-tp-hcm/
   out.push(phone('+84 907 777 582'),{kind:'facebook',url:'https://www.facebook.com/BenhvienDr.Pet'});
  }
  official=official||window.MichelinDirectory?.officialForMember(p);
  out.push(phone(raw.international_phone_number||raw.formatted_phone_number),phone(official?.phone),classify(raw.website),classify(official?.website));
  const unique=new Map();for(const item of out.filter(Boolean)){const key=item.kind==='phone'?item.url:item.kind;if(!unique.has(key))unique.set(key,item);}
  return [...unique.values()].sort((a,b)=>Object.keys(labels).indexOf(a.kind)-Object.keys(labels).indexOf(b.kind));
 }
 function content(p,raw,official,done){
  const rows=channels(p,raw,official);
  return '<div class="contactHead"><strong>연락처</strong>'+(raw?.international_phone_number||raw?.website?'<small>공개 Google 업체 정보 포함</small>':'')+'</div>'+
   (rows.length?'<div class="contactLinks">'+rows.map(c=>'<a class="contactLink contact-'+c.kind+'" href="'+esc(c.url)+'" '+(c.kind==='phone'?'':'target="_blank" rel="noopener noreferrer"')+'><span>'+labels[c.kind]+'</span>'+(c.kind==='phone'?'<strong>'+esc(c.display||c.url.slice(4))+'</strong>':'<span aria-hidden="true">↗</span>')+'</a>').join('')+'</div>':'<p class="contactEmpty">'+(done?'확인된 공개 연락처가 없습니다.':'공개 연락처 확인 중…')+'</p>');
 }
 function html(p,raw,official,done=false){return '<section class="businessContacts" id="businessContactSlot" data-place-id="'+esc(identity(p))+'">'+content(p,raw,official,done)+'</section>';}
 function refresh(p,raw){const slot=document.getElementById('businessContactSlot');if(slot?.dataset.placeId===identity(p)&&String(state.selected)===String(p.id))slot.innerHTML=content(p,raw,null,true);}
 window.BusinessContacts={html,refresh,channels};
})();
