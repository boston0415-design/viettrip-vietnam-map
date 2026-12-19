/* Michelin Guide directory: verified official addresses, existing map search, no database mutations. */
(()=>{
'use strict';
const cityNames={hcmc:'호치민',hanoi:'하노이',danang:'다낭'};
const tierNames={star:'미쉐린 1스타',bib:'빕 구르망',selected:'미쉐린 셀렉티드'};
const cuisineNames={'Vietnamese':'베트남 요리','Vietnamese Contemporary':'현대 베트남 요리','Noodles':'면 요리','Innovative':'창의적 요리','International':'세계 요리','French':'프랑스 요리','Japanese':'일식','Chinese':'중식','Seafood':'해산물','Street Food':'길거리 음식','Vegetarian':'채식','Contemporary':'현대 요리','Asian':'아시아 요리','Sushi':'스시','European':'유럽 요리','Italian':'이탈리아 요리','Modern Cuisine':'모던 요리','Steakhouse':'스테이크','Thai':'태국 요리','Korean':'한식'};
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
const tierOrder=['star','bib','selected'];
const nameOrder=new Intl.Collator('vi',{sensitivity:'base',numeric:true});
const tier=select('미쉐린 선정 등급',[['all','전체 등급'],...Object.entries(tierNames),['green','그린 스타']]);
const query=make('input');query.type='search';query.placeholder='업소명·주소·요리 검색';query.setAttribute('aria-label','미쉐린 맛집 검색');
filters.append(tier,query);const status=make('div','micStatus');status.setAttribute('role','status');
header.append(top,intro,cityTabs,filters,status);
const grid=make('div','micGrid'),content=make('div','micContent');content.append(grid);
const footer=make('footer','micFooter');const official=make('a','','미쉐린 공식 가이드 ↗');official.href='https://guide.michelin.com/en/vn/restaurants';official.target='_blank';official.rel='noopener noreferrer';footer.append('₫ 표시는 가이드 가격대이며 실제 메뉴 가격과 다를 수 있습니다. ',official);dialog.append(header,content,footer);document.body.append(dialog);
let data=null,inFlight=null;
function render(){
 if(!data)return;
 const q=norm(query.value).trim().split(/\s+/).filter(Boolean);
 const filtered=data.restaurants.filter(p=>(selectedCity==='all'||selectedCity===p.city)&&(tier.value==='all'||(tier.value==='green'?p.green:tier.value===p.tier))&&q.every(word=>norm([p.name,p.address,p.cuisine,cuisineNames[p.cuisine],cityNames[p.city]].join(' ')).includes(word)));
 for(const [key,b] of cityButtons){const count=key==='all'?data.restaurants.length:data.restaurants.filter(p=>p.city===key).length;b.textContent=(cityNames[key]||'전체')+' '+count;b.setAttribute('aria-pressed',String(key===selectedCity));}
 status.textContent=(cityNames[selectedCity]||'전체')+' '+filtered.length+'곳 · 미쉐린 스타 우선';
 grid.replaceChildren();
 for(const key of Object.keys(cityNames)){
   const regional=filtered.filter(p=>p.city===key);
   if(!regional.length)continue;
   if(selectedCity==='all')grid.append(make('h3','micRegionHeading',cityNames[key]+' '+regional.length+'곳'));
   for(const level of tierOrder){
     const group=regional.filter(p=>p.tier===level).sort((a,b)=>nameOrder.compare(a.name,b.name)||a.id.localeCompare(b.id));
     if(!group.length)continue;
     grid.append(make('h4','micTierHeading',tierNames[level]+' · '+group.length+'곳'));
     for(const p of group){
   const card=make('article','micCard'),badges=make('div','micBadges');
   badges.append(make('span','micBadge mic-'+p.tier,tierNames[p.tier]||p.tier));
   if(p.green)badges.append(make('span','micBadge mic-green','그린 스타'));
   const name=make('h3','',p.name);
   const meta=make('div','micMeta',[cityNames[p.city],cuisineNames[p.cuisine]||p.cuisine,'₫'.repeat(p.cost)].filter(Boolean).join(' · '));
   const address=make('p','micAddress',p.address);
   const actions=make('div','micActions');
   const map=button(p.memberId?'지도에서 보기':'지도에서 찾기','micMap');map.onclick=()=>showOnMap(p);
   const link=make('a','micOfficial','공식 가이드 ↗');link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';
   actions.append(map,link);card.append(badges,name,meta,address,actions);grid.append(card);
     }
   }
 }
 if(!filtered.length)grid.append(make('p','micEmpty','조건에 맞는 업소가 없습니다.'));
 content.scrollTop=0;
}
async function getData(){
 if(data)return data;
 if(!inFlight)inFlight=fetch('./assets/data/michelin-vietnam-2026.json?v=20261219-1').then(r=>{if(!r.ok)throw Error('data');return r.json()}).then(v=>{if(!Array.isArray(v.restaurants))throw Error('data');data=v;return data;}).finally(()=>{inFlight=null});
 return inFlight;
}
async function open(id='all'){
 const main=byId('mapMainMenu');if(main?.open)main.close();
 if(!dialog.open)dialog.showModal();
 status.textContent='공식 선정 목록을 불러오는 중…';grid.replaceChildren();
 try{
   await getData();
   selectedCity=cityKeys.includes(id)?id:'all';tier.value='all';query.value='';
   if(!cityKeys.includes(id)){const p=data.restaurants.find(x=>x.id===id);if(p){selectedCity=p.city;query.value=p.name;} }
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
for(const field of [tier,query])field.addEventListener(field===query?'input':'change',render);
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function addEntries(){
 const menu=document.querySelector('#mapMainMenu .cleanMenuContent');
 if(menu&&!byId('michelinOpenMenu')){const b=button('미쉐린 맛집 189곳','micMenuEntry');b.id='michelinOpenMenu';b.setAttribute('aria-haspopup','dialog');b.onclick=e=>{e.stopPropagation();open();};menu.prepend(b);}
 const list=document.querySelector('.browseListTabs');
 if(list&&!byId('michelinOpenList')){const b=button('미쉐린','micListEntry');b.id='michelinOpenList';b.setAttribute('aria-haspopup','dialog');b.onclick=e=>{e.stopPropagation();open();};list.append(b);}
}
addEntries();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addEntries,{once:true});
const initial=new URLSearchParams(location.search).get('michelin');
if(initial){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>open(initial),{once:true});else open(initial);}
})();
