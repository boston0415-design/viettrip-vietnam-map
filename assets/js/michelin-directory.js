/* Michelin Guide directory: verified official addresses, existing map search, no database mutations. */
(()=>{
'use strict';
const cityNames={hcmc:'호치민',hanoi:'하노이',danang:'다낭'};
const tierNames={star:'미쉐린 1스타',bib:'빕 구르망',selected:'미쉐린 셀렉티드'};
const cuisineNames={'Vietnamese':'베트남 요리','Vietnamese Contemporary':'현대 베트남 요리','Noodles':'면 요리','Innovative':'창의적 요리','International':'세계 요리','French':'프랑스 요리','Japanese':'일식','Chinese':'중식','Seafood':'해산물','Street Food':'길거리 음식','Vegetarian':'채식','Contemporary':'현대 요리','Asian':'아시아 요리','Sushi':'스시','European':'유럽 요리','Italian':'이탈리아 요리','Modern Cuisine':'모던 요리','Steakhouse':'스테이크','Thai':'태국 요리','Korean':'한식','Cantonese':'광둥 요리','Mediterranean Cuisine':'지중해 요리','Latin American':'중남미 요리','Fish and Seafood':'생선·해산물','Asian Contemporary':'현대 아시아 요리','European Contemporary':'현대 유럽 요리','French Contemporary':'현대 프랑스 요리','British Contemporary':'현대 영국 요리','Teppanyaki':'철판 요리','Korean Contemporary':'현대 한식','Fusion':'퓨전 요리','Indian':'인도 요리','Rice Dishes':'쌀 요리','Small eats':'간단한 음식','Italian Contemporary':'현대 이탈리아 요리'};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
const byId=id=>document.getElementById(id);
function make(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
function button(label,cls){const b=make('button',cls,label);b.type='button';return b;}
function select(label,options){const s=make('select');s.setAttribute('aria-label',label);for(const [value,text] of options){const o=make('option','',text);o.value=value;s.append(o);}return s;}
const dialog=make('dialog');dialog.id='michelinDirectory';dialog.setAttribute('aria-labelledby','michelinTitle');dialog.setAttribute('data-no-sheet-resize','');
const header=make('div','micHeader'),title=make('h2','','미쉐린 맛집');title.id='michelinTitle';
const close=button('×','micClose');close.setAttribute('aria-label','미쉐린 목록 닫기');close.onclick=()=>dialog.close();
const top=make('div','micTitle micToolbar');const filterToggle=button('필터 보기','micFilterToggle');filterToggle.hidden=true;filterToggle.setAttribute('aria-controls','michelinFilters');filterToggle.setAttribute('aria-expanded','true');const mapToggle=button('지도 보기','micViewMap');mapToggle.setAttribute('aria-label','미쉐린 업소 지도 보기');mapToggle.disabled=true;const toolbarActions=make('div','micToolbarActions');toolbarActions.append(mapToggle,filterToggle,close);top.append(title,toolbarActions);header.id='michelinFilters';
const intro=make('p','micIntro','2026 미쉐린 가이드 · 12.19 확인');
const filters=make('div','micFilters');
const cityKeys=['all',...Object.keys(cityNames)];
let selectedCity='all';
const cityTabs=make('div','micCityTabs');cityTabs.setAttribute('role','group');cityTabs.setAttribute('aria-label','지역별 미쉐린 맛집');
const cityButtons=new Map();
for(const key of cityKeys){const b=button(cityNames[key]||'전체','micCityButton');b.dataset.cityKey=key;b.setAttribute('aria-pressed',String(key===selectedCity));b.onclick=()=>{selectedCity=key;render();};cityButtons.set(key,b);cityTabs.append(b);}
const nameOrder=new Intl.Collator('vi',{sensitivity:'base',numeric:true});
const tier=select('미쉐린 선정 등급',[['all','전체 등급'],...Object.entries(tierNames),['green','그린 스타']]);
const cuisine=select('요리 종류',[['all','전체 요리']]);
const query=make('input');query.type='search';query.placeholder='업소명·주소·요리 검색';query.setAttribute('aria-label','미쉐린 맛집 검색');
filters.append(tier,cuisine,query);const status=make('div','micStatus');status.setAttribute('role','status');
header.append(intro,cityTabs,filters,status);
const grid=make('div','micGrid'),content=make('div','micContent');content.append(header,grid);
const footer=make('footer','micFooter');const official=make('a','','미쉐린 공식 가이드 ↗');official.href='https://guide.michelin.com/en/vn/restaurants';official.target='_blank';official.rel='noopener noreferrer';footer.append('₫ 표시는 가이드 가격대이며 실제 메뉴 가격과 다를 수 있습니다. ',official);content.append(footer);dialog.append(top,content);document.body.append(dialog);
// Keep the title/close button accessible; the filter rows follow the list's scroll direction.
let lastScroll=0,scrollDirection=0,scrollDistance=0;
function measureFilters(){header.style.setProperty('--mic-filter-height',Math.ceil(header.getBoundingClientRect().height)+'px');}
function collapseFilters(collapsed){header.dataset.collapsed=String(collapsed);filterToggle.hidden=!collapsed;filterToggle.setAttribute('aria-expanded',String(!collapsed));}
function resetFilters(){collapseFilters(false);lastScroll=0;scrollDirection=0;scrollDistance=0;content.scrollTop=0;measureFilters();}
filterToggle.onclick=()=>{collapseFilters(false);scrollDistance=0;scrollDirection=0;lastScroll=content.scrollTop;};
header.addEventListener('focusin',()=>{collapseFilters(false);scrollDistance=0;});
content.addEventListener('scroll',()=>{
 const current=Math.max(0,content.scrollTop),delta=current-lastScroll;lastScroll=current;
 if(current<=4){collapseFilters(false);scrollDirection=0;scrollDistance=0;return;}
 if(Math.abs(delta)<1)return;
 const direction=Math.sign(delta);if(direction!==scrollDirection){scrollDirection=direction;scrollDistance=0;}scrollDistance+=Math.abs(delta);
 if(scrollDistance>=8){if(direction<0)collapseFilters(false);else if(current>12)collapseFilters(true);scrollDistance=0;}
},{passive:true});
if(window.ResizeObserver)new ResizeObserver(measureFilters).observe(header);
window.addEventListener('resize',measureFilters);
let data=null,inFlight=null;const memberIndex=new Map();
const cityOrder=Object.keys(cityNames),tierOrder=Object.keys(tierNames);
const cuisineGroups=[['베트남·아시아',['Vietnamese','Vietnamese Contemporary','Asian','Asian Contemporary','Chinese','Cantonese','Japanese','Sushi','Teppanyaki','Korean','Korean Contemporary','Thai','Indian']],['유럽·미주',['French','French Contemporary','Italian','Italian Contemporary','European','European Contemporary','British Contemporary','Mediterranean Cuisine','Latin American']],['메뉴·조리 방식',['Noodles','Rice Dishes','Seafood','Fish and Seafood','Steakhouse','Street Food','Small eats','Vegetarian']],['현대·세계 요리',['Innovative','International','Fusion','Contemporary','Modern Cuisine']]];
function populateCuisines(){const available=new Set(data.restaurants.map(p=>p.cuisine)),used=new Set();cuisine.replaceChildren(new Option('전체 요리','all'));for(const [label,values] of cuisineGroups){const group=make('optgroup');group.label=label;for(const key of values.filter(k=>available.has(k))){group.append(new Option(cuisineNames[key]||key,key));used.add(key);}if(group.children.length)cuisine.append(group);}for(const key of [...available].filter(k=>!used.has(k)).sort())cuisine.append(new Option(cuisineNames[key]||key,key));}
function badgeHtml(id){const p=memberIndex.get(String(id));if(!p||!tierNames[p.tier])return '';return '<span class="badge micMemberBadge micMember-'+p.tier+'">'+tierNames[p.tier]+'</span>'+(p.green?'<span class="badge micMemberBadge micMember-green">그린 스타</span>':'');}
function markRenderedMembers(){for(const card of document.querySelectorAll('#list .card[data-id]')){const badges=card.querySelector('.badges');if(badges&&!badges.querySelector('.micMemberBadge'))badges.insertAdjacentHTML('afterbegin',badgeHtml(card.dataset.id));}const detail=byId('detail');if(detail?.classList.contains('show')&&typeof state!=='undefined'&&state.selected){const badges=detail.querySelector('.badges');if(badges&&!badges.querySelector('.micMemberBadge'))badges.insertAdjacentHTML('afterbegin',badgeHtml(state.selected));}}
function verifiedPhoto(photo){
 try{const u=new URL(photo?.url),s=new URL(photo?.sourceUrl);return u.protocol==='https:'&&s.protocol==='https:'&&["admin.vov.gov.vn","ak-d.tripcdn.com","api.upstairssgn.com","api.xtremefoodies.com","attachment.momocdn.net","autourasia.it","axwwgrkdco.cloudimg.io","blog.kakaocdn.net","cafefcdn.com","cdn-i.vtcnews.vn","cdn.eva.vn","cdn.pastaxi-manager.onepas.vn","cdn.tuoitre.vn","cdn.xanhsm.com","cdnv2.tgdd.vn","channel.mediacdn.vn","checkinvietnam.vtc.vn","cpsgygezfa.cloudimg.io","d1u7goitqk7klj.cloudfront.net","d3h1lg3ksw6i6b.cloudfront.net","down-vn.img.susercontent.com","dulichvietnam.com.vn","dynamic-media-cdn.tripadvisor.com","epicurevietnam.com","foodle.pro","hotel84.com","image.vietnamnews.vn","images.happycow.net","images.squarespace-cdn.com","images2.thanhnien.vn","img-us.didaudo.net","img.tripi.vn","img.vietcetera.com","kenh14cdn.com","ktmt.vnmediacdn.com","manmoi.vn","media.mia.vn","media.phunumoi.net.vn","media.triple.guide","media.urbanistnetwork.com","pasgo.vn","prod-pics.guide.michelin.com","product.hstatic.net","s3.ap-southeast-1.amazonaws.com","sohanews.sohacdn.com","static.danhsach.vn","static.vinwonders.com","static.wixstatic.com","teavanilla.com","tluxe-aws.hmgcdn.com","www.tastingtable.com","www.vespaagogo.com","www.vietnamairlines.com"].includes(u.hostname)&&["amthucbinhxuyen.com","autourasia.it","cafef.vn","checkinvietnam.vtc.vn","danhsach.vn","dulichvietnam.com.vn","epicurevietnam.com","eva.vn","foodle.pro","guide.michelin.com","hotel84.com","in.trip.com","kenh14.vn","kinhtemoitruong.vn","manmoi.vn","menuqr.vn","mia.vn","mytour.vn","pasgo.vn","pato.com.vn","phunumoi.net.vn","rightthing-rightnow.tistory.com","saigoneer.com","soha.vn","teavanilla.com","thanhnien.vn","triple.guide","tuoitre.vn","upstairssgn.com","vespaagogo.com","vietcetera.com","vietnamnews.vn","vinwonders.com","vov.gov.vn","vtcnews.vn","www.bachhoaxanh.com","www.elginsgn.com","www.foody.vn","www.happycow.net","www.hcm-cityguide.com","www.momo.vn","www.okra.asia","www.pendulummag.com","www.tastingtable.com","www.travelerluxe.com","www.tripadvisor.com","www.tubudd.com","www.viamichelin.fr","www.vietnamairlines.com","www.xanhsm.com","www.xtremefoodies.com"].includes(s.hostname)&&photo.source;}catch{return false;}
}
function photoStrip(p){
 const strip=make('div','micPhotoStrip');
 const options=[['venue','매장 사진'],['food','대표 음식 사진']];
 const hasPhoto=options.some(([key])=>verifiedPhoto(p.photos?.[key]));
 if(!hasPhoto){strip.classList.add('micNoPhotos');strip.textContent='매장·음식 사진 확인 중';return strip;}
 for(const [key,label] of options){
  const figure=make('figure','micPhoto'),photo=p.photos?.[key];
  const shown=verifiedPhoto(photo);
  const caption=make('figcaption','micPhotoCaption',key==='food'&&shown&&!/^(Main dish|Signature dish|Dish|Food)$/.test(photo.kind)?'음식 사진':label);
  if(shown){
   const source=make('a','micPhotoLink');source.href=photo.sourceUrl;source.target='_blank';source.rel='noopener noreferrer';source.setAttribute('aria-label',p.name+' '+caption.textContent+' 출처: '+photo.source);
   const img=make('img','micPhotoImg');img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.width=500;img.height=500;img.alt=p.name+' '+caption.textContent;
   const fallback=()=>{const missing=make('div','micPhotoMissing','사진을 불러올 수 없음');source.replaceWith(missing);};
   img.addEventListener('error',fallback,{once:true});source.append(img);figure.append(source);img.src=photo.url;
   const credit=make('a','micPhotoCredit',photo.source);credit.href=photo.sourceUrl;credit.target='_blank';credit.rel='noopener noreferrer';caption.append(credit);
  }else{figure.append(make('div','micPhotoMissing','사진 확인 중'));}
  figure.append(caption);strip.append(figure);
 }
 return strip;
}
function matching(){if(!data)return [];const q=norm(query.value).trim().split(/\s+/).filter(Boolean);return data.restaurants.filter(p=>(selectedCity==='all'||selectedCity===p.city)&&(tier.value==='all'||(tier.value==='green'?p.green:tier.value===p.tier))&&(cuisine.value==='all'||cuisine.value===p.cuisine)&&q.every(word=>norm([p.name,p.address,p.cuisine,cuisineNames[p.cuisine],cityNames[p.city]].join(' ')).includes(word)));}
mapToggle.onclick=()=>{if(!data||!window.TravelQuick?.selectMichelinMap)return;const ids=(tier.value!=='all'||cuisine.value!=='all'||query.value.trim())?matching().map(p=>p.id):null;dialog.close();window.TravelQuick.selectMichelinMap({city:selectedCity,ids});};
function render(){
 if(!data)return;
 const filtered=matching();mapToggle.disabled=!filtered.length;
 for(const [key,b] of cityButtons){const count=key==='all'?data.restaurants.length:data.restaurants.filter(p=>p.city===key).length;b.textContent=(cityNames[key]||'전체')+' '+count;b.setAttribute('aria-pressed',String(key===selectedCity));}
 status.textContent=(cityNames[selectedCity]||'전체')+' '+filtered.length+'곳 · 미쉐린 스타 우선';
 grid.replaceChildren();
 for(const cityKey of cityOrder){
  const cityRows=filtered.filter(p=>p.city===cityKey);
  if(!cityRows.length)continue;
  const citySection=make('section','micCitySection'),cityHeading=make('h3','micCityTitle',cityNames[cityKey]);
  cityHeading.append(make('span','micSectionCount',cityRows.length+'곳'));citySection.append(cityHeading);
  for(const tierKey of tierOrder){
   const rows=cityRows.filter(p=>p.tier===tierKey).sort((a,b)=>nameOrder.compare(a.name,b.name)||a.id.localeCompare(b.id));
   if(!rows.length)continue;
   const group=make('section','micTierSection'),subHeading=make('h4','micTierTitle micTier-'+tierKey,tierNames[tierKey]);
   subHeading.append(make('span','micSectionCount',rows.length+'곳'));group.append(subHeading);
   const cards=make('div','micCardGrid');
   for(const p of rows){
   const card=make('article','micCard'),badges=make('div','micBadges');
   badges.append(make('span','micBadge mic-'+p.tier,tierNames[p.tier]||p.tier));
   if(p.green)badges.append(make('span','micBadge mic-green','그린 스타'));
   const name=make('h5','micCardName'),nameButton=button(p.name,'micNameButton');nameButton.onclick=()=>showOnMap(p);nameButton.setAttribute('aria-label',p.name+' 상세 보기');name.append(nameButton);
   const meta=make('div','micMeta',[cityNames[p.city],cuisineNames[p.cuisine]||p.cuisine,'₫'.repeat(p.cost)].filter(Boolean).join(' · '));
   const address=make('p','micAddress',p.address);
   const actions=make('div','micActions');
   const map=button('지도에서 보기','micMap');map.onclick=()=>showOnMap(p);
   const link=make('a','micOfficial','공식 가이드 ↗');link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';
   const share=button('링크 복사','micShare');share.setAttribute('aria-label',p.name+' 공유 링크 복사');share.onclick=async()=>{const url=window.MapSharing?.michelinUrl(p.id);const ok=await window.MapSharing?.copyUrl(url,dialog);share.textContent=ok?'복사됨 ✓':'복사 실패';setTimeout(()=>{share.textContent='링크 복사';},2000);};
   // The reservation action belongs on the directory card itself, not only
   // in the map detail. Existing verified member links take precedence.
   const member=p.memberId&&typeof db==='function'?db().places?.find(x=>x.id===p.memberId):null;
   const reservation=(member&&typeof bookingLinkHtml==='function'?bookingLinkHtml(member):'')||(typeof michelinBookingLinkHtml==='function'?michelinBookingLinkHtml(p):'');
   actions.append(map);
   if(reservation){actions.insertAdjacentHTML('beforeend',reservation);actions.classList.add('hasBooking');}
   actions.append(share);
   // The guide is already the reservation-check target for unverified venues.
   if(!actions.querySelector('[data-booking-mode="guide"]'))actions.append(link);
   card.append(badges,name,photoStrip(p),meta,address,actions);
   card.addEventListener('click',event=>{
    if(event.defaultPrevented||event.target.closest('a,button,input,select,textarea,summary'))return;
    const selection=document.getSelection();
    if(selection?.rangeCount&&!selection.isCollapsed&&selection.getRangeAt(0).intersectsNode(card))return;
    showOnMap(p);
   });
   cards.append(card);
   }
   group.append(cards);citySection.append(group);
  }
  grid.append(citySection);
 }
 if(!filtered.length)grid.append(make('p','micEmpty','조건에 맞는 업소가 없습니다.'));
 resetFilters();
}
async function getData(){
 if(data)return data;
 if(!inFlight)inFlight=fetch('./assets/data/michelin-vietnam-2026.json?v=20261220-detailinfo1').then(r=>{if(!r.ok)throw Error('data');return r.json()}).then(v=>{if(!Array.isArray(v.restaurants))throw Error('data');data=v;for(const p of v.restaurants)if(p.memberId)memberIndex.set(String(p.memberId),p);populateCuisines();markRenderedMembers();if(typeof state!=='undefined'&&state.selected&&byId('detail')?.classList.contains('show')&&typeof renderDetail==='function'&&officialForMember(db().places.find(p=>p.id===state.selected)||{}))renderDetail();for(const b of document.querySelectorAll('.micEntryCount'))b.textContent=v.restaurants.length+'곳';return data;}).finally(()=>{inFlight=null});
 return inFlight;
}
let selectionRevision=0;
async function open(id='all',{preserve=false}={}){
 ++selectionRevision;
 const main=byId('mapMainMenu');if(main?.open)main.close();
 if(!dialog.open)dialog.showModal();
 resetFilters();
 status.textContent='공식 선정 목록을 불러오는 중…';grid.replaceChildren();
 try{
   await getData();
   selectedCity=cityKeys.includes(id)?id:'all';if(!preserve){tier.value='all';cuisine.value='all';query.value='';}
   if(!cityKeys.includes(id)){const p=data.restaurants.find(x=>x.id===id);if(p){selectedCity=p.city;query.value=p.name;}}
   render();
 }catch{status.textContent='목록을 가져오지 못했습니다.';const retry=button('다시 시도','micMap');retry.onclick=()=>open(id);grid.replaceChildren(retry);}
}
async function showOnMap(p,back){
 const revision=++selectionRevision;
 // Map pins and quick rows can be opened before the directory has ever
 // been rendered. Only return to it when that was the origin of the tap.
 if(dialog.open){
  const top=content.scrollTop;
  dialog.close();
  back=()=>{if(!dialog.open)dialog.showModal();content.scrollTop=top;};
 }
 const pending=typeof sharedBootstrapPromise!=='undefined'?sharedBootstrapPromise:null;
 // Independent guide entries can display immediately while membership data loads.
 if(p.memberId&&pending&&typeof db==='function'&&!db().places?.some(x=>x.id===p.memberId))await Promise.resolve(pending).catch(()=>{});
 if(revision!==selectionRevision)return;
 if(p.memberId&&typeof db==='function'&&db().places?.some(x=>x.id===p.memberId)){
  if(!state.map)await Promise.resolve(loadGoogle()).catch(()=>{});
  if(revision===selectionRevision)await window.PlaceSearch.openMember(p.memberId);
  return;
 }
 // The directory already identifies the venue: never fill/focus the search input,
 // never require the same venue to be selected again.
 await window.PlaceSearch.openMichelin({...p,cuisineLabel:cuisineNames[p.cuisine]||p.cuisine,tierLabel:tierNames[p.tier],cityLabel:cityNames[p.city]},back);
}

for(const field of [tier,cuisine,query])field.addEventListener(field===query?'input':'change',render);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function entry(id,cls){
 const b=button('',cls);b.id=id;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls',dialog.id);
 const icon=make('span','micEntryIcon','✦');icon.setAttribute('aria-hidden','true');
 const label=make('span','micEntryLabel','미쉐린 맛집'),count=make('span','micEntryCount',(data?.restaurants.length||189)+'곳');
 b.append(icon,label,count);b.onclick=e=>{e.stopPropagation();if(window.TravelQuick)window.TravelQuick.selectMichelin();else open();};return b;
}
function addEntries(){
 const menu=document.querySelector('#mapMainMenu [data-menu-section="discover"]')||document.querySelector('#mapMainMenu .cleanMenuContent');
 if(menu&&!byId('michelinOpenMenu')){const b=entry('michelinOpenMenu','micMenuEntry');const h=menu.querySelector('h3');if(h)h.after(b);else menu.prepend(b);}
 const list=document.querySelector('#businessSide > .browseQuickFilters');
 if(list&&!byId('michelinOpenList'))list.append(entry('michelinOpenList','micListEntry'));
 const map=byId('mapQuickFilters');
 if(map&&!byId('michelinOpenMap')){const b=entry('michelinOpenMap','micMapEntry');const menu=byId('mapNearbyMenu');if(menu)menu.before(b);else map.append(b);}
}
// Registered matches retain the same detail screen and member functions.
const matchedMembers=new Map();
function rememberMember(feature,official){
 if(feature?.id&&feature.category==='restaurant'&&official?.id)matchedMembers.set(String(feature.id),{name:feature.name,address:feature.address,official});
}
function officialForMember(feature){
 if(feature?.category!=='restaurant'||!feature.id)return null;
 const verified=matchedMembers.get(String(feature.id));
 if(verified&&verified.name===feature.name&&verified.address===feature.address)return verified.official;
 const p=memberIndex.get(String(feature.id));
 if(!p)return null;
 // Existing curated member IDs are branch-specific. A renamed/reused ID must
 // still have the guide's street number and street before inheriting its route.
 const canonical=value=>norm(value).replace(/[^a-z0-9/]+/g,' ').trim().replace(/\b(?:cong truong|square)\b/g,'').replace(/\s+/g,' ').trim();
 const addr=canonical(feature.address);
 const street=String(p.address||'').split(',').map(canonical).map(v=>v.replace(/\b(street|road|ward|district|floor)\b/g,'').trim()).find(v=>/^\d+[a-z]?(?:\/\d+)?\s+[a-z]/.test(v));
 if(!street)return null;
 const match=street.match(/^(\d+)([a-z]?)(?:\s+)(.+)$/);
 if(!match)return null;
 const [,number,suffix,words]=match,actual=addr.split(' ');
 const first=actual.findIndex(v=>v===number+suffix||(!suffix&&/^\d+[a-z]$/.test(v)&&v.slice(0,-1)===number));
 return first>=0&&actual.slice(first+1,first+1+words.split(' ').length).join(' ')===words?p:null;
}
function detailMedia(official){
 if(!official)return null;
 const good=['venue','food'].some(key=>verifiedPhoto(official.photos?.[key]));
 if(!good)return null;
 const section=make('section','micMemberMedia');section.setAttribute('aria-label','미쉐린 사진');
 section.append(photoStrip(official));return section;
}
function detailInfoHtml(official){
 if(!official)return '';
 const tier=tierNames[official.tier]||'미쉐린',cuisine=cuisineNames[official.cuisine]||official.cuisine||'';
 const meta=[tier,cuisine,Number.isInteger(official.cost)?'₫'.repeat(Math.max(0,Math.min(4,official.cost))):''].filter(Boolean).join(' · ');
 return '<section class="officialPlaceIntro"><p class="officialPlaceMeta">'+esc(meta)+'</p>'+
 (official.descriptionKo?'<p>'+esc(official.descriptionKo)+'</p>':'')+
 (official.hoursKo?'<p class="officialPlaceHours"><strong>영업시간</strong> '+esc(official.hoursKo)+'</p>':'')+
 (official.descriptionSource?'<a href="'+esc(official.descriptionSource)+'" target="_blank" rel="noopener noreferrer">공식 홈페이지 ↗</a>':'<a href="'+esc(official.url)+'" target="_blank" rel="noopener noreferrer">미쉐린 가이드 ↗</a>')+'</section>';
}
window.MichelinDirectory={open,badgeHtml,officialForMember,rememberMember,getData,showOnMap,detailMedia,detailInfoHtml};
addEntries();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addEntries,{once:true});
// Small static file; no Google Maps or Places requests. Enables verified member badges.
getData().catch(()=>{});
const initial=new URLSearchParams(location.search).get('michelin');
if(initial){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>open(initial),{once:true});else open(initial);}
})();
