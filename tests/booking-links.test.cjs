const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
for(const mobile of [true,false]){
const dom=new JSDOM(read('index.html'),{url:'https://viettrip-vietnam-map.pages.dev/',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window,ctx=dom.getInternalVMContext(),run=code=>vm.runInContext(code,ctx);
w.assert=assert;w.matchMedia=query=>({matches:mobile&&query.includes('max-width')});
for(const name of fs.readdirSync(path.join(root,'assets/js')).filter(name=>/^0[1-8]-/.test(name)).sort())run(read('assets/js/'+name));
run(read('assets/js/booking-links.js'));
run(`
  isOwnerPlace=()=>false;renderList=()=>{};refreshMapAfterMobileLayout=()=>{};positionSelectedPlaceInView=()=>{};
  const fixture={places:VERIFIED_BUSINESS_BOOKINGS.map(p=>({...p,subcategory:'',lat:10.77,lng:106.7})),reviews:[]};
  db=()=>fixture;
  Object.assign(state,{cat:'restaurant',sub:'한식',ratingFilter:'4',query:'preserve',markers:[{id:'unchanged'}]});
  const saved=JSON.stringify([state.cat,state.sub,state.ratingFilter,state.query,state.markers]);
  assert.equal(VERIFIED_BUSINESS_BOOKINGS.length,35);
  {
    const entry=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==="7d229543-26da-5787-ad27-4b824b5738b0");
    assert.deepEqual(JSON.parse(JSON.stringify(entry)),{"id":"7d229543-26da-5787-ad27-4b824b5738b0","name":"안푸 로터스 골프센터 · Lotus Golf Center","category":"golf","address":"9 Liên Phường, Bình Trưng, TP. Hồ Chí Minh","url":"https://www.lotusgolfcenter.com/dat-lich","sourceUrl":"https://www.lotusgolfcenter.com/dat-lich","note":"9 Liên Phường의 Lotus Golf Center 공식 예약 신청 화면입니다. 골프·레슨·식당 중 원하는 서비스와 날짜·시간·인원·연락처를 확인하세요. 현장 결제 안내이며 신청만으로 예약이 확정되지는 않습니다. 센터의 확인 전화를 확인하세요.","verifiedOn":"2027-01-02"});
  }
  {
    const entry=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==="f8adac08-c69a-4d57-87be-6cf2a14a3e84");
    assert.deepEqual(JSON.parse(JSON.stringify(entry)),{"id":"f8adac08-c69a-4d57-87be-6cf2a14a3e84","name":"로즈마리 마사지 (Rosemary Spa)","category":"spa","address":"418 Lê Hồng Phong, Vũng Tàu, Việt Nam","url":"https://rosemaryspavungtau.com/dat-lich-hen/","sourceUrl":"https://rosemaryspavungtau.com/","note":"418 Lê Hồng Phong의 Rosemary Spa 공식 예약 신청 양식입니다. 이름·전화·방문일·인원·서비스를 입력하고 원하는 시간을 업소와 확인하세요. 신청만으로 예약이 확정되지는 않으며 업소의 확정 답변을 확인하세요.","verifiedOn":"2027-01-02"});
  }
  const yuugatei=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='f7a48b65-d56c-475c-8a32-2b67fc2bec44');
  assert.equal(yuugatei.name,'Yuugatei Mutsumian');
  assert.equal(yuugatei.category,'restaurant');
  assert.equal(yuugatei.address,'15/7 Lê Thánh Tôn, Sài Gòn, Hồ Chí Minh 700000 베트남');
  assert.equal(yuugatei.url,'https://yuugatei.vn/en/dat-ban-yuugatei-en/');
  assert.equal(yuugatei.sourceUrl,'https://yuugatei.vn/en/he-thong-nha-hang-yuugatei-en/');
  assert.equal(yuugatei.verifiedOn,'2026-11-27');
  assert(yuugatei.note.includes('HCM Cơ Sở 1')&&yuugatei.note.includes('확정 답변'));
  assert(!VERIFIED_BUSINESS_BOOKINGS.some(p=>p.id==='a3456250-c487-4f64-9a54-bba546461eee'),'Miyakoya address mismatch remains unlinked');
  const activeDirectIds=VERIFIED_BUSINESS_BOOKINGS.map(p=>p.id);
  const gangnamBbq=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='dc1444d1-7021-4c20-ad7d-6c86ec48ae54');
  assert(gangnamBbq,'Gangnam BBQ official reservation request form');
  assert.equal(gangnamBbq.url,'https://gangnambbqhouse.com/');
  assert.equal(gangnamBbq.verifiedOn,'2026-10-25');
  const tanHaiVan=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='be61b659-bd4c-478a-8dbf-c448f8a6b977');
  assert(tanHaiVan,'Tan Hai Van official reservation form');
  assert.equal(tanHaiVan.url,'https://tanhaivan.com/dat-ban-tan-hai-van');
  assert.equal(tanHaiVan.verifiedOn,'2026-10-25');
  const phongCua2=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='eb4a66b2-a0ed-479a-b44b-f18a5a116ad7');
  assert(phongCua2,'Phong Cua 2 official reservation form');
  assert.equal(phongCua2.url,'https://phongcua.com/Booking/Index/3');
  assert.equal(phongCua2.verifiedOn,'2026-10-24');
  const haidilaoCrescent=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='217a240f-8511-41d5-8a8f-24fc797854c2');
  assert(haidilaoCrescent,'Haidilao Crescent Mall official reservation form');
  assert.equal(haidilaoCrescent.url,'https://haidilaohotpot.vn/en/dat-ban');
  assert.equal(haidilaoCrescent.verifiedOn,'2026-10-24');
  const annaSpa=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='a1376ed1-b365-40a6-b1b7-7c7e1355fa68');
  assert(annaSpa,'Luxury Anna Spa official Korean appointment form');
  assert.equal(annaSpa.url,'https://annaspa.com.vn/ko_KR/contactus');
  assert.equal(annaSpa.verifiedOn,'2026-10-20');
  const damSen=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='e1c67263-1b06-4582-b76b-83246c4a4051');
  assert(damSen,'Dam Sen Water Park official online ticketing');
  assert.equal(damSen.url,'https://booking.damsenwaterpark.com.vn/');
  assert.equal(damSen.verifiedOn,'2026-10-19');
  const massage137=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='f1f1ca49-99e9-4ba8-9ca7-743a7fdfb04c');
  assert(massage137,'Quynh Nhu 137 official appointment form');
  assert.equal(massage137.url,'https://quynhnhu137.com/dat-lich');
  assert.equal(massage137.verifiedOn,'2026-10-18');
  const comNieu=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='45ff3d82-3609-4bce-85dc-2e869940ff87');
  assert(comNieu,'Com Nieu Sai Gon 59 Ho Xuan Huong official reservation form');
  assert.equal(comNieu.url,'https://comnieusaigon.com/dat-ban-com-nieu-sai-gon');
  assert.equal(comNieu.verifiedOn,'2026-10-17');
  const elGaucho=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='7205f134-acfa-4be0-bb00-7028bf3318e9');
  assert(elGaucho,'El Gaucho Hai Ba Trung official reservation entry');
  assert.equal(elGaucho.url,'https://elgaucho.asia/vn/en/location/hai-ba-trung?booking=true');
  assert.equal(elGaucho.sourceUrl,'https://elgaucho.asia/vn/en/location/hai-ba-trung');
  assert.equal(elGaucho.verifiedOn,'2026-10-17');
  const omTrungSon=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='96880ccd-6015-44a1-bd7a-16185782ae70');
  assert(omTrungSon,'OM Nuong Trung Son official reservation form');
  assert.equal(omTrungSon.url,'https://booking.omnuong.vn/');
  assert.equal(omTrungSon.sourceUrl,'https://omnuong.vn/');
  assert.equal(omTrungSon.verifiedOn,'2026-10-16');
  const fume=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='53a4df24-7cbc-4adb-ba39-6ac2c2ab7e1a');
  assert(fume,'FUME official TableCheck reservation');
  assert.equal(fume.url,'https://www.tablecheck.com/en/dinewithfume/reserve/message');
  assert.equal(fume.sourceUrl,'https://beacons.ai/dinewithfume');
  assert.equal(fume.verifiedOn,'2026-10-14');
  const quanUtUt=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='2fd8c945-2e8f-4e7c-a31f-5cfa39c32e47');
  assert(quanUtUt,'Quan Ut Ut 168 Vo Van Kiet official reservation request form');
  assert.equal(quanUtUt.url,'https://www.quanutut.com/book');
  assert.equal(quanUtUt.verifiedOn,'2026-10-13');
  const ngon=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='acbc3ab7-57bd-474a-86c3-9d62e97db797');
  assert.equal(ngon,undefined,'Ngon now publishes reservation phone guidance, not an online form');
  for(const id of ['890c1003-06f9-482b-b601-bfa9a8b6e2ff','c6b8a22b-f577-42ca-8381-37218a4677c5','6eb2c0b0-8052-4d23-8753-ef143725ae6a','590758f4-d650-4195-a583-15930d8b8632','4d17d5da-5f7b-4dc0-b49d-01ca48fcd3bd'])assert(activeDirectIds.includes(id),'retain previously verified direct reservations');
  const rexHotel=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='d2a04f77-2218-4101-b9be-3fdf172a8958');
  assert(rexHotel,'Rex Hotel official booking');
  assert.equal(rexHotel.url,'https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/');
  assert.equal(rexHotel.verifiedOn,'2026-10-28');
  assert(activeDirectIds.includes('91b696af-588e-4a13-af5a-d50fb363172f'),'Vinpearl Landmark 81 official Marriott booking');
  assert.equal(VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='91b696af-588e-4a13-af5a-d50fb363172f').verifiedOn,'2026-10-30');
  for(const expected of [
    {id:'2e287163-0670-4370-a81a-f2904ff22bde',url:'https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre'},
    {id:'961940f4-eb4d-4b5d-9363-692b570fd591',url:'https://saigon.newworldhotels.com/en/'},
    {id:'5e376d45-d6ec-49fe-b36a-2d13f86b387f',url:'https://www.bayhotelhcm.com/'}
  ]){
    const entry=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id===expected.id);
    assert(entry,'upgraded official hotel reservation');
    assert.equal(entry.verifiedOn,'2026-10-11');
    assert.equal(entry.url,expected.url);
  }
  const xliii=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='b028e325-1bbf-41a7-967a-384cfe78b4d9');
  assert(xliii,'XLIII Pasteur official reservation form');
  assert.equal(xliii.verifiedOn,'2026-10-04');
  assert.equal(xliii.url,'https://xliiicoffee.com/en/location/xliii-coffee-hcmc/');
  const kimSpa=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd');
  assert(kimSpa,'Kim Spa District 7 official reservation request form');
  assert.equal(kimSpa.verifiedOn,'2026-10-05');
  assert.equal(kimSpa.url,'https://kimmassagequan7.com/');
  const goldenLotusSpa=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='264290b4-1b37-4f6d-bde8-79b54ec467a1');
  assert(goldenLotusSpa,'Golden Lotus 15 Thai Van Lung official appointment form');
  assert.equal(goldenLotusSpa.verifiedOn,'2026-10-08');
  assert.equal(goldenLotusSpa.url,'https://saigonwellness.vn/');
  assert(goldenLotusSpa.note.includes('24시간 전에'),'show the operator online-request lead time');
  assert(goldenLotusSpa.note.includes('주말(토·일) 신청은 다음 월요일 오전'),'weekend requests are not promised immediate confirmation');
  assert(goldenLotusSpa.note.includes('+84 28 3822 1515'),'retain the published hotline for urgent requests');
  assert(goldenLotusSpa.note.includes('신청 접수만으로 예약이 확정되지는 않으므로'));
  const templeLeaf=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='ab1794e5-1897-4a13-920d-688b6cdffaa7');
  assert(templeLeaf,'Temple Leaf 32 Thai Van Lung official reservation form');
  assert.equal(templeLeaf.verifiedOn,'2026-10-08');
  assert.equal(templeLeaf.url,'https://templeleafsauna.com/bookingonline');
  for(const expected of [
    {id:'d1d8099f-8864-43ef-8025-7f77771b92d1',url:'https://louisianebrewhouse.com.vn/contact-us-reservations/'},
    {id:'a3c685fa-2d7d-459c-a0bc-f5d6d3cac080',url:'https://mzentertainment.vn/lien-he'},
    {id:'4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29',url:'https://skylightnhatrang.com/rooftop-beach-club/booking/'}
  ]){
    const entry=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id===expected.id);
    assert(entry,'upgraded official table reservation form');
    assert.equal(entry.verifiedOn,expected.id==='4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29'?'2026-11-05':'2026-10-09');
    assert.equal(entry.url,expected.url);
  }
  const skylight=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29');
  assert(skylight.note.includes('38 Trần Phú'),'retain the verified Skylight branch');
  assert(skylight.note.includes('최소 3시간 전에'),'show the operator reservation lead time');
  assert(skylight.note.includes('최소 주류 주문 조건'),'table requests have minimum order conditions');
  assert(skylight.note.includes('보관 시간은 15분'),'show the operator VIP table hold limit');
  assert(skylight.note.includes('신청 접수만으로 예약이 확정되지는 않으므로'));
  assert(skylight.note.includes('확정 이메일을 기다리세요'));
  for(const expected of [
    {id:'8b625d7d-9da2-4aa0-ac03-43984b809ea4',url:'https://sushihokkaidosachi.com.vn/en/reservation/'},
    {id:'15eae798-a243-4241-a984-a885ae47d46e',url:'https://www.tablecheck.com/ja/yazawa-saigon/reserve/landing'}
  ]){
    const entry=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id===expected.id);
    assert(entry,'upgraded official restaurant reservation');
    assert.equal(entry.verifiedOn,'2026-10-10');
    assert.equal(entry.url,expected.url);
  }
  for(const id of ['890c1003-06f9-482b-b601-bfa9a8b6e2ff','c6b8a22b-f577-42ca-8381-37218a4677c5']){
    assert.equal(VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id===id).verifiedOn,'2026-10-31','oldest direct route rechecked');
  }
  const quanBuiOriginal=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='c6b8a22b-f577-42ca-8381-37218a4677c5');
  assert.equal(quanBuiOriginal.url,'https://quan-bui.com/original/','reservation opens the verified branch, not the generic home page');
  assert.equal(quanBuiOriginal.sourceUrl,quanBuiOriginal.url);
  assert(quanBuiOriginal.note.includes('Reservations'));
  assert(quanBuiOriginal.note.includes('19 Ngô Văn Năm'));
  assert(quanBuiOriginal.note.includes('신청 접수만으로 예약이 확정되지는 않습니다'));
  assert.equal(VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='6eb2c0b0-8052-4d23-8753-ef143725ae6a').verifiedOn,'2026-09-29','limited external form access must not advance the verification date');
  const garden=VERIFIED_BUSINESS_BOOKINGS.find(p=>p.id==='4eccf861-1154-461b-b257-20a48f8850c6');
  assert.equal(garden.address,'55A Ngô Quang Huy, An Khánh, Hồ Chí Minh 70000 베트남');
  assert.equal(garden.url,'https://quan-bui.com/garden/');
  assert.equal(garden.sourceUrl,garden.url);
  assert.equal(garden.verifiedOn,'2026-11-16');
  assert(garden.note.includes('Garden 1')&&garden.note.includes('55A–55B'));
  const wrongGarden={...garden,address:'03 Trần Ngọc Diện, An Khánh, Hồ Chí Minh'};
  assert.equal(verifiedBookingFor(wrongGarden),null,'Garden 2 must not acquire the Garden 1 route');
  assert.equal(bookingLinkHtml(wrongGarden),'','no mismatched branch reservation action');
  const mismatchedPizza={id:'a229bbfc-41eb-4749-8da2-4cedecaff5e7',name:'Pizza 4P’s Le Thanh Ton',category:'restaurant',address:'Vincom Building, Lê Thánh Tôn, Sài Gòn, Hồ Chí Minh 700000 베트남'};
  assert.equal(verifiedBookingFor(mismatchedPizza),null,'official branch address mismatch suspends reservation');
  assert.equal(bookingLinkHtml(mismatchedPizza),'','no stale reservation action');
  assert.equal(bookingNoteHtml(mismatchedPizza),'');
  for(const p of fixture.places){
    state.selected=p.id;renderDetail();
    const links=[...document.querySelectorAll('#detail .bookingButton')];
    assert.equal(links.length,1,'phone and desktop share one booking action');
    assert(document.querySelector('.detailQuickActions').classList.contains('hasBooking'));
    assert(!document.getElementById('detailBody').hidden,'booking details open ready to read');
    for(const a of links){
      assert.equal(a.href,p.url);assert.equal(a.target,'_blank');
      assert(a.rel.includes('noopener'));assert(a.rel.includes('noreferrer'));
      assert(a.getAttribute('aria-label').includes('새 창'));
    }
    assert(document.querySelector('#detail .bookingNote').textContent.includes(p.note));
    assert.equal(verifiedBookingFor({...p,id:'different-business'}),null,'similar names must not acquire another business booking');
    for(const field of ['name','category','address'])assert.equal(verifiedBookingFor({...p,[field]:'changed'}),null,'changed identity requires re-verification');
    setDetailExpanded(true);assert(!document.getElementById('detailBody').hidden);
  }
  fixture.places.push({id:'unknown',name:'등록되지 않은 업소',category:'spa',subcategory:'발마사지',bookingUrl:'javascript:alert(1)'});
  state.selected='unknown';renderDetail();assert(!document.querySelector('#detail .bookingButton'));
  assert(!document.querySelector('.detailQuickActions').classList.contains('hasBooking'));
  assert.equal(bookingLinkHtml({name:'<script>bad</script>',url:'javascript:alert(1)'}),'');
  const points=Object.values(EXTRA_DATA).flatMap(city=>city.points||[]);
  for(const entry of VERIFIED_POINT_BOOKINGS){
    const p=points.find(p=>p.name===entry.name);assert(p,entry.name);
    const html=mapFeatureHtml({...p,lat:10.77,lng:106.7},null,{directions:true});
    const holder=document.createElement('div');holder.innerHTML=html;
    assert.equal(holder.querySelector('.bookingButton').href,entry.url);
    assert(holder.querySelector('.mapDirectionsButton'),'existing walking directions retained');
    assert(!mapFeatureHtml(p).includes('bookingButton'),'hover stays passive');
    assert.equal(verifiedBookingFor({...p,sourceUrl:'https://unverified.test'}),null);
  }
  assert.equal(VERIFIED_POINT_BOOKINGS.length,7);
  const station=points.find(p=>p.name==='사이공역');
  let stationLocation;resolvePoiLocation(station,location=>{stationLocation=location});
  const stationCard=document.createElement('div');stationCard.innerHTML=mapFeatureHtml({...station,...stationLocation},null,{directions:true});
  assert.equal(stationCard.querySelector('.bookingButton').href,'https://dsvn.vn/');
  assert(stationCard.querySelector('.bookingButton').textContent.includes('기차표 예약'));
  assert(stationCard.querySelector('.bookingNote').textContent.includes('Sài Gòn'));
  const stationRoute=new URL(stationCard.querySelector('.mapDirectionsButton').href);
  assert.equal(stationRoute.searchParams.get('destination'),'10.781213,106.677198','directions use the corrected station pin');
  assert(!stationRoute.searchParams.has('origin'),'Google Maps obtains the current location');
  assert.equal(saved,JSON.stringify([state.cat,state.sub,state.ratingFilter,state.query,state.markers]));
`);
const scriptUrls=[...w.document.scripts].map(s=>s.src);
assert(scriptUrls.findIndex(u=>u.includes('booking-links.js'))<scriptUrls.findIndex(u=>u.includes('04-rendering.js')));
const trust=w.document.querySelector('.homeScreenTrust');
assert.deepEqual([...trust.querySelectorAll('dt')].map(n=>n.textContent),['이용 방식','권한','공식 주소']);
assert.equal(trust.querySelector('a').href,'https://viettrip-vietnam-map.pages.dev/');
dom.window.close();
}
console.log('PASS desktop/mobile verified reservations for 35 businesses and 7 points, including Lotus Golf Center, Rosemary Spa, Yuugatei HCM 1 and branch-specific Quan Bui Original and Garden 1, Gangnam BBQ and Tan Hai Van, Phong Cua 2 and Haidilao Crescent Mall, Luxury Anna Spa, Dam Sen Water Park, Quynh Nhu 137, Com Nieu Sai Gon, El Gaucho Hai Ba Trung, OM Nuong Trung Son, FUME, Quan Ut Ut; Ngon phone inquiry migration, three official hotel booking screens, Sushi Hokkaido Sachi and Yazawa Saigon, Lousiane, MZ Club and Skylight table forms, Saigon station booking and corrected route destination; identity changes, unsafe/unverified inputs, detail, directions, passive hover, install trust copy and unchanged filters');
