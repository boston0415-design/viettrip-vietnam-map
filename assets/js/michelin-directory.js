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
const top=make('div','micTitle');top.append(title,close);
const intro=make('p','micIntro','2026 미쉐린 가이드 · 베트남 주요 3개 도시 · 2026.12.19 확인');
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
header.append(top,intro,cityTabs,filters,status);
const grid=make('div','micGrid'),content=make('div','micContent');content.append(grid);
const footer=make('footer','micFooter');const official=make('a','','미쉐린 공식 가이드 ↗');official.href='https://guide.michelin.com/en/vn/restaurants';official.target='_blank';official.rel='noopener noreferrer';footer.append('₫ 표시는 가이드 가격대이며 실제 메뉴 가격과 다를 수 있습니다. ',official);dialog.append(header,content,footer);document.body.append(dialog);
let data=null,inFlight=null;const memberIndex=new Map();
const cityOrder=Object.keys(cityNames),tierOrder=Object.keys(tierNames);
const cuisineGroups=[['베트남·아시아',['Vietnamese','Vietnamese Contemporary','Asian','Asian Contemporary','Chinese','Cantonese','Japanese','Sushi','Teppanyaki','Korean','Korean Contemporary','Thai','Indian']],['유럽·미주',['French','French Contemporary','Italian','Italian Contemporary','European','European Contemporary','British Contemporary','Mediterranean Cuisine','Latin American']],['메뉴·조리 방식',['Noodles','Rice Dishes','Seafood','Fish and Seafood','Steakhouse','Street Food','Small eats','Vegetarian']],['현대·세계 요리',['Innovative','International','Fusion','Contemporary','Modern Cuisine']]];
function populateCuisines(){const available=new Set(data.restaurants.map(p=>p.cuisine)),used=new Set();cuisine.replaceChildren(new Option('전체 요리','all'));for(const [label,values] of cuisineGroups){const group=make('optgroup');group.label=label;for(const key of values.filter(k=>available.has(k))){group.append(new Option(cuisineNames[key]||key,key));used.add(key);}if(group.children.length)cuisine.append(group);}for(const key of [...available].filter(k=>!used.has(k)).sort())cuisine.append(new Option(cuisineNames[key]||key,key));}
function badgeHtml(id){const p=memberIndex.get(String(id));if(!p||!tierNames[p.tier])return '';return '<span class="badge micMemberBadge micMember-'+p.tier+'">'+tierNames[p.tier]+'</span>'+(p.green?'<span class="badge micMemberBadge micMember-green">그린 스타</span>':'');}
function markRenderedMembers(){for(const card of document.querySelectorAll('#list .card[data-id]')){const badges=card.querySelector('.badges');if(badges&&!badges.querySelector('.micMemberBadge'))badges.insertAdjacentHTML('afterbegin',badgeHtml(card.dataset.id));}const detail=byId('detail');if(detail?.classList.contains('show')&&typeof state!=='undefined'&&state.selected){const badges=detail.querySelector('.badges');if(badges&&!badges.querySelector('.micMemberBadge'))badges.insertAdjacentHTML('afterbegin',badgeHtml(state.selected));}}
function render(){
 if(!data)return;
 const q=norm(query.value).trim().split(/\s+/).filter(Boolean);
 const filtered=data.restaurants.filter(p=>(selectedCity==='all'||selectedCity===p.city)&&(tier.value==='all'||(tier.value==='green'?p.green:tier.value===p.tier))&&(cuisine.value==='all'||cuisine.value===p.cuisine)&&q.every(word=>norm([p.name,p.address,p.cuisine,cuisineNames[p.cuisine],cityNames[p.city]].join(' ')).includes(word)));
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
   const name=make('h5','micCardName',p.name);
   const meta=make('div','micMeta',[cityNames[p.city],cuisineNames[p.cuisine]||p.cuisine,'₫'.repeat(p.cost)].filter(Boolean).join(' · '));
   const address=make('p','micAddress',p.address);
   const actions=make('div','micActions');
   const map=button(p.memberId?'지도에서 보기':'지도에서 찾기','micMap');map.onclick=()=>showOnMap(p);
   const link=make('a','micOfficial','공식 가이드 ↗');link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';
   const share=button('링크 복사','micShare');share.setAttribute('aria-label',p.name+' 공유 링크 복사');share.onclick=async()=>{const url=window.MapSharing?.michelinUrl(p.id);const ok=await window.MapSharing?.copyUrl(url,dialog);share.textContent=ok?'복사됨 ✓':'복사 실패';setTimeout(()=>{share.textContent='링크 복사';},2000);};
   actions.append(map,share,link);card.append(badges,name,meta,address,actions);cards.append(card);
   }
   group.append(cards);citySection.append(group);
  }
  grid.append(citySection);
 }
 if(!filtered.length)grid.append(make('p','micEmpty','조건에 맞는 업소가 없습니다.'));
 content.scrollTop=0;
}
async function getData(){
 if(data)return data;
 if(!inFlight)inFlight=fetch('./assets/data/michelin-vietnam-2026.json?v=20261219-1').then(r=>{if(!r.ok)throw Error('data');return r.json()}).then(v=>{if(!Array.isArray(v.restaurants))throw Error('data');data=v;for(const p of v.restaurants)if(p.memberId)memberIndex.set(String(p.memberId),p);populateCuisines();markRenderedMembers();for(const b of document.querySelectorAll('.micEntryCount'))b.textContent=v.restaurants.length+'곳';return data;}).finally(()=>{inFlight=null});
 return inFlight;
}
async function open(id='all'){
 const main=byId('mapMainMenu');if(main?.open)main.close();
 if(!dialog.open)dialog.showModal();
 status.textContent='공식 선정 목록을 불러오는 중…';grid.replaceChildren();
 try{
   await getData();
   selectedCity=cityKeys.includes(id)?id:'all';tier.value='all';cuisine.value='all';query.value='';
   if(!cityKeys.includes(id)){const p=data.restaurants.find(x=>x.id===id);if(p){selectedCity=p.city;query.value=p.name;}}
   render();
 }catch{status.textContent='목록을 가져오지 못했습니다.';const retry=button('다시 시도','micMap');retry.onclick=()=>open(id);grid.replaceChildren(retry);}
}
async function showOnMap(p){
 dialog.close();
 const input=byId('searchInput');
 if(!input)return;
 try{
   const pending=typeof sharedBootstrapPromise!=='undefined'?sharedBootstrapPromise:null;
   await Promise.allSettled([loadGoogle(),pending||Promise.resolve()]);
   if(p.memberId&&typeof db==='function'&&db().places?.some(x=>x.id===p.memberId)){await window.PlaceSearch.openMember(p.memberId);return;}
   if(typeof switchCity==='function')switchCity(p.city);
   window.PlaceSearch?.dismiss();
   input.value=(p.name+', '+p.address).slice(0,200);
   input.dispatchEvent(new Event('input',{bubbles:true}));
   input.focus();
   await window.PlaceSearch?.submit();
 }catch{input.value=(p.name+', '+p.address).slice(0,200);input.focus();}
}
for(const field of [tier,cuisine,query])field.addEventListener(field===query?'input':'change',render);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function entry(id,cls){
 const b=button('',cls);b.id=id;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls',dialog.id);
 const icon=make('span','micEntryIcon','✦');icon.setAttribute('aria-hidden','true');
 const label=make('span','micEntryLabel','미쉐린 맛집'),count=make('span','micEntryCount',(data?.restaurants.length||189)+'곳');
 b.append(icon,label,count);b.onclick=e=>{e.stopPropagation();open();};return b;
}
function addEntries(){
 const menu=document.querySelector('#mapMainMenu [data-menu-section="discover"]')||document.querySelector('#mapMainMenu .cleanMenuContent');
 if(menu&&!byId('michelinOpenMenu')){const b=entry('michelinOpenMenu','micMenuEntry');const h=menu.querySelector('h3');if(h)h.after(b);else menu.prepend(b);}
 const list=document.querySelector('#businessSide > .browseQuickFilters');
 if(list&&!byId('michelinOpenList'))list.append(entry('michelinOpenList','micListEntry'));
 const map=byId('mapQuickFilters');
 if(map&&!byId('michelinOpenMap')){const b=entry('michelinOpenMap','micMapEntry');const menu=byId('mapNearbyMenu');if(menu)menu.before(b);else map.append(b);}
}
window.MichelinDirectory={open,badgeHtml};
addEntries();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addEntries,{once:true});
// Small static file; no Google Maps or Places requests. Enables verified member badges.
getData().catch(()=>{});
const initial=new URLSearchParams(location.search).get('michelin');
if(initial){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>open(initial),{once:true});else open(initial);}
})();
