const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const src=read('assets/js/01-data-storage.js'),render=read('assets/js/03-business-ui.js'),data=JSON.parse(read('assets/data/michelin-vietnam-2026.json'));
(async()=>{
 const matching=data.restaurants.find(p=>p.memberId);
 const dom=new JSDOM('<body class="cleanMap"><div id="mapQuickFilters"><select></select><button id="mapNearbyButton">주변</button><div id="mapNearbyMenu" hidden></div></div><aside id="businessSide"><div class="browseQuickFilters"></div><div id="list"><article class="card" data-id="'+matching.memberId+'"><div class="badges"></div></article></div></aside><dialog id="mapMainMenu"><div class="cleanMenuContent"><section data-menu-section="discover"><h3>맛집·여행</h3></section></div></dialog></body>',{url:'https://fixture.invalid/',runScripts:'outside-only'});
 try{
  const w=dom.window,d=w.document;w.fetch=async()=>({ok:true,json:async()=>data});
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open')};
  w.esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
  // Lexical declarations are scoped inside an eval; evaluate taxonomy and checks together.
  const mapped=w.eval(src.slice(0,src.indexOf('// Google Places types used by registration'))+'\n'+render.slice(render.indexOf('function groupedOptionsHtml('),render.indexOf('function renderCats()'))+'\n({cats:Object.keys(CONFIG.categories),groups:groupedBusinessCategories(),subs:Object.fromEntries(Object.entries(CONFIG.categories).map(([k,v])=>[k,{expected:v.subs,actual:groupedBusinessSubcategories(k).flatMap(g=>g.items.map(x=>x[0]))}])),categoryHtml:businessCategoryOptions("전체 업종"),subHtml:businessSubcategoryOptions("restaurant","전체")})');
  const ids=mapped.groups.flatMap(g=>g.items.map(x=>x[0]));assert.deepEqual([...ids].sort(),[...mapped.cats].sort());
  assert.equal(new Set(ids).size,ids.length);
  for(const {expected,actual} of Object.values(mapped.subs))assert.deepEqual([...actual].sort(),[...expected].sort());
  assert.match(mapped.categoryHtml,/<optgroup label="음식·카페">/);assert.match(mapped.subHtml,/<optgroup label="동아시아">/);
  w.eval(read('assets/js/booking-links.js'));
  w.eval(read('assets/js/michelin-directory.js'));
  await w.MichelinDirectory.open();
  const banh=data.restaurants.find(p=>p.id==='hcmc-banh-xeo-46a');
  const member={id:banh.memberId,name:'Bánh Xèo 46A (반쎄오)',address:'46A Đinh Công Tráng, Tân Định, Hồ Chí Minh',category:'restaurant'};
  assert.equal(w.MichelinDirectory.officialForMember(member).id,banh.id);
  assert(w.bookingLinkHtml(member).includes('tel:+842838241110'));
  assert.equal(w.bookingLinkHtml({...member,address:'47 Đinh Công Tráng, Hồ Chí Minh'}),'','do not route moved member to stale phone');
  const matched={...member,id:'new-verified-member'};w.MichelinDirectory.rememberMember(matched,banh);
  assert(w.bookingLinkHtml(matched).includes('tel:+842838241110'));
  assert.equal(w.bookingLinkHtml({...matched,address:'Wrong address'}),'');
  assert.equal(d.querySelector('#mapQuickFilters #michelinOpenMap').textContent.includes('189곳'),true);
  assert.equal(d.querySelector('#businessSide > .browseQuickFilters #michelinOpenList').textContent.includes('미쉐린'),true);
  assert.equal(d.querySelector('[data-menu-section="discover"] #michelinOpenMenu')!==null,true);
  assert.equal(d.querySelectorAll('.micCard').length,data.restaurants.length);
  assert.equal(d.querySelectorAll('.micActions .bookingButton').length,data.restaurants.length,'all directory cards offer direct booking or contact');
  const coco=[...d.querySelectorAll('.micCard')].find(card=>card.querySelector('.micCardName').textContent==='Coco Dining');
  assert.equal(coco.querySelector('.bookingButton').href,'https://cocosgn.com/reservation/');assert.match(coco.querySelector('.bookingButton').textContent,/예약하기/);assert.equal(coco.querySelector('.bookingButton').target,'_blank');
  const anan=[...d.querySelectorAll('.micCard')].find(card=>card.querySelector('.micCardName').textContent==='Ănăn Saigon');assert.equal(anan.querySelector('.bookingButton').href,'https://anansaigon.com/booking/');
  assert(d.querySelector('.micActions [data-booking-mode="guide"]'));assert(!d.querySelector('.micActions [data-booking-mode="guide"]').parentElement.querySelector('.micOfficial'),'no duplicate guide link');
  const verified=data.restaurants.filter(p=>p.photos?.venue&&p.photos?.food);
  assert.ok(verified.length>=180,'most venues have both verified photo types');assert.ok(data.restaurants.every(p=>p.photos?.venue||p.photos?.food),'every venue has at least one verified photo');
  assert.equal(d.querySelectorAll('.micPhotoImg').length,data.restaurants.reduce((n,p)=>n+Number(!!p.photos?.venue)+Number(!!p.photos?.food),0));
  assert.equal(d.querySelectorAll('.micPhotoStrip').length,data.restaurants.length);
  for(const img of d.querySelectorAll('.micPhotoImg')){
   assert.equal(img.loading,'lazy');assert.ok(img.alt);assert.equal(img.referrerPolicy,'no-referrer');
   assert.ok(img.src.startsWith('https://'));assert.ok(data.restaurants.some(p=>[p.photos?.venue?.url,p.photos?.food?.url].includes(img.getAttribute('src'))));
  }
  const full=[...d.querySelectorAll('.micCard')].find(card=>card.querySelectorAll('.micPhotoImg').length===2);
  assert.match(full.querySelector('.micPhotoCaption').textContent,/매장 사진/);
  full.querySelector('.micPhotoImg').dispatchEvent(new w.Event('error'));
  assert.ok(full.querySelector('.micPhotoMissing'),'failed image displays a readable placeholder');
  assert.equal(full.querySelectorAll('.micPhotoImg').length,1);
  assert.deepEqual([...d.querySelectorAll('.micCityTitle')].map(e=>e.firstChild.textContent),['호치민','하노이','다낭']);
  for(const section of d.querySelectorAll('.micCitySection'))assert.deepEqual([...section.querySelectorAll('.micTierTitle')].map(e=>e.firstChild.textContent),['미쉐린 1스타','빕 구르망','미쉐린 셀렉티드']);
  assert.ok(d.querySelector('#list .micMemberBadge'),'verified registered business is marked');
  const change=(label,value)=>{const e=d.querySelector('select[aria-label="'+label+'"]');e.value=value;e.dispatchEvent(new w.Event('change'));};
  d.querySelector('.micCityButton[data-city-key="hcmc"]').click();change('미쉐린 선정 등급','star');
  assert.equal(d.querySelectorAll('.micCard').length,data.restaurants.filter(p=>p.city==='hcmc'&&p.tier==='star').length);
  change('요리 종류','Vietnamese Contemporary');
  assert.equal(d.querySelectorAll('.micCard').length,data.restaurants.filter(p=>p.city==='hcmc'&&p.tier==='star'&&p.cuisine==='Vietnamese Contemporary').length);
  let scope;w.TravelQuick={selectMichelinMap:x=>{scope=x}};d.querySelector('.micViewMap').click();assert.equal(scope.city,'hcmc');assert.equal(scope.ids.length,data.restaurants.filter(p=>p.city==='hcmc'&&p.tier==='star'&&p.cuisine==='Vietnamese Contemporary').length);assert(!d.querySelector('#michelinDirectory').open);
  assert.match(w.MichelinDirectory.badgeHtml(matching.memberId),/micMemberBadge/);assert.equal(w.MichelinDirectory.badgeHtml('not-present'),'');
  console.log('PASS Michelin entries, 189 grouped directory cards, verified member badges, region/tier/cuisine filters and lossless category groups');
 }finally{dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
