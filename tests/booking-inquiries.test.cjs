const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom');
const root=path.join(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const pause=()=>new Promise(resolve=>setTimeout(resolve,25));

async function check(mobile){
  const dom=new JSDOM(read('index.html'),{url:'https://viettrip-vietnam-map.pages.dev/',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,ctx=dom.getInternalVMContext(),run=code=>vm.runInContext(code,ctx);
  await new Promise(resolve=>w.document.addEventListener('DOMContentLoaded',resolve,{once:true}));
  w.assert=assert;w.matchMedia=()=>({matches:mobile});
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
  w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  for(const file of fs.readdirSync(path.join(root,'assets/js')).filter(name=>/^0[1-8]-/.test(name)).sort())run(read('assets/js/'+file));
  run(read('assets/js/booking-links.js'));
  run(`
    isOwnerPlace=()=>false;renderList=()=>{};refreshMapAfterMobileLayout=()=>{};positionSelectedPlaceInView=()=>{};hideHover=()=>{};
    const contactFixture={places:VERIFIED_BUSINESS_CONTACTS.map(p=>({...p,subcategory:'',lat:10.77,lng:106.7})),reviews:[]};
    db=()=>contactFixture;
    Object.assign(state,{cat:'spa',sub:'발마사지',query:'keep',ratingFilter:'4'});
    const savedCriteria=JSON.stringify([state.cat,state.sub,state.query,state.ratingFilter]);
    assert.equal(VERIFIED_BUSINESS_CONTACTS.length,44,'retain prior inquiries and add verified Sapa Grand and Quyen Cat channels');
    {
      const entry=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==="074bfdf7-5b0a-58b8-aec9-6c271fd7c461");
      assert.deepEqual(JSON.parse(JSON.stringify(entry)),{"id":"074bfdf7-5b0a-58b8-aec9-6c271fd7c461","name":"사파 그랜드 골프장 · Sapa Grand Golf Course","category":"golf","address":"Bát Xát, Lào Cai","mode":"inquiry","sourceUrl":"https://www.sapagrandgolfcourse.com/lien-he","note":"Bát Xát, Lào Cai의 Sapa Grand Golf Course 공식 Booking 핫라인입니다. 방문 날짜·희망 티타임·인원·장비 대여 여부를 알리고 요금·취소 조건·확정 답변을 확인하세요. 문의만으로 예약이 확정되지는 않습니다.","channels":[{"kind":"phone","url":"tel:+84866824824","display":"+84 866 824 824"}],"verifiedOn":"2027-01-02"});
    }
    {
      const entry=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==="1297e63d-c7c8-424b-9790-23325830a8ae");
      assert.deepEqual(JSON.parse(JSON.stringify(entry)),{"id":"1297e63d-c7c8-424b-9790-23325830a8ae","name":"꾸엔깓 스파 1호점 (Quyên Cát Spa)","category":"spa","address":"209 Thống Nhất Mới, Vũng Tàu, Việt Nam","mode":"inquiry","sourceUrl":"https://quyencat.com/language/ko/lien-he-4/","note":"Quyên Cát 브랜드 공통 문의 채널입니다. 반드시 붕따우 1호점 · 209 Thống Nhất Mới와 성함·희망 날짜/시간·서비스·인원을 알려주세요. 전화는 해당 지점 번호이며 다른 Ba Cu·Phan Thiết 지점과 혼동하지 마세요. 문의만으로 예약이 확정되지는 않습니다.","channels":[{"kind":"zalo","url":"https://zalo.me/791740368815891368"},{"kind":"kakao","url":"https://open.kakao.com/o/sEfLAi6f"},{"kind":"messenger","url":"https://m.me/duongsinhquyencatvungtau"},{"kind":"whatsapp","url":"https://wa.me/84822799111"},{"kind":"phone","url":"tel:+84828499111","display":"+84 828 499 111"}],"verifiedOn":"2027-01-02"});
    }
    const banhmi74=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='9d2807f0-6dc9-43ea-b76b-1061e61e3769');
    assert.equal(banhmi74.name,'74 - Bánh Mì, Cafe & Tea');
    assert.equal(banhmi74.category,'restaurant');
    assert.equal(banhmi74.address,'74/7 Hai Bà Trưng, Bến Nghé, Quận 1, Hồ Chí Minh 700000 베트남');
    assert.equal(banhmi74.sourceUrl,'https://hthousevn.com/delivery-catering/');
    assert.equal(banhmi74.verifiedOn,'2026-12-29');
    assert.deepEqual(banhmi74.channels.map(c=>[c.kind,c.url]),[['facebook','https://www.facebook.com/74banhmicafe'],['phone','tel:+842838251676']]);
    assert(banhmi74.note.includes('공통 연락 번호'));
    assert(banhmi74.note.includes('좌석 예약 가능 여부는 별도로 문의'));
    assert(banhmi74.note.includes('문의만으로 예약이 확정되지는 않습니다'));
    const mayonaka=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='8190a405-b068-4be3-bb6d-1517cb54064f');
    assert.equal(mayonaka.name,'Mayonaka Sushi');
    assert.equal(mayonaka.category,'restaurant');
    assert.equal(mayonaka.address,'175 Đề Thám, Bến Thành, Hồ Chí Minh, 베트남');
    assert.equal(mayonaka.mode,'inquiry');
    assert.equal(mayonaka.sourceUrl,'https://mayonakasushi.com/en/sushi/');
    assert.equal(mayonaka.verifiedOn,'2026-11-27');
    assert.deepEqual(mayonaka.channels.map(c=>[c.kind,c.url]),[['phone','tel:+84767447999'],['messenger','https://m.me/215286331667084'],['whatsapp','https://wa.me/84767447999']]);
    assert(mayonaka.note.includes('문의만으로 예약이 확정되지는 않습니다'));
    assert(!VERIFIED_BUSINESS_CONTACTS.some(p=>p.id==='a3456250-c487-4f64-9a54-bba546461eee'),'Miyakoya address mismatch remains unlinked');
    const ngon=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='acbc3ab7-57bd-474a-86c3-9d62e97db797');
    assert.equal(ngon.address,'160 Pasteur, Quận 1, Hồ Chí Minh, 베트남');
    assert.equal(ngon.mode,'inquiry');
    assert.equal(ngon.sourceUrl,'https://nhahangngon.com.vn/');
    assert.equal(ngon.verifiedOn,'2026-11-11');
    assert.deepEqual(ngon.channels.map(c=>[c.kind,c.url]),[['phone','tel:+842838277131']]);
    assert(ngon.note.includes('문의만으로 예약이 확정되지는 않습니다'));
    const haiLua=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='e80f3905-28b2-489d-b9f6-dff397f78d9e');
    assert.equal(haiLua.address,'648 Nguyễn Trãi, Chợ Lớn, Hồ Chí Minh, 베트남');
    assert.equal(haiLua.mode,'inquiry');
    assert.equal(haiLua.sourceUrl,'https://hailuaq5.com/');
    assert.equal(haiLua.verifiedOn,'2026-11-06');
    assert.deepEqual(haiLua.channels.map(c=>[c.kind,c.url]),[['phone','tel:+84919563338']]);
    assert(haiLua.note.includes('문의만으로 예약이 확정되지는 않습니다'));
    assert.equal(new Set(VERIFIED_BUSINESS_CONTACTS.map(p=>p.id)).size,VERIFIED_BUSINESS_CONTACTS.length,'each verified branch has one contact entry');
    const mam=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='ba762ccb-09a4-4bed-9211-6fc7c90ed68f');
    assert(mam,'Mam Nha Trang official table reservation phone');
    assert.equal(mam.name,'Mắm Restaurant - Hidden Vietnamese Flavors');
    assert.equal(mam.category,'restaurant');
    assert.equal(mam.address,'72 Nguyễn Thiện Thuật, Nha Trang, Khánh Hòa 650000 베트남');
    assert.equal(mam.mode,'inquiry','a reservation phone is not a confirmed online booking');
    assert.equal(mam.sourceUrl,'https://www.mamrestaurant.com/');
    assert.equal(mam.verifiedOn,'2026-11-03');
    assert.deepEqual(mam.channels.map(c=>c.kind),['phone'],'do not infer social accounts from the reservation phone');
    assert.equal(mam.channels[0].url,'tel:+84938881618');
    assert.equal(mam.channels[0].display,'+84 93 888 1618');
    assert(mam.note.includes('72 Nguyễn Thiện Thuật'));
    assert(mam.note.includes('확정 답변'));
    assert(mam.note.includes('문의만으로 예약이 확정되지는 않습니다'));
    const theLog=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='02bba62d-d38e-4a65-9625-c9206e308c0d');
    assert(theLog,'The Log official reservation inquiry');
    assert.equal(theLog.sourceUrl,'https://thelog.com.vn/home/reservations');
    assert.equal(theLog.verifiedOn,'2026-10-23');
    assert.deepEqual(theLog.channels.map(c=>c.kind),['phone']);
    assert.equal(theLog.channels[0].url,'tel:+84975002288');
    const papi=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='7f424760-bc7e-42a0-bd77-946d24385e45');
    assert(papi,'PAPI Saigon official RSVP inquiry');
    assert.equal(papi.verifiedOn,'2026-10-23');
    assert.deepEqual(papi.channels.map(c=>c.kind),['facebook','phone']);
    assert.equal(papi.channels[1].url,'tel:+84909766969');
    const cine=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='39c9b25b-08e5-4b36-831b-371ba2c0fc94');
    assert(cine,'CINE Saigon official reservation inquiry');
    assert.equal(cine.sourceUrl,'https://www.instagram.com/cine.sgn/');
    assert.equal(cine.verifiedOn,'2026-10-23');
    assert.deepEqual(cine.channels.map(c=>c.kind),['phone']);
    assert.equal(cine.channels[0].url,'tel:+84901866336');
    const dmaris=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='b3c96e23-f811-4b3b-b4f6-166e497159e3');
    assert(dmaris,'DMaris Phu My Hung official reservation inquiry');
    assert.equal(dmaris.sourceUrl,'https://www.dmaris.vn/dmaris-phu-my-hung');
    assert.equal(dmaris.verifiedOn,'2026-10-22');
    assert.deepEqual(dmaris.channels.map(c=>c.kind),['zalo','messenger']);
    assert.equal(dmaris.channels[0].url,'https://zalo.me/dmarisbuffet');
    assert.equal(dmaris.channels[1].url,'https://m.me/dmarispremierbuffet');
    const kyungBokGung=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='f635adbd-015f-4aea-be88-d333d8c8d6c1');
    assert(kyungBokGung,'Kyung Bok Gung official reservation inquiry');
    assert.equal(kyungBokGung.address,'52 Hai Bà Trưng, Sài Gòn, Hồ Chí Minh, 베트남');
    assert.equal(kyungBokGung.sourceUrl,'https://www.facebook.com/kyungbokgung/');
    assert.equal(kyungBokGung.verifiedOn,'2026-10-22');
    assert.deepEqual(kyungBokGung.channels.map(c=>c.kind),['facebook','phone']);
    assert.equal(kyungBokGung.channels[1].url,'tel:+842866827249');
    const phoHanhPhuc=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='7f3bb6d8-27f9-4547-be2a-99226eeb11ba');
    assert(phoHanhPhuc,'Pho Hanh Phuc official Facebook reservation inquiry');
    assert.equal(phoHanhPhuc.sourceUrl,'https://www.facebook.com/phohanhphuc/');
    assert.equal(phoHanhPhuc.verifiedOn,'2026-10-21');
    assert.deepEqual(phoHanhPhuc.channels.map(c=>c.kind),['facebook']);
    const ganhHao=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='8a49b1b0-2824-4472-92e8-7e978bb37525');
    assert(ganhHao,'Ganh Hao 1 official inquiry routes');
    assert.equal(ganhHao.sourceUrl,'https://ganhhao.com.vn/ganhhao/lien-he/');
    assert.equal(ganhHao.verifiedOn,'2026-11-18');
    assert.deepEqual(ganhHao.channels.map(c=>c.kind),['zalo','phone']);
    assert.equal(ganhHao.channels[0].url,'https://zalo.me/641762361488430095');
    assert.equal(ganhHao.channels[1].url,'tel:19003332');
    assert.equal(ganhHao.channels[1].display,'1900 3332');
    assert(ganhHao.note.includes('베트남 국내용')&&ganhHao.note.includes('선입금'));
    assert(validBookingContact(ganhHao.channels[1]));
    for(const url of ['tel:19003333','tel:19003332;ext=1','tel:19003332#','tel:19003332?x=1'])assert(!validBookingContact({kind:'phone',url}));
    const secretGarden=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='72025aba-fb46-40ba-8bb8-eaa3be381715');
    assert(secretGarden,'Secret Garden 158 Pasteur official reservation inquiry');
    assert.equal(secretGarden.verifiedOn,'2026-10-16');
    assert.deepEqual(secretGarden.channels.map(c=>c.kind),['facebook','phone']);
    assert.equal(secretGarden.channels[1].url,'tel:+84909904621');
    const cuaNghiNguyen=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='3d7ea892-3e75-4b26-b160-e09b53226635');
    assert(cuaNghiNguyen,'Cua Nghi Nguyen 2 official inquiry route');
    assert.equal(cuaNghiNguyen.verifiedOn,'2026-10-15');
    assert.equal(cuaNghiNguyen.mode,'inquiry');
    assert.deepEqual(cuaNghiNguyen.channels.map(c=>c.kind),['facebook','phone']);
    assert.equal(cuaNghiNguyen.channels[1].url,'tel:+84912229797');
    for(const id of ['4a33bd0b-9bd7-433e-879b-00348ff6e15c','00c49c81-8085-43b9-a7a1-284bc2550cd2','e6acd5e1-242d-4d45-9195-953dcb0b9306','3b69b891-1c6e-465a-9379-b1dd61ce1c38']){
      const entry=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id===id);
      assert(entry,'newly verified inquiry route');
      assert.equal(entry.verifiedOn,'2026-10-28');
      assert(entry.channels.some(c=>c.kind==='phone'),'verified operator phone retained');
    }
    const nj184=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='12579ac9-0154-40f9-b58c-bc666ed78451');
    assert(nj184,'new NJ184 inquiry route');
    assert.equal(nj184.verifiedOn,'2026-10-28');
    assert.equal(nj184.sourceUrl,'https://nj184barbershop.com/lien-he');
    assert.deepEqual(nj184.channels.map(c=>c.kind),['zalo','whatsapp','facebook','phone']);
    assert(nj184.channels.some(c=>c.url==='tel:+84708999184'));
    for(const expected of [
      {id:'94f96d79-adf6-492f-9929-c41c6c67d9fb',kinds:['phone'],phone:'tel:+84797778877',date:'2026-11-01'},
      {id:'1a0a4dee-cb01-496e-8b88-cfb2d3589972',kinds:['facebook','phone'],phone:'tel:+84963013989',date:'2026-10-02'},
      {id:'949be81f-6a88-4b1c-a187-426c4a1e2c95',kinds:['booking','facebook','phone','phone'],phone:'tel:+84865488548',date:'2026-11-01'},
      {id:'3d1f25fa-91cd-442e-80ac-7f14311d6e7b',kinds:['facebook','phone'],phone:'tel:+84389856780',date:'2026-10-31'},
      {id:'5994cfb9-ba8c-485b-b4ed-7a3e4a4740dc',kinds:['facebook','phone'],phone:'tel:+84919021994',date:'2026-09-27'},
      {id:'0a6fd58f-dc5b-4fda-a975-45e5c98c0929',kinds:['zalo','phone'],phone:'tel:+842838201237',date:'2026-10-30'},
      {id:'16846a28-1150-4a14-9502-484af685e13f',kinds:['facebook','phone'],phone:'tel:+84944565557',date:'2026-10-30'},
      {id:'2508c6e3-494f-43b9-811f-fcd4096894c9',kinds:['facebook','phone'],phone:'tel:+84705089598',date:'2026-09-26'},
      {id:'af1acd65-08fc-4f97-8040-83aa2b90f1d2',kinds:['facebook','phone'],phone:'tel:+84338044646',date:'2026-10-29'},
      {id:'e29a5622-8556-4fee-9814-85089929cbd7',kinds:['facebook','phone'],phone:'tel:+84384308587',date:'2026-10-29'},
      {id:'500ccf1c-201f-4837-abd1-f465c4317a21',kinds:['facebook','phone'],phone:'tel:+842432006379',date:'2026-10-29'},
      {id:'f5bdf96e-c292-46ae-bbd6-4b5bdebe25d7',kinds:['kakao','facebook','phone'],phone:'tel:+84364682281'}
    ]){
      const entry=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id===expected.id);
      assert(entry,'new verified inquiry route');
      assert.equal(entry.verifiedOn,expected.date||'2026-09-24');
      assert.deepEqual(entry.channels.map(c=>c.kind),expected.kinds);
      assert(entry.channels.some(c=>c.url===expected.phone));
    }
    assert.equal(VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='af1acd65-08fc-4f97-8040-83aa2b90f1d2').sourceUrl,'https://banhmihuynhhoa.vn/lien-he/');
    assert.equal(VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='500ccf1c-201f-4837-abd1-f465c4317a21').sourceUrl,'https://phothinhanoi.vn/gioi-thieu');
    assert.equal(VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='16846a28-1150-4a14-9502-484af685e13f').sourceUrl,'https://steaklove.vn/pages/lien-he');
    const samwon=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='949be81f-6a88-4b1c-a187-426c4a1e2c95');
    assert.equal(samwon.sourceUrl,'https://samwonjung.vn/home');
    assert.equal(samwon.channels[0].url,'https://inline.app/booking/samwonjung/mydinh');
    assert.equal(samwon.channels[1].url,'https://www.facebook.com/Samwonjung.vn/');
    assert.equal(samwon.channels[3].url,'tel:+84865466946','preserve the VN/EN contact alongside Korean phone and booking');
    assert(samwon.note.includes('당일 예약은 전화로 문의'));
    const tamQuan=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='3d1f25fa-91cd-442e-80ac-7f14311d6e7b');
    assert(tamQuan.note.includes('공통 브랜드 계정·전화'));
    assert(tamQuan.note.includes('CN7'));
    assert(tamQuan.note.includes('355 Lê Văn Lương'));
    const blossom=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='0de5fe8b-8033-4b7c-a6c8-085d826f8e51');
    assert(blossom,'Blossom Dental official appointment inquiry');
    assert.equal(blossom.mode,'inquiry');
    assert.equal(blossom.sourceUrl,'https://nhakhoablossom.vn/ve-blossom/thong-tin-lien-he/');
    assert.equal(blossom.verifiedOn,'2026-10-30');
    assert.deepEqual(blossom.channels.map(c=>c.kind),['facebook','messenger','phone']);
    assert.equal(blossom.channels[1].url,'https://m.me/NhaKhoaBlossom/');
    assert.equal(blossom.channels[2].url,'tel:+842822103280');
    assert.equal(blossom.channels[2].display,'+84 28 2210 3280');
    const foremost=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='7576a9e9-d3c0-48c8-849b-9306dda2079c');
    assert(foremost,'FOREMOST official cake order inquiry');
    assert.equal(foremost.verifiedOn,'2026-12-15');
    assert.equal(foremost.sourceUrl,'https://www.foremostbakery.com/lien-he/');
    assert.deepEqual(foremost.channels.map(c=>[c.kind,c.url]),[['facebook','https://www.facebook.com/foremostbakery/'],['phone','tel:+842466899776'],['zalo','https://zalo.me/0964446362']]);
    assert(foremost.note.includes('CT6 Mỹ Đình Sông Đà'));
    assert(foremost.note.includes('브랜드 공통 전화·Facebook·Zalo'));
    assert(foremost.note.includes('주문 확정은 매장 답변을 확인'));
    const royce=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='bad22e55-f097-4202-beb2-f2aa82893110');
    assert(royce,'Royce Dental official appointment inquiry');
    assert.equal(royce.verifiedOn,'2026-10-04');
    assert.equal(royce.sourceUrl,'https://roycedental-vn.com/Onlineconsultation');
    assert.deepEqual(royce.channels.map(c=>c.kind),['phone']);
    assert.equal(royce.channels[0].url,'tel:+84355112255');
    const sailing=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='43394a14-497e-4ad9-8c91-062bd48f313a');
    assert(sailing,'Sailing Club official reservation inquiry');
    assert.equal(sailing.verifiedOn,'2026-10-09');
    assert.deepEqual(sailing.channels.map(c=>c.kind),['messenger','phone']);
    assert.equal(sailing.channels[1].url,'tel:+84858306679');
    const brasserie=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id==='87318604-17e7-47a8-b411-e8a66d641d55');
    assert(brasserie,'La Brasserie official restaurant inquiry');
    assert.equal(brasserie.verifiedOn,'2026-10-10');
    assert.equal(brasserie.sourceUrl,'https://hotelnikkosaigon.com.vn/dining/la-brasserie-restaurant/');
    assert.deepEqual(brasserie.channels.map(c=>c.kind),['zalo','phone']);
    assert.equal(brasserie.channels[1].url,'tel:+842839295520');
    for(const expected of [
      {id:'ac3d368a-ae8b-458d-b4ae-a2302a0e86d7',kinds:['messenger','facebook','phone']},
      {id:'b4060ec5-a8a5-4566-ab5e-9bfca9701c22',kinds:['messenger','phone']},
      {id:'c445b290-232a-4252-8d91-97b5d864ffd0',kinds:['facebook','whatsapp','phone']}
    ]){
      const entry=VERIFIED_BUSINESS_CONTACTS.find(p=>p.id===expected.id);
      assert(entry,'rechecked branch inquiry route');
      assert.equal(entry.verifiedOn,'2026-10-12');
      assert.deepEqual(entry.channels.map(c=>c.kind),expected.kinds);
      assert(entry.channels.some(c=>c.kind==='phone'));
    }
    assert(VERIFIED_BUSINESS_CONTACTS.some(p=>p.channels.every(c=>c.kind!=='phone')),'cover social-only inquiry routes');
    for(const entry of VERIFIED_BUSINESS_CONTACTS){
      assert(entry.channels.length>0);
      assert(entry.channels.every(validBookingContact));
      assert.equal(verifiedBookingFor({...entry,id:'another-branch'}),null);
      for(const key of ['name','category','address'])assert.equal(verifiedBookingFor({...entry,[key]:'changed'}),null);
    }
    for(const bad of [
      {kind:'booking',url:'http://inline.app/booking/samwonjung/mydinh'},
      {kind:'booking',url:'https://inline.app.evil.test/booking/samwonjung/mydinh'},
      {kind:'booking',url:'https://inline.app@evil.test/booking/samwonjung/mydinh'},
      {kind:'booking',url:'https://attacker@inline.app/booking/samwonjung/mydinh'},
      {kind:'booking',url:'https://inline.app:444/booking/samwonjung/mydinh'},
      {kind:'booking',url:'https://inline.app/login'},
      {kind:'booking',url:'https://inline.app/booking/samwonjung'},
      {kind:'booking',url:'https://inline.app/booking/samwonjung/mydinh/extra'},
      {kind:'booking',url:'https://inline.app/booking/samwonjung/mydinh?redirect=https://evil.test'},
      {kind:'booking',url:'https://inline.app/booking/samwonjung/mydinh#other-branch'},
      {kind:'zalo',url:'javascript:alert(1)'},
      {kind:'zalo',url:'https://zalo.me.evil.test/contact'},
      {kind:'messenger',url:'https://m.me@evil.test/contact'},
      {kind:'facebook',url:'https://attacker@facebook.com/contact'},
      {kind:'facebook',url:'https://facebook.com:444/contact'},
      {kind:'kakao',url:'http://pf.kakao.com/test'},
      {kind:'phone',url:'tel:+842838239000;ext=123'},
      {kind:'phone',url:'tel:*123#'},
      {kind:'tiktok',url:'https://www.tiktok.com.evil.test/@venue'},
      {kind:'tiktok',url:'https://www.tiktok.com/@venue/video/123'},
      {kind:'tiktok',url:'https://www.tiktok.com/@venue?redirect=https://evil.test'},
      {kind:'tiktok',url:'https://vm.tiktok.com/shortlink/'},
      {kind:'tiktok',url:'https://www.tiktok.com/login'},
      {kind:'unknown',url:'https://example.test/booking'}
    ])assert(!validBookingContact(bad),'invalid route rejected: '+bad.url);
    assert(validBookingContact({kind:'booking',url:'https://inline.app/booking/samwonjung/mydinh'}));
    assert(validBookingContact({kind:'tiktok',url:'https://www.tiktok.com/@example.venue_1'}));
    assert(validBookingContact({kind:'tiktok',url:'https://tiktok.com/@example_venue/'}));
    assert(validBookingContact({kind:'whatsapp',url:'https://wa.me/84888545767'}));
    assert(validBookingContact({kind:'facebook',url:'https://web.facebook.com/threetabomspa'}));
    assert(!openBookingInquiry('unregistered'));
  `);
  // Real history/MutationObserver, emulated native dialog presentation only.
  run(read('assets/js/panel-history.js'));await pause();
  const dialog=w.document.getElementById('bookingInquiryDialog');
  const action=async code=>{w.document.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));run(code);await pause()};
  const entries=run('VERIFIED_BUSINESS_CONTACTS');
  for(const entry of entries){
    await action(`state.selected=${JSON.stringify(entry.id)};renderDetail()`);
    const triggers=[...w.document.querySelectorAll('#detail .bookingButton')];
    assert.equal(triggers.length,1,'one booking action is shared by mobile and desktop');
    assert(triggers[0].textContent.includes('예약 문의'));
    assert(w.document.querySelector('#detail .detailQuickActions').classList.contains('hasBooking'));
    assert.equal(w.document.getElementById('detailBody').hidden,false,'booking details open ready to read on mobile and desktop');
    const depth=w.history.state.viettripPanelBack.depth,url=w.location.href;
    const single=entry.channels.length===1;
    if(single){
      const channel=entry.channels[0];
      assert.equal(triggers[0].tagName,'A','single verified channel opens directly');
      assert.equal(triggers[0].href,channel.url);
      assert.equal(triggers[0].target,channel.kind==='phone'?'':'_blank');
      if(channel.kind!=='phone')assert.equal(triggers[0].rel,'noopener noreferrer');
      assert.equal(triggers[0].hasAttribute('data-booking-inquiry'),false);
      triggers[0].addEventListener('click',event=>event.preventDefault(),{once:true});
      triggers[0].click();await pause();
      assert(!dialog.open,'direct links do not add an unnecessary inquiry step');
      assert.equal(w.location.href,url);assert.equal(w.history.state.viettripPanelBack.depth,depth);
      assert.equal(run('state.selected'),entry.id);
    }else assert.equal(triggers[0].dataset.bookingInquiry,entry.id);
    // The inquiry API remains available for all entries. Exercise its history
    // and clipboard behavior without navigating or calling single-channel links.
    const openInquiry=()=>single?assert(run(`openBookingInquiry(${JSON.stringify(entry.id)})`)):triggers[0].click();
    // Repeat opening is idempotent and never creates duplicate dialog history.
    openInquiry();await pause();assert(dialog.open);
    assert.equal(w.history.state.viettripPanelBack.depth,depth+1);
    assert(run(`openBookingInquiry(${JSON.stringify(entry.id)})`));await pause();
    assert.equal(w.history.state.viettripPanelBack.depth,depth+1);
    assert.equal(dialog.querySelector('#bookingInquiryPlace').textContent,entry.name);
    assert.equal(dialog.querySelector('#bookingInquiryAddress').textContent,entry.address);
    assert(dialog.textContent.includes('확정 답변'));
    const links=[...dialog.querySelectorAll('.bookingContactLink')];
    assert.equal(links.length,entry.channels.length);
    for(const [i,link] of links.entries()){
      assert.equal(link.href,entry.channels[i].url);
      if(entry.channels[i].kind==='booking'){
        assert.equal(link.querySelector('strong').textContent,'예약하기','online forms are distinct from inquiry channels');
        assert(link.textContent.includes('공식 온라인 예약'));
        // Cancel only the external navigation: page handlers must still preserve
        // the inquiry dialog and selected place while a new booking tab opens.
        link.addEventListener('click',event=>event.preventDefault(),{once:true});
        link.click();await pause();
        assert(dialog.open);assert.equal(w.location.href,url);
        assert.equal(w.history.state.viettripPanelBack.depth,depth+1);
        assert.equal(run('state.selected'),entry.id);
      }else assert(!link.querySelector('strong').textContent.includes('예약하기'));
      if(entry.channels[i].kind==='phone')assert(!link.target);
      else {assert.equal(link.target,'_blank');assert.equal(link.rel,'noopener noreferrer')}
      if(entry.id==='7576a9e9-d3c0-48c8-849b-9306dda2079c' && entry.channels[i].kind==='zalo'){
        assert.equal(link.querySelector('strong').textContent,'Zalo로 문의');
        link.addEventListener('click',event=>event.preventDefault(),{once:true});
        link.click();await pause();
        assert(dialog.open,'opening the official Zalo link preserves the inquiry screen');
        assert.equal(w.location.href,url);
        assert.equal(w.history.state.viettripPanelBack.depth,depth+1);
        assert.equal(run('state.selected'),entry.id);
      }
    }
    assert.equal(dialog.querySelector('#bookingInquirySource').href,entry.sourceUrl);
    assert(dialog.querySelector('#bookingInquiryChecked').textContent.includes(entry.verifiedOn));

    const phone=entry.channels.find(c=>c.kind==='phone');
    const copy=dialog.querySelector('[data-booking-phone]');
    if(phone){
      assert(copy);
      // Clipboard API success; no call/message/navigation is triggered.
      let copied;Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async text=>{copied=text}}});
      copy.click();await pause();
      assert.equal(copied,entry.channels.find(c=>c.kind==='phone').url.slice(4));
      assert(dialog.querySelector('#bookingInquiryStatus').textContent.includes('복사했습니다'));
      // Clipboard fallback must stay inside the native modal's focus boundary.
      Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('denied')}}});
      w.document.execCommand=command=>{assert.equal(command,'copy');assert(dialog.contains(w.document.activeElement));return true};
      copy.click();await pause();assert(dialog.querySelector('#bookingInquiryStatus').textContent.includes('복사했습니다'));
      w.document.execCommand=()=>false;copy.click();await pause();
      assert(dialog.querySelector('#bookingInquiryStatus').textContent.includes('복사하지 못했습니다'));
      assert.equal(dialog.querySelectorAll('textarea').length,0);
    }else{
      assert.equal(copy,null,'social-only contacts do not show an empty phone action');
    }

    w.history.back();await pause();assert(!dialog.open);
    assert(w.document.getElementById('detail').classList.contains('show'),'Back closes only the inquiry dialog');
    assert.equal(w.location.href,url);assert.equal(w.history.state.viettripPanelBack.depth,depth);
    openInquiry();await pause();w.document.getElementById('closeBookingInquiry').click();await pause();
    assert(!dialog.open);assert.equal(w.history.state.viettripPanelBack.depth,depth);
    // Escape's default action in native <dialog> is a cancel followed by close.
    openInquiry();await pause();
    const cancel=new w.Event('cancel',{cancelable:true});
    if(dialog.dispatchEvent(cancel))dialog.close();await pause();
    assert(!dialog.open);assert.equal(w.history.state.viettripPanelBack.depth,depth);
    assert.equal(run('JSON.stringify([state.cat,state.sub,state.query,state.ratingFilter])'),run('savedCriteria'));
    await action('closeDetailPanel()');
  }
  // A future verified TikTok contact uses the same inquiry UI, without claiming
  // every operator profile can receive a DM. This fixture never enters production data.
  await action('state.selected=contactFixture.places[0].id;renderDetail()');
  run(`
    const originalChannels=VERIFIED_BUSINESS_CONTACTS[0].channels;
    VERIFIED_BUSINESS_CONTACTS[0].channels=[{kind:'tiktok',url:'https://www.tiktok.com/@example.venue_1'}];
  `);
  w.document.querySelector('#detail [data-booking-inquiry]').click();await pause();
  assert(dialog.open);
  const tiktok=dialog.querySelector('.bookingContactLink');
  assert.equal(tiktok.href,'https://www.tiktok.com/@example.venue_1');
  assert(tiktok.textContent.includes('틱톡 예약 안내'));
  assert(tiktok.textContent.includes('공식 프로필에서 예약 안내 확인'));
  assert.equal(tiktok.target,'_blank');assert.equal(tiktok.rel,'noopener noreferrer');
  assert(!dialog.querySelector('[data-booking-phone]'));
  w.history.back();await pause();assert(!dialog.open);
  run('VERIFIED_BUSINESS_CONTACTS[0].channels=originalChannels');
  await action('closeDetailPanel()');
  // Already-rendered actions are checked against live data at the moment of use.
  await action('state.selected=contactFixture.places[0].id;renderDetail()');
  run("contactFixture.places[0].address='moved'");
  w.document.querySelector('[data-booking-inquiry]').click();await pause();
  assert(!dialog.open);assert(w.document.querySelector('[data-booking-inquiry]').disabled);
  assert.equal(w.document.querySelector('[data-booking-inquiry]').textContent,'연락처 확인 필요');
  assert.equal(run('bookingLinkHtml(contactFixture.places[0])'),'');
  dom.window.close();
}

(async()=>{
  await check(true);await check(false);
  console.log('PASS all verified branch inquiry routes (including Facebook/Messenger-only contacts): compact/desktop actions, safe URLs, branch mismatch, current-data revalidation, clipboard success/fallback/failure, Back/X/Escape and preserved map criteria');
})().catch(error=>{console.error(error);process.exitCode=1});
