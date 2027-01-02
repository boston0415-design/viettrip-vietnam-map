/* Regression fixtures are entirely local. Never write to production services. */
const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.resolve(__dirname,'..'),out=path.join(root,'test-results');fs.mkdirSync(out,{recursive:true});
const fixture=String.raw`
const testData={places:Array.from({length:24},(_,i)=>({id:'ux-'+i,name:i===0?'혜택 있는 카페':'주변 업소 '+i,category:'cafe',subcategory:'카페',address:'호치민 테스트 주소 '+i,description:i===0?'사진과 주소, 혜택을 살펴본 뒤 방문할 수 있습니다. '.repeat(18):'',area:'호치민',lat:10.77+i*.0001,lng:106.7,initialRating:null,memberBenefit:i===0,benefitText:i===0?'숙소 2박 이상 이용 회원 · 예약 시 혜택 확인':'',tags:[],photoUrls:i===0?['https://fixture.invalid/photo1.png','https://fixture.invalid/photo2.png']:[],createdAt:new Date(2026,8,20-i).toISOString()})),reviews:[{id:'review-1',placeId:'ux-0',nickname:'시험 회원',createdBy:'test-device-id',rating:4,recommended:true,text:'사진과 후기를 함께 확인하는 테스트입니다.',photoUrls:['https://fixture.invalid/photo3.png']}]};
db=()=>testData;state.sharedDbLoading=false;state.city='all';state.cat='all';state.sub='all';state.sort='newest';state.query='';state.clickLatLng=null;
const empty=()=>{};
for(const name of ['renderMarkers','refreshRegisteredCoverage','renderPopularAreas','renderGolfCourses','renderPoiMarkers','clearSelectionRanges','clearAreaLabels','clearSelectedSystemIcons','closeSystemInfo','refreshMapAfterMobileLayout','positionSelectedPlaceInView','cancelPendingMapWork','fitCircleGeometry','fitSelectedCityView'])window[name]=empty;
getDeviceId=()=>"test-device-id";isOwnerPlace=()=>false;bootstrapSharedDb=async()=>testData;loadGoogle=async()=>{};restoreAdminSession=async()=>{};
focusLocationAtZoom=async()=>{};
state.map={getCenter:()=>({lat:()=>10.77,lng:()=>106.7}),getZoom:()=>16,setCenter:empty,panBy:empty,setOptions:empty,get:()=>'',getDiv:()=>document.getElementById('map'),addListener:()=>({remove:empty})};
class TestMarker{constructor(o){Object.assign(this,o);}setMap(map){this.map=map;}getMap(){return this.map;}addListener(){return {remove:empty}}}
window.google={maps:{Marker:TestMarker,Circle:TestMarker,Size:class{},Point:class{},event:{trigger:empty},places:{AutocompleteSessionToken:class{},AutocompleteService:class{getPlacePredictions(r,cb){window.lastAutocompleteQuery=r.input;cb([{place_id:'external-ux',structured_formatting:{main_text:'검색한 새 업소',secondary_text:'호치민 주소'}}],'OK')}},PlacesService:class{getDetails(r,cb){cb({place_id:r.placeId,name:r.placeId==='reading-google'?'UNAGI STATION - Japanese Fresh Grilled Eel - 新鮮焼日本鰻魚 - 신선한 장어구이 - Cơm lươn Nhật tươi nướng than.':r.placeId==='flower-google'?'Blossom 꽃집':r.placeId==='google-wax-a'?'Waxing A':'검색한 새 업소',formatted_address:'정확한 주소',geometry:{location:{lat:()=>10.775,lng:()=>106.705}},types:r.placeId==='flower-google'?['florist','store']:['cafe'],photos:r.placeId==='reading-google'?[{getUrl(){return 'https://fixture.invalid/photo1.png'},html_attributions:[]}]:undefined,formatted_phone_number:'+84 123 456 789',website:r.placeId==='flower-google'?'https://flower.fixture.invalid':undefined,opening_hours:{weekday_text:r.placeId==='reading-google'?['월','화','수','목','금','토','일'].map(day=>day+'요일 09:00–21:00'):['월요일 09:00–21:00'],isOpen:()=>true},rating:4.5,user_ratings_total:22},'OK')}findPlaceFromQuery(r,cb){cb([],'ZERO_RESULTS')}}}}};
window.aiQuestionCalls=0;window.aiGoogleRequests=[];
window.google.maps.places.Place=class{static async searchByText(request){window.aiGoogleRequests.push(request);if(/^(?:flower bouquet )?florist /.test(request.textQuery))return {places:[{id:'flower-google',displayName:'Blossom 꽃집',types:['florist','store'],formattedAddress:'Quận 1, Hồ Chí Minh',location:{lat:10.779,lng:106.702},rating:4.8,userRatingCount:100},{id:'flower-cafe',displayName:'꽃 장식 카페',types:['cafe','store'],formattedAddress:'Quận 1, Hồ Chí Minh',location:{lat:10.779,lng:106.702},rating:5,userRatingCount:1000}]};if(/^ramen /.test(request.textQuery))return {places:[{id:'ramen-google',displayName:'SHODAY RAMEN',types:['restaurant','ramen_restaurant'],formattedAddress:'Quận 1, Hồ Chí Minh',location:{lat:10.779,lng:106.702},rating:4.8,userRatingCount:100},{id:'ramen-google-wrong',displayName:'중식 국수 전문점',types:['restaurant','chinese_restaurant'],editorialSummary:'국수·라멘',formattedAddress:'Quận 1, Hồ Chí Minh',location:{lat:10.779,lng:106.702},rating:5,userRatingCount:900}]};if(/affordable|^restaurant nice atmosphere/.test(request.textQuery))return {places:[['rank-local-google','가격 비교 회원 식당','EXPENSIVE',5,''],['rank-cheap-google','저렴한 Google 식당','INEXPENSIVE',4.2,''],['rank-mood-google','분위기 좋은 Google 식당','MODERATE',4.5,'Great atmosphere and lovely interior.'],['rank-unknown-google','가격 미확인 Google 식당',null,4.9,'Bad atmosphere.']].map(([id,displayName,priceLevel,rating,editorialSummary])=>({id,displayName,priceLevel,rating,editorialSummary,userRatingCount:50,types:['restaurant'],formattedAddress:'Quận 1, Hồ Chí Minh',location:{lat:10.779,lng:106.702},businessStatus:'OPERATIONAL',attributions:[]}))};if(request.textQuery.includes('Phu My Hung'))return {places:[['g-menu-fish','Google Sashimi',''],['g-menu-bbq','BBQ Grill',''],['g-menu-review','Google 메뉴 후기','사시미를 먹었습니다.'],['g-menu-wrong','노출 금지 해산물','']].map(([id,displayName,review])=>({id,displayName,types:['restaurant','vietnamese_restaurant'],reviews:review?[{text:review,authorAttribution:{displayName:'메뉴 후기 작성자',uri:'https://maps.google.com/reviewer'},googleMapsURI:'https://maps.google.com/review'}]:[],rating:4.8,userRatingCount:55,formattedAddress:'Tân Phong, Quận 7, Hồ Chí Minh',location:{lat:10.72975,lng:106.71302},businessStatus:'OPERATIONAL',attributions:[]}))};if(request.textQuery.includes('Korean'))return {places:[['google-room-known','별실 안내 Google 한식당','korean_restaurant','Private dining rooms available.','2'],['google-room-unknown','룸 정보 없는 Google 한식당','korean_restaurant','','2'],['google-room-no','룸 없는 Google 한식당','korean_restaurant','No private rooms.','2'],['google-room-wrong','노출 금지 Google 베트남','vietnamese_restaurant','Private rooms.','2'],['google-room-d7','노출 금지 Google 7군','korean_restaurant','Private rooms.','7']].map(([id,displayName,type,editorialSummary,district])=>({id,displayName,editorialSummary:id==='google-room-known'?'':editorialSummary,reviews:id==='google-room-known'?[{text:'프라이빗 룸이 있습니다.',authorAttribution:{displayName:'Google 후기 작성자',uri:'https://maps.google.com/reviewer'},googleMapsURI:'https://maps.google.com/review',relativePublishTimeDescription:'한 달 전'}]:[],types:[type,'restaurant'],rating:4.8,userRatingCount:100,formattedAddress:'Quận '+district+', Hồ Chí Minh, Vietnam',location:{lat:10.803,lng:106.732},businessStatus:'OPERATIONAL',currentOpeningHours:{periods:[{open:{day:0,hour:0,minute:0}}]},attributions:[]}))};if(request.textQuery.includes('French'))return {places:[['google-fr-a','French Table','french_restaurant'],['google-fr-b','Maison Test','french_restaurant'],['google-fr-korean','잘못된 한식 Google','korean_restaurant'],['google-fr-viet','잘못된 베트남 Google','vietnamese_restaurant'],['google-fr-unknown','French 제목만 있는 식당','restaurant']].map(([id,displayName,type])=>({id,displayName,types:[type,'restaurant'],rating:4.9,userRatingCount:90,formattedAddress:'Quận 1, Hồ Chí Minh, Vietnam',location:{lat:10.779,lng:106.702},businessStatus:'OPERATIONAL',addressComponents:[{types:['country'],shortText:'VN'}],attributions:[]}))};if(!request.textQuery.includes('waxing'))return {places:[]};return {places:[['google-wax-registered','회원 왁싱샵',4.1,10,'12'],['google-wax-a','Waxing A',4.9,100,'12'],['google-wax-b','Waxing B',4.9,20,'12'],['google-wax-low','낮은 평점',3.8,500,'12'],['google-wax-wrong','다른 군',5,200,'11']].map(([id,displayName,rating,userRatingCount,district])=>({id,displayName,rating,userRatingCount,formattedAddress:'Quận '+district+', Hồ Chí Minh, Vietnam',location:{lat:10.867,lng:106.654},businessStatus:'OPERATIONAL',types:['beauty_salon'],addressComponents:[{types:['country'],shortText:'VN'}],attributions:[]}))};}constructor({id}){this.id=id;}async fetchFields(){const p=testData.places.find(p=>p.googlePlaceId===this.id);if(!p)throw Error('NOT_FOUND');Object.assign(this,{displayName:p.name,formattedAddress:p.address,location:{lat:()=>p.lat,lng:()=>p.lng},businessStatus:'OPERATIONAL',currentOpeningHours:{periods:[{open:{day:0,hour:0,minute:0}}]},attributions:[]});}};
window.roadTrafficLayers=[];
window.google.maps.TrafficLayer=class extends TestMarker{constructor(o){super(o);window.roadTrafficLayers.push(this);}};
const roadNow=Date.now(),roadTime=n=>new Date(roadNow+n).toISOString();
window.roadFixtureFeed={version:1,updatedAt:roadTime(0),incidents:[{id:'fixture-flood',kind:'flood',city:'hcmc',title:'테스트 침수 도로',description:'브라우저 검증 전용 데이터입니다. 실제 침수 정보가 아닙니다.',geometry:{type:'Point',coordinates:[106.7,10.77]},observedAt:roadTime(-1800000),verifiedAt:roadTime(-600000),expiresAt:roadTime(3600000),source:{type:'community',name:'현장 확인 테스트',url:'https://fixture.invalid/road/1'},reviewedBy:'test'},{id:'fixture-construction',kind:'construction',city:'hcmc',title:'테스트 공사 구간',description:'브라우저 검증 전용 공사 구간입니다. 실제 공사 정보가 아닙니다.',geometry:{type:'LineString',coordinates:[[106.7,10.77],[106.71,10.78]]},observedAt:roadTime(-1800000),verifiedAt:roadTime(-600000),expiresAt:roadTime(86400000),source:{type:'official',name:'공식 공지 테스트',url:'https://fixture.invalid/road/2'},reviewedBy:'test'}]};
fetch=async(url,options={})=>{if(window.guideRows&&String(url).includes('assets/data/michelin-vietnam-2026.json'))return {ok:true,json:async()=>window.guideRows};if(String(url).includes('assets/data/road-conditions.json'))return {ok:true,text:async()=>JSON.stringify(window.roadFixtureFeed)};if(String(url).includes('/api/answer-map')){window.aiAnswerCalls=(window.aiAnswerCalls||0)+1;const data=JSON.parse(options.body);return {ok:true,json:async()=>({picks:data.candidates.slice(0,2).map(c=>({id:c.id,reasons:['match','rating']})),basis:'ai'})};}if(String(url).includes('/api/ask-map')){window.aiQuestionCalls++;const query=JSON.parse(options.body).query;if(query.includes('정모'))return {ok:false,json:async()=>({error:'Intent provider deliberately unavailable'})};if(query.includes('분짜가 뭐가 달라'))return {ok:true,json:async()=>({intent:{mode:'advice',answer:'퍼는 국물에 쌀국수를 넣어 먹고, 분짜는 구운 돼지고기와 쌀국수를 소스에 곁들여 먹는 음식이에요.',terms:[],unsupported:[],preferences:[]}})};if(query.includes('꽃을 선물'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'shopping',subcategory:'',service:'florist',flowerGift:true,terms:['꽃집'],unsupported:[],preferences:[],requestText:query}})};if(query.includes('라멘'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'restaurant',subcategory:'',terms:['라멘'],unsupported:[],preferences:['top_rated'],sortBy:'top_rated',requestText:query}})};if(query.includes('쌀국수'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'restaurant',subcategory:'',terms:['쌀국수'],unsupported:[],preferences:['top_rated'],sortBy:'top_rated',pickOne:true,requestText:query}})};if(query.includes('꼰선섬'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',terms:[],unsupported:[],preferences:[],requestText:query,travelDestination:query.includes('껀터의 Cồn Sơn')?'conson-cantho':'conson-choice'}})};if(query.includes('달랏')&&query.includes('교통편'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'',terms:[],unsupported:[],transport:{origin:'hcmc',destination:'dalat',mode:'all',originExplicit:true}}})};if(query.includes('아이폰 듀오'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'shopping',terms:[],unsupported:[],preferences:[],productSearch:true,action:'purchase',productName:'아이폰 듀오',requestText:query}})};if(query.includes('햄버거'))return {ok:true,json:async()=>({intent:{relevant:true,city:'hcmc',category:'restaurant',terms:['햄버거'],unsupported:[],preferences:[],action:'grabfood'}})};const hanoi=query.includes('하노이'),date=query.includes('여자친구'),french=query.includes('프랑스'),room=query.includes('룸'),fish=query.includes('횟집'),meat=query.includes('고기집'),cheap=query.includes('저렴한 식당'),mood=query.includes('분위기 좋은 식당');return {ok:true,json:async()=>({intent:{relevant:true,city:hanoi?'hanoi':'hcmc',district:room?'2':query.includes('왁싱')?'12':date?'1':'',area:fish||meat?'푸미흥':'',category:room||french||fish||meat||cheap||mood?'restaurant':query.includes('왁싱')?'spa':hanoi?'restaurant':date?'bar':'cafe',subcategory:room?'한식':french?'프랑스':'',features:room?['private_room']:[],terms:fish?['회']:meat?['고기·구이']:query.includes('동태탕')?['동태탕']:query.includes('왁싱')?['왁싱']:[],sortBy:cheap?'cheap':mood?'atmosphere':'',showPrice:cheap,preferences:cheap?['cheap']:mood?['atmosphere']:date?['date','atmosphere']:[],visitToday:query.includes('오늘'),benefit:/혜택|제휴/.test(query),recommended:query.includes('강추'),nearby:false,unsupported:[]}})}};if(String(url).includes('/api/product-info'))return {ok:true,json:async()=>({status:'upcoming',source:'https://www.apple.com/vn/iphone-duo/',releaseDate:'2026-10-23',checkedAt:'2026-09-24T00:00:00Z',fresh:true})};if(String(url).includes('api.met.no'))return {ok:true,headers:{get:()=>new Date(Date.now()+3600000).toUTCString()},json:async()=>({properties:{timeseries:[{time:new Date(Math.floor(Date.now()/3600000)*3600000).toISOString(),data:{instant:{details:{air_temperature:27}},next_1_hours:{summary:{symbol_code:'rain'}}}}]}})};let req;try{req=JSON.parse(options.body)}catch{};const data=['badges','moderation'].includes(req?.p_action)?[]:{id:'ux-member',nickname:'시험 회원',total:3,level:1,devices:[{hash:'a'.repeat(64),key:'test-device-key'}],counts:{place:1,review:2,correction:0},activities:[],corrections:[]};return {ok:true,json:async()=>data,text:async()=>'',status:200};};
`;
const source=fs.readFileSync(path.join(root,'index.html'),'utf8');
const html=source.replace(/<script[^>]+src="[^"]*(?:online-presence|realtime-|community-stats|10-runtime-guard|home-screen|guide-map-link|transport-guide|admin-regions)[^"]*"[^>]*><\/script>/g,'').replace(/(<script src="\.\/assets\/js\/09-init-events[^>]*>)/,`<script>${fixture}</script>$1`);
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');let file=path.join(root,decodeURIComponent(url.pathname));
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);return;}
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.statusCode=404;res.end();return;}
 const ext=path.extname(file);res.setHeader('Content-Type',({'.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.woff':'font/woff'})[ext]||'text/plain');res.end(fs.readFileSync(file));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 const results=[];
 try{
 // Separate fresh pages keep the guide dataset isolated from the 24-cafe fixture.
 for(const width of [320,390,768,1440]){
  const mobile=width<=900;
  const page=await browser.newPage({viewport:{width,height:844},isMobile:mobile,hasTouch:mobile});
  page.setDefaultTimeout(6500);
  const activate=async node=>mobile?node.tap():node.click();
  try{
   await page.route('https://**/*',route=>route.abort());
   await page.addInitScript(data=>{window.guideRows=data},JSON.parse(fs.readFileSync(path.join(root,'assets/data/michelin-vietnam-2026.json'),'utf8')));
   await page.goto('http://127.0.0.1:'+server.address().port+'/');
   await activate(page.locator('#cleanMichelin'));
   const rows=page.locator('#list .quickExtraRow');
   await rows.first().waitFor({state:'visible'});
   const n=await rows.count();assert(n>3,'Michelin results present');
   const row=rows.nth(Math.floor(n/2)),name=await row.locator('strong').innerText();
   await row.evaluate(node=>node.scrollIntoView({block:'center'}));
   await page.waitForTimeout(260);
   // Simulate a live update during actual physical pointer delivery.
   await row.evaluate(node=>{
    window.rowClicks=0;
    node.addEventListener('pointerdown',()=>renderList(),{once:true});
    node.addEventListener('click',()=>{window.rowClicks++});
   });
   await activate(row.locator('strong'));
   await page.locator('#detail.michelinDetail.show').waitFor({state:'visible'});
   assert.equal(await page.evaluate(()=>window.rowClicks),1,'refresh must not consume a tap');
   assert.equal(await page.locator('#detail .detailName').innerText(),name);
   if(mobile){
    const side=page.locator('#businessSide');
    await activate(page.locator('#detail .placeTrip'));
    assert.equal(await side.getAttribute('data-mobile-sheet-stage'),'middle');
    await page.waitForTimeout(250);
   }
   const miss=await page.locator('#detail').evaluate(panel=>[...panel.querySelectorAll('.detailQuickActions a,.detailQuickActions button,.detailHeader button')].filter(n=>n.offsetWidth).filter(n=>{
    const r=n.getBoundingClientRect();return !n.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
   }).map(n=>n.id||n.className));
   assert.deepEqual(miss,[],'unreachable detail controls at '+width);
   await activate(page.locator('#detailCloseBtn'));
   await rows.first().waitFor({state:'visible'});
   assert(!await page.locator('#michelinDirectory').isVisible(),'closing a quick row returns to the list');
   await activate(page.locator('#list .michelinFilterShortcut'));
   await page.locator('#michelinDirectory .micCard').first().waitFor({state:'visible'});
   await activate(page.locator('#michelinDirectory .micClose'));
   console.log('PASS full map Michelin '+width+'px: bottom navigation, live refresh during middle-row tap, detail controls and close');
  }finally{await page.close()}
 }
 for(const width of [320,390,768,1440]){
  const context=await browser.newContext({viewport:{width,height:width===1440?1000:844},isMobile:width<901,hasTouch:width<901});
  const page=await context.newPage(),errors=[];page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://**/*',route=>route.request().url().includes('fixture.invalid')?route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64')}):route.fulfill({contentType:'application/json',body:'[]'}));
  if(process.env.OFFLINE_UI){
   const storageShim='<script>(()=>{const memoryStorage=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>memoryStorage.get(k)||null,setItem:(k,v)=>memoryStorage.set(k,String(v)),removeItem:k=>memoryStorage.delete(k)}});Object.defineProperty(window,"sessionStorage",{value:window.localStorage});})();</script>';
   const inline=html.replace('</head>',storageShim+'</head>').replace(/<link[^>]+rel="stylesheet"[^>]+href="\.\/([^"?]+)[^"]*"[^>]*>/g,(_,file)=>'<style>'+fs.readFileSync(path.join(root,file),'utf8')+'</style>').replace(/<script[^>]+src="\.\/([^"?]+)[^"]*"[^>]*><\/script>/g,(_,file)=>'<script>'+fs.readFileSync(path.join(root,file),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
   await page.setContent(inline,{waitUntil:'load'});
  }else await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'load'});
  await page.waitForTimeout(150);
  if(errors.length){await page.screenshot({path:path.join(out,'failure.png')});throw Error('Startup: '+errors.join('; '));}
  async function checkDoubleClick(panelSelector,titleSelector){
   const panel=page.locator(panelSelector),title=page.locator(titleSelector),original=await panel.boundingBox();
   await title.dblclick();const first=await panel.boundingBox();
   if(width<901){assert(Math.abs(first.height-original.height)<2,'mobile double tap retains drag behavior: '+panelSelector);return;}
   await title.dblclick();const second=await panel.boundingBox();
   const larger=first.height>second.height?first:second,smaller=first.height>second.height?second:first;
   assert(larger.height>smaller.height+60,'double click switches maximum/minimum: '+panelSelector+' '+JSON.stringify({first,second}));
   assert(larger.y>=-1&&larger.y+larger.height<=page.viewportSize().height+2,'maximized window stays on screen: '+panelSelector);
   assert(smaller.height>=50,'minimized window remains reachable');
   await title.dblclick();const third=await panel.boundingBox();
   assert(Math.abs(third.height-first.height)<3,'repeated toggles remain consistent: '+panelSelector);
   if(third.height<larger.height-3)await title.dblclick();
  }
  assert.equal(await page.locator('#list article').count(),24);
  const fareCheck=await page.evaluate(()=>({hcm:GrabFarePreview.estimate('hcmc',8000,25*60000,Date.parse('2027-01-02T08:00:00+07:00')),invalid:GrabFarePreview.estimate('unknown',8000,25*60000),city:GrabFarePreview.cityOf('Vũng Tàu, TP. Hồ Chí Minh')}));
  // 2027 tariff: 2 km base + 6 km + 18.75 proportional minutes + 5–9k platform fee.
  assert.deepEqual(fareCheck.hcm.car,{low:102000,high:107000},'base fare + distance + proportional time + platform fee');
  assert.deepEqual(fareCheck.hcm.large,{low:127000,high:132000});
  assert.equal(fareCheck.invalid,null,'unknown regional tariff never yields a fabricated fare');
  assert.equal(fareCheck.city,'vungtau','historic pickup region takes precedence over merged city');
  // Quiet labels share a neutral ink; semantic accents live on their icons.
  const accents=await page.evaluate(()=>['#cleanExplore','#browseShowList','#cleanTravelMaterials','#chatQuickPeople','#chatQuickAi'].map(selector=>getComputedStyle(document.querySelector(selector),'::before').backgroundColor));
  assert.equal(new Set(accents).size,5,'map, list, guide, chat and AI icons have distinguishable accents');
  const discoveryColors=await page.evaluate(()=>['#list .benefitPlace','#list .recommendationBadge','#list [data-personal-action="hide"]'].map(selector=>getComputedStyle(document.querySelector(selector)).color));
  assert.equal(new Set(discoveryColors).size,3,'benefit, recommendation and general actions have distinguishable accents');
  assert.equal(await page.locator('.onlineStat').isVisible(),false,'visitor count stays hidden before admin login');
  assert.equal(await page.locator('.communityStats').isVisible(),false,'all statistics are operator-only');
  assert.equal(await page.locator('.top #adminBtn').count(),0,'operator login does not clutter the header');
  assert.equal(await page.locator('.mapwrap [data-browse-filter]').count(),0,'no permanent filter boxes over the map');
  await page.locator('#quickBus').click();
   assert(await page.locator('#businessSide').isVisible(),'bus menu immediately opens its own list');
   assert.equal(await page.locator('#businessSide').getAttribute('data-travel-mode'),'bus');
   assert(await page.locator('#list .quickBusItem').count()>0,'bus locations populate the list');
   assert.equal(await page.locator('#list .busRouteChoice').count(),5,'all current Ho Chi Minh airport and city routes are shown immediately');
   assert.equal(await page.locator('[data-bus-route="hcmc-109"]').getAttribute('aria-pressed'),'false','opening bus starts with an unselected route directory');
   assert.equal(await page.locator('#list .busRouteStop').count(),0,'no stop list before route selection');
   assert.equal(await page.locator('[data-bus-route="hcmc-152"]').getAttribute('aria-pressed'),'false');
   await page.locator('[data-bus-route="hcmc-152"]').click();
   assert.equal(await page.locator('[data-bus-route="hcmc-152"]').getAttribute('aria-pressed'),'true');
   assert.equal(await page.locator('[data-bus-route="hcmc-109"]').getAttribute('aria-pressed'),'false','previous bus route is deselected');
   assert.equal(await page.locator('#list .busRouteStop').count(),15,'only the selected route stops remain');
   assert.equal(await page.locator('#businessSide').isVisible(),false,'selecting a bus route closes the entire panel at any width');
   assert.equal(await page.locator('.content').getAttribute('data-bus-view'),'map');
   await page.locator('#travelQuickStatus [data-bus-quick-route="hcmc-109"]').click();
   assert.equal(await page.locator('#businessSide').isVisible(),false,'switching numbers does not reopen the panel');
   assert.equal(await page.locator('[data-bus-route="hcmc-109"]').getAttribute('aria-pressed'),'true');
   await page.locator('#travelQuickStatus').getByRole('button',{name:'목록',exact:true}).click();
   assert.equal(await page.locator('#businessSide').isVisible(),true,'explicit bus list button restores the list');
   assert.equal(await page.locator('#list .busStopsDisclosure').evaluate(el=>el.open),false,'reopened route directory does not expand stops automatically');
   await page.locator('#list .busStopsDisclosure>summary').click();
   assert.equal(await page.locator('#list .busStopsDisclosure').evaluate(el=>el.open),true,'users can expand the selected route stops on demand');
   await page.locator('[data-bus-route="hcmc-152"]').click();
   assert.equal(await page.locator('#businessSide').isVisible(),false,'selecting from reopened bus list again reveals map');
   await page.locator('#quickBus').click();
   assert.equal(await page.locator('#quickBus').getAttribute('aria-pressed'),'false','checked bus filter toggles off');
   await page.locator('#quickBus').click();
   assert.equal(await page.locator('#businessSide').isVisible(),true,'enabling bus again opens a fresh directory');
   assert.equal(await page.locator('#list .busRouteChoice[aria-pressed="true"]').count(),0,'reentering bus clears previous selection');
   assert.equal(await page.locator('#list .busRouteStop').count(),0,'reentering bus removes expanded route stops');
   assert.equal(await page.locator('#list .quickBusActions button').count(),0,'bus does not create a driving route');
   assert.equal(await page.locator('#destinationLineHint').count(),0,'bus does not open navigation');
   assert.equal(await page.locator('#list .venueListCard').count(),0,'bus mode does not show unrelated businesses');
   assert.equal(await page.locator('.quickBusDialog[open]').count(),0,'bus list does not require a second modal');
   await page.locator('#quickBus').click();
   await page.locator('#quickExchange').click();assert(await page.locator('#businessSide').isVisible(),'exchange opens list directly');
   assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'exchange');
   await page.locator('#quickExchange').click();await page.locator('#quickRestaurant').click();
   assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'restaurant');
   assert(await page.locator('#businessSide').isVisible(),'category entry opens list alongside map');
   await page.locator('#quickRestaurant').click();await page.locator('#quickMassage').click();
   assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'spa','massage shortcut filters spa venues');
   assert(await page.locator('#businessSide').isVisible(),'massage opens the list directly');
   await page.locator('#quickMassage').click();await page.locator('#quickHotel').click();assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'stay');
   const pressControl=async id=>width<=900?page.locator(id).tap():page.locator(id).click();
   await pressControl('#browseShowList');
   assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'stay','reopening the list preserves the hotel filter');
   assert.equal(await page.locator('#quickHotel').getAttribute('aria-pressed'),'true');
   assert.equal(await page.locator('#list article').count(),0,'a cafe is not a hotel');
   await pressControl('#browseClear');
   assert.equal(await page.locator('#businessSide [data-browse-filter="category"]').inputValue(),'all','the visible reset control restores all categories');
   assert(await page.locator('#browseClear').isHidden());
   assert.equal(await page.locator('#list article').count(),24,'main list restores all city businesses');
   assert.equal(await page.locator('#mapBottomNav>button').first().getAttribute('id'),'browseShowList');
   // Native wheel scrolls only the list, even at its compact height.
  const wheelSide=page.locator('#businessSide');
  const wheelStart=await wheelSide.evaluate(n=>{const r=n.getBoundingClientRect(),card=n.querySelector('#list article').getBoundingClientRect();return {top:n.scrollTop,height:r.height,title:n.querySelector('.mobileSideHead').getBoundingClientRect().top,x:r.left+r.width/2,y:Math.min(r.bottom-10,Math.max(card.top+15,r.top+72)),overflow:getComputedStyle(n).overflowY};});
  assert.equal(wheelStart.overflow,'auto','outer list remains the native scrolling surface');
  await page.mouse.move(wheelStart.x,wheelStart.y);await page.mouse.wheel(0,360);
  await page.waitForFunction(()=>document.querySelector('#businessSide').scrollTop>100);
  const wheelEnd=await wheelSide.evaluate(n=>({top:n.scrollTop,height:n.getBoundingClientRect().height,title:n.querySelector('.mobileSideHead').getBoundingClientRect().top}));
  assert(wheelEnd.top>wheelStart.top,'wheel advances business list');
  assert(Math.abs(wheelEnd.height-wheelStart.height)<1,'wheel does not resize the sheet');
  assert(Math.abs(wheelEnd.title-wheelStart.title)<1,'wheel keeps the list title anchored');
  await page.mouse.wheel(0,-1000);
  await page.waitForFunction(()=>document.querySelector('#businessSide').scrollTop<2);

  assert.equal(await page.locator('#mapMenuButton').getAttribute('aria-haspopup'),'dialog');
  const adminEntry=page.locator('#adminBtn');
  assert.equal(await adminEntry.innerText(),'관리자 로그인');
  assert(!(await adminEntry.isVisible()),'admin login stays in secondary options');
  await pressControl('#mapMenuButton');
  assert(await page.locator('#mapMainMenu').isVisible(),'main menu opens');
  assert(await adminEntry.isVisible(),'admin login is available in the main menu');
  await adminEntry.click({trial:true}); // Wait for the list opening transition before hit-testing.
  assert(await adminEntry.evaluate(n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}),'admin entry is inside the visible panel');
  await page.screenshot({path:path.join(out,`admin-entry-${width}.png`)});
  await adminEntry.click();
  assert(await page.locator('#adminLoginModal').isVisible(),'admin login entry opens the password dialog');
  assert(await page.locator('#adminPassword').isEnabled());
  await page.locator('#adminLoginModal [data-close]').click();
  assert(!(await page.locator('#adminLoginModal').isVisible()),'cancel closes login without changing the session');
  assert.equal(await page.locator('[data-browse-filter]').count(),3,'region, category and rating are directly selectable');
  await page.locator('[data-browse-filter="city"]').selectOption('hcmc');
  await page.locator('[data-browse-filter="category"]').selectOption('cafe');
  assert.equal(await page.locator('#list article').count(),24,'quick filters show actual places immediately');
  assert(!(await page.locator('#browseFilterDialog').isVisible()),'quick choices never open a second form');
  await pressControl('#mapMenuButton');
  await page.locator('#mapMainMenu .mapWeather').waitFor({state:'visible'});
  assert.equal(await page.locator('.mapWeather').innerText(),'27°');
  const map=await page.locator('.mapwrap').boundingBox();
  assert(!await page.locator('.mapWeather').evaluate(n=>n.closest('.mapwrap')!==null),'temperature stays outside the map on both layouts');
  await pressControl('.mapWeather');assert(await page.locator('#weatherDialog').isVisible());
  await checkDoubleClick('#weatherDialog','#weatherTitle');
  if(await page.locator('#weatherToggle').innerText()==='효과 켜기')await pressControl('#weatherToggle');
  await pressControl('#weatherClose');
  assert(!await page.locator('#mapMainMenu').isVisible());
  const rain=page.locator('.weatherLayer[data-kind="rain"]');
  assert(await rain.isVisible(),'rain fixture renders on desktop and mobile');
  const drops=rain.locator('i');assert((await drops.count())>=40&&(await drops.count())<=(width<901?64:120),'rain keeps a bounded particle budget');
  const motionBefore=await drops.first().evaluate(n=>getComputedStyle(n).transform);
  await page.waitForTimeout(250);
  assert.notEqual(await drops.first().evaluate(n=>getComputedStyle(n).transform),motionBefore,'rain actually animates');
  assert.equal(await rain.evaluate(n=>getComputedStyle(n).pointerEvents),'none','rain never intercepts map taps or drags');
  await page.screenshot({path:path.join(out,`natural-rain-${width}.png`)});
  // On a phone the list covers map tools. Close it with a real tap first.
  if(width<=900){
   await pressControl('#mobileListClose');
   assert(!await page.locator('#businessSide').evaluate(n=>n.classList.contains('mobileOpen')));
  }
  // The published feed is empty until verified. These incidents exist only in this local fixture.
  await pressControl('#roadConditionsOpen');
  assert(await page.locator('#roadConditionsDialog').isVisible());
  assert.equal(await page.locator('.roadIncident').count(),2);
  assert.match(await page.locator('#roadFeedStatus').innerText(),/호치민/);
  await page.locator('#roadTraffic').check();
  assert(await page.evaluate(()=>window.roadTrafficLayers[0].getMap()===state.map),'traffic layer attaches to the existing map');
  await page.locator('#roadFlood').uncheck();assert.equal(await page.locator('.roadIncident').count(),1);
  await page.locator('#roadFlood').check();
  const roadBox=await page.locator('#roadConditionsDialog').boundingBox();
  assert(roadBox.x>=-1&&roadBox.x+roadBox.width<=width+1&&roadBox.y>=-1,'road dialog fits desktop/mobile viewport');
  await page.screenshot({path:path.join(out,`road-conditions-${width}.png`)});
  await checkDoubleClick('#roadConditionsDialog','#roadConditionsDialogTitle');
  await page.locator('#roadReportOpen').click();
  await page.locator('#roadReportName').fill('현장 제보 테스트 교차로');
  await page.locator('#roadReportBody').fill('현장 사진을 첨부하고 통행 가능한 방향을 설명하는 테스트입니다.');
  await page.locator('#roadReportPick').click();
  assert(await page.locator('#roadPickControls').isVisible());
  assert(!(await page.locator('#roadReportDialog').isVisible()));
  await page.evaluate(()=>window.RoadConditions.handleMapClick({latLng:{lat:()=>10.775,lng:()=>106.705},stop(){}}));
  await page.locator('#roadPickConfirm').click();
  assert(await page.locator('#roadReportDialog').isVisible());
  assert.equal(await page.locator('#roadReportName').inputValue(),'현장 제보 테스트 교차로','picker preserves unsent draft');
  await page.locator('#roadReportForm [type="submit"]').click();
  await page.locator('#roadDraftResult').waitFor({state:'visible'});
  assert.match(await page.locator('#roadDraftStatus').innerText(),/아직 전송되지/);
  assert.match(await page.locator('#roadDraftText').inputValue(),/10.775000,106.705000/);
  await page.locator('#roadDraftResult .roadLink').scrollIntoViewIfNeeded();
  const reportHead=await page.locator('#roadReportDialog .roadDialogHead').boundingBox(),reportBox=await page.locator('#roadReportDialog').boundingBox();
  assert(Math.abs(reportHead.y-reportBox.y)<3,'report title and close remain pinned during reading');
  assert(await page.locator('#roadReportDialog [data-road-close]').isVisible());
  await page.screenshot({path:path.join(out,`road-report-${width}.png`)});
  await page.locator('#roadReportDialog [data-road-close]').click();
  await page.locator('#roadConditionsOpen').click();
  await page.locator('#roadTraffic').uncheck();
  assert(await page.evaluate(()=>window.roadTrafficLayers[0].getMap()===null));
  await page.locator('#roadConditionsDialog [data-road-close]').click();
  assert.equal(await page.evaluate(()=>testData.reviews[0].text),'사진과 후기를 함께 확인하는 테스트입니다.','road tools never alter reviews');
  await page.locator('#browseShowList').click();
  await page.locator('.browseListFilters').click();
  if(width<901)assert((await page.locator('#browseFilterDialog').boundingBox()).width>=width-2,'mobile conditions use the full screen width');
  await page.locator('#browseCategory').selectOption('cafe');
  await page.locator('#browseRating').selectOption('4');
  await page.locator('#browseBenefit').selectOption('benefit');
  assert.equal(await page.locator('#browseApply').innerText(),'1곳 보기');
  await checkDoubleClick('#browseFilterDialog','#browseFilterTitle');
  assert.equal(await page.locator('#browseCategory').inputValue(),'cafe','resizing keeps filter draft');
  await page.locator('#browseFilterClose').click();
  assert.equal(await page.locator('#list article').count(),24,'cancel leaves current map/list unchanged');
  await page.locator('.browseListFilters').click();
  await page.locator('#browseCategory').selectOption('cafe');
  await page.locator('#browseRating').selectOption('4');
  await page.locator('#browseBenefit').selectOption('benefit');
  await page.screenshot({path:path.join(out,`browse-filters-${width}.png`)});
  await page.locator('#browseApply').click();
  assert.equal(await page.locator('#list article').count(),1,'combined conditions apply to real list');
  assert.match(await page.locator('#browseShowList').innerText(),/1곳/);
  await page.locator('#browseClear').click();
  assert.equal(await page.locator('#list article').count(),24,'reset restores all matched places');
  await page.evaluate(()=>{document.getElementById('onlineUsers').textContent='12';document.getElementById('totalVisits').textContent='12,345';});
  if(width<901){
   await page.evaluate(()=>openMobileBusinessList());
  }
  await page.waitForTimeout(280);
  // Mobile opens tall enough to read cards; desktop retains its compact default.
  const sizing=await page.evaluate(()=>({list:document.getElementById('businessSide').getBoundingClientRect().height,content:document.querySelector('.content').getBoundingClientRect().height}));
  assert(sizing.list>50,'list remains operable');
  assert((await page.locator('#businessSide').boundingBox()).y+sizing.list<=page.viewportSize().height+2,'compact list stays in viewport');
  if(width<=900){
   assert.equal(await page.locator('#businessSide').getAttribute('data-mobile-sheet-stage'),'middle');
   assert(Math.abs(sizing.list-Math.min(sizing.content*.52,450))<=2,'mobile list opens at its middle height');
  }else assert(sizing.list/sizing.content>=.35&&sizing.list/sizing.content<=.46,'desktop list retains map space');
  assert.equal(await page.locator('.browseListFilters').evaluate(button=>{const range=document.createRange();range.selectNodeContents(button);return range.getClientRects().length}),1,'filter label stays on one line even at 320px');
  assert.equal(await page.locator('.memberMapKey').count(),0,'decorative map key removed');
  assert.equal(await page.locator('#list .cardBenefit strong').count(),0,'benefit field shows terms without a duplicate heading');
  assert.match(await page.locator('#list .cardBenefit').first().innerText(),/숙소 2박/);
  const tabs=page.locator('.browseListTabs');assert(await tabs.isVisible());
  const tabRect=await tabs.boundingBox(),headRect=await page.locator('#businessSide .mobileSideHead').boundingBox();
  assert(Math.abs(tabRect.y-(headRect.y+headRect.height))<=2,'primary tabs sit immediately under the title');
  for(const value of ['benefit','recommended']){
   await tabs.locator(`[data-benefit-filter="${value}"]`).click();
   assert.equal(await page.locator('#list article').count(),1,'one tap reveals '+value+' businesses');
   assert(!(await page.locator('#browseFilterDialog').isVisible()));
   await tabs.locator(`[data-benefit-filter="${value}"]`).click();assert.equal(await page.locator('#list article').count(),1,'repeated tap retains selected scope');
  }
  await tabs.locator('[data-benefit-filter="all"]').click();assert.equal(await page.locator('#list article').count(),24);
  await page.locator(width<=900?'#businessSide>.mobileSheetGrip':'#businessSide>.menuResizeGrip').press('Home');
  if(width<=900)assert.equal(await page.locator('#businessSide').getAttribute('data-mobile-sheet-stage'),'compact');
  await page.locator('#mobileListClose').click();await page.locator('#browseShowList').click();
  const reopened=await page.locator('#businessSide').boundingBox();assert(reopened.height>=sizing.list-2,'list entry restores a usable height after minimizing');
  assert.equal(await page.locator('#mobileFilterToggle').getAttribute('aria-expanded'),'false','list entry shows businesses before secondary options');
  assert(!(await page.locator('#adminBtn').isVisible()),'reopening keeps secondary admin options collapsed');
  const firstCard=await page.locator('#list article').first().boundingBox();assert(firstCard.y<reopened.y+reopened.height-60,'business content is visible without another drag');
  assert(await tabs.isVisible(),'tabs remain visible after reopening');await pressControl('#mapMenuButton');
  assert(await page.locator('#mapMainMenu .mapWeather').isVisible(),'weather stays available from the menu with the list open');
  await pressControl('.cleanMenuHead button');
  await page.screenshot({path:path.join(out,`compact-list-${width}.png`)});
  await checkDoubleClick('#businessSide','#businessSide .mobileSideHead strong');
  await page.locator('#businessSide').evaluate(n=>{n.classList.remove('menuSized');n.style.removeProperty('--menu-height');n.scrollTop=0;});
  async function dragAt(selector,delta,hold=0){
   const box=await page.locator(selector).first().boundingBox();assert(box,'drag target visible '+selector);
   const x=box.x+Math.min(box.width/2,120),y=Math.max(10,Math.min(page.viewportSize().height-24,box.y+Math.min(box.height/2,18)));
   if(width<901){
    const cdp=await context.newCDPSession(page);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let i=1;i<=8;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-delta*i/8}]});
    if(hold)await page.waitForTimeout(hold);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
   }else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-delta,{steps:8});if(hold)await page.waitForTimeout(hold);await page.mouse.up();}
   await page.waitForTimeout(300);
  }
  // Names and actual cards, not merely the decorative grip, must expand the LIST.
  for(const selector of ['#businessSide .mobileSideHead strong','#list [data-open-business="ux-0"]']){
   await page.locator('#businessSide').evaluate(n=>{n.classList.remove('menuSized');n.style.removeProperty('--menu-height');n.scrollTop=0;});
   const before=(await page.locator('#businessSide').boundingBox()).height;
   await dragAt(selector,90);
   assert((await page.locator('#businessSide').boundingBox()).height>before+40,'any-area drag expands list: '+selector);
   assert.equal(await page.evaluate(()=>state.selected),null,'dragging name never opens detail');
  }
  await page.locator('#businessSide').evaluate(n=>{n.classList.remove('menuSized');n.style.removeProperty('--menu-height');n.scrollTop=0;});
  await page.locator('#mobileFilterToggle').click();
  assert(await page.locator('#sort').isVisible(),'unique list options remain reachable');
  assert(!await page.locator('#listCity').isVisible(),'duplicate city filter is not displayed');
  assert.equal(await page.locator('#listSharedFilters').count(),0,'duplicate filter entry is removed from options');
  await page.locator('#mobileFilterToggle').click();
  await page.locator('#businessSide').evaluate(n=>n.scrollTop=0);
  const sideBefore=await page.locator('#businessSide').evaluate(n=>({height:n.getBoundingClientRect().height,title:n.querySelector('.mobileSideHead').getBoundingClientRect().top}));
  const sideScrolled=await page.locator('#businessSide').evaluate(n=>{n.scrollTop=125;return {top:n.scrollTop,title:n.querySelector('.mobileSideHead').getBoundingClientRect().top,height:n.getBoundingClientRect().height};});
  assert(sideScrolled.top>=120,'only the outer list panel scrolls');
  assert(Math.abs(sideBefore.title-sideScrolled.title)<1,'list control bar stays anchored while content scrolls');
  assert.equal(sideBefore.height,sideScrolled.height,'content scrolling does not resize list');
  const pinnedTabs=await tabs.boundingBox(),pinnedHead=await page.locator('#businessSide .mobileSideHead').boundingBox();assert(Math.abs(pinnedTabs.y-(pinnedHead.y+pinnedHead.height))<=2,'tabs stay pinned below the title when scrolling');
  assert.equal(await page.locator('#list').evaluate(n=>getComputedStyle(n).overflowY),'visible');
  async function assertAnchored(panelSelector,headerSelector,gripSelector){
   const geometry=await page.locator(panelSelector).evaluate((p,{headerSelector,gripSelector})=>{
    const h=p.querySelector(headerSelector),g=p.querySelector(gripSelector),saved=p.scrollTop;
    const result=[0,50,125,400,100000].map(scroll=>{p.scrollTop=scroll;
     const pr=p.getBoundingClientRect(),hr=h.getBoundingClientRect(),gr=g.getBoundingClientRect();
     const control=h.querySelector('button:last-child'),cr=control.getBoundingClientRect();
     return {scroll:p.scrollTop,header:hr.top-pr.top,grip:gr.top-pr.top,gap:hr.top-gr.bottom,
       visible:cr.top>=pr.top&&cr.bottom<=pr.bottom,topmost:control.contains(document.elementFromPoint(cr.x+cr.width/2,cr.y+cr.height/2))};
    });p.scrollTop=saved;return result;
   },{headerSelector,gripSelector});
   assert(geometry.some(r=>r.scroll>100),'fixture has genuinely scrolled content');
   for(const r of geometry){
    assert(Math.abs(r.header-geometry[0].header)<1,'header fixed at scroll '+r.scroll);
    assert(Math.abs(r.grip-geometry[0].grip)<1,'grip fixed at scroll '+r.scroll);
    assert(r.gap>=-1,'grip never overlaps header');
    assert(r.visible&&r.topmost,'close/options stay visible and reachable');
   }
  }
  await assertAnchored('#businessSide','.mobileSideHead','.menuResizeGrip');
  // One resize gesture stays a resize even after reaching the upper limit.
  await page.locator('#businessSide').evaluate(n=>n.scrollTop=0);
  await page.locator('#businessSide>.menuResizeGrip').press('End');
  await page.locator('#businessSide>.menuResizeGrip').press('ArrowDown');
  await page.locator('#businessSide').evaluate(n=>n.scrollTop=40);
  await dragAt('#list [data-open-business="ux-0"]',120);
  assert.equal(await page.locator('#businessSide').evaluate(n=>n.scrollTop),40,'expanding past the upper limit does not scroll cards or add scroll inertia');
  await page.locator('#businessSide').evaluate(n=>n.scrollTop=0);
  const fullList=await page.locator('#businessSide').boundingBox();
  const listContainer=await page.locator('.content').boundingBox();
  assert(Math.abs(fullList.y-listContainer.y-14)<=2,'list can be raised close to the map top');
  const anchoredTitle=await page.locator('#businessSide>.mobileSideHead').boundingBox();
  await dragAt('#businessSide .mobileSideHead strong',55);
  assert(Math.abs((await page.locator('#businessSide').boundingBox()).height-fullList.height)<1,'expanded list stops at its upper limit');
  assert(Math.abs((await page.locator('#businessSide>.mobileSideHead').boundingBox()).y-anchoredTitle.y)<1,'title drag at the limit never pushes controls upward');
  assert(await page.locator('#businessSide .mobileSideHead strong').evaluate(n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.left+8,r.top+8))}),'map toolbar never covers the raised list title');
  assert.equal(await page.locator('#businessSide').evaluate(n=>n.scrollTop),0,'title gestures only resize, never scroll cards');
  await dragAt('#list [data-open-business="ux-0"]',55);
  assert(await page.locator('#businessSide').evaluate(n=>n.scrollTop>20),'a new gesture on cards scrolls the fully expanded list');
  await assertAnchored('#businessSide','.mobileSideHead','.menuResizeGrip');
  await page.screenshot({path:path.join(out,`pinned-list-${width}.png`)});
  await page.locator('#mobileFilterToggle').click();
  assert(await page.locator('#businessSide').evaluate(n=>n.classList.contains('mobileFiltersOpen')),'options still respond after scrolling');
  await page.locator('#mobileFilterToggle').click();
  await dragAt('#businessSide .mobileSideHead strong',-90,180);
  const loweredList=await page.locator('#businessSide').boundingBox();
  assert(Math.abs(loweredList.height-(fullList.height-90))<2,'sticky title keeps the chosen height after release: '+JSON.stringify({width,fullList,loweredList}));
  await assertAnchored('#businessSide','.mobileSideHead','.menuResizeGrip');
  await page.locator('#mobileListClose').click();
  if(width<901)await page.locator('#browseShowList').click();
  else await page.locator('#desktopListToggle').click();
  await assertAnchored('#businessSide','.mobileSideHead','.menuResizeGrip');
  await page.locator('#businessSide').evaluate(n=>n.scrollTop=0);
  await page.locator('#list [data-open-business="ux-0"]').click();
  assert(await page.locator('#detail').evaluate(n=>n.classList.contains('show')));
  assert(await page.locator('.browseNavigation').isVisible(),'list selection retains navigation');
  await page.locator('[data-browse-next]').click();assert.equal(await page.evaluate(()=>state.selected),'ux-1');
  await page.locator('[data-browse-prev]').click();assert.equal(await page.evaluate(()=>state.selected),'ux-0');
  const openedDetail=await page.locator('#detail').boundingBox();
  assert(await page.locator('#detailBody').isVisible(),'member details open expanded');
  const searchHeader=await page.locator('.top').boundingBox();
  if(width<901)assert(openedDetail.height>=page.viewportSize().height*.65&&openedDetail.y>=searchHeader.y+searchHeader.height+24,'phone details leave breathing room below search');
  else assert(openedDetail.width>=440,'desktop details have a wider reading column');
  // Photo tap opens a separate layer and never collapses the place panel.
  await page.evaluate(()=>setDetailExpanded(true));
  // One action row, with secondary choices in a modal instead of persistent rows.
  const rail=page.locator('#detail .detailQuickActions');
  const railBox=await rail.boundingBox();assert(railBox.height<=64,'all actions occupy one row');
  assert.equal(await page.locator('#detail .directionsButton').count(),1);
  const actionPalette=await page.evaluate(()=>['.directionsButton','.grabButton','.businessShareButton'].map(selector=>getComputedStyle(document.querySelector('#detail '+selector)).backgroundColor));
  assert.equal(new Set(actionPalette).size,3,'route, Grab and copy/share action surfaces are distinguishable');
  assert.equal(await page.locator('#detail [data-grab-place]').count(),1);
  assert.equal(await page.locator('#detail [data-copy-value]').count(),0,'copy options do not occupy detail rows');
  const actionBoxes=[];
  for(const control of await rail.locator('button,a').all()){
    if(!await control.isVisible())continue;
    const box=await control.boundingBox();assert(box.height>=44&&box.width>=44,'action retains a full touch target');actionBoxes.push(box);
  }
  assert(actionBoxes.every(box=>Math.abs(box.y-actionBoxes[0].y)<1),'actions never wrap');
  const firstPhoto=await page.locator('#detailBody>.placePhotos').boundingBox();
  assert(firstPhoto.y-(railBox.y+railBox.height)<=12,'photos immediately follow the action row');
  if(width===320||width===390){
    const availableScroll=await rail.evaluate(n=>n.scrollWidth-n.clientWidth);
    const cdp=await context.newCDPSession(page),x=Math.round(railBox.x+railBox.width-20),y=Math.round(railBox.y+22);
    const before=await page.locator('#detail').boundingBox();
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-i*18,y}]});await page.waitForTimeout(20);}
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();await page.waitForTimeout(200);
    if(availableScroll>1)assert(await rail.evaluate(n=>n.scrollLeft)>=Math.min(30,availableScroll-1),'horizontal finger swipe reveals remaining actions within the available overflow');
    assert(Math.abs((await page.locator('#detail').boundingBox()).height-before.height)<2,'horizontal action swipe does not resize the sheet');
    assert(!await page.locator('#businessShareDialog').evaluate(n=>n.open),'horizontal swipe never activates sharing');
  }
  await rail.evaluate(n=>n.scrollLeft=0);
  const beforeActionDrag=await page.locator('#detail').boundingBox();
  await dragAt('#detail [data-business-share]',-50,160);
  assert((await page.locator('#detail').boundingBox()).height<beforeActionDrag.height-35,'vertical drag starting on a non-editing button folds the sheet');
  assert(!await page.locator('#businessShareDialog').evaluate(n=>n.open),'vertical drag on Share moves the sheet without opening it');
  await page.evaluate(()=>setDetailExpanded(true));
  await page.screenshot({path:path.join(out,`detail-actions-${width}.png`)});
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.locator('#detail [data-business-share]').click();
  assert(await page.locator('#businessShareDialog').evaluate(n=>n.open));
  assert.equal(await page.locator('#businessShareOptions [data-copy-value]').count(),1,'one copy action supplies a clean URL for link previews');
  assert(await page.locator('#businessShareOptions button:visible').count()<=4,'card, link, image and at most one app share');
  assert(await page.locator('#businessShareHint').isVisible(),'card and link usage guidance');
  assert(await page.locator('#businessShareOptions [data-card-copy]').isVisible());
  assert(await page.locator('#businessShareOptions [data-card-save]').isVisible());
  await page.screenshot({path:path.join(out,`detail-share-${width}.png`)});
  for(const button of await page.locator('#businessShareOptions [data-copy-value]').all()){
    const value=decodeURIComponent(await button.getAttribute('data-copy-value'));assert.match(value,/^https:\/\/viettrip-vietnam-map\.pages\.dev\/share\/place\/[a-zA-Z0-9_-]+\?v=3$/);await button.click();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),value,'copy targets the selected business');
  }
  await page.locator('#businessShareClose').click();
  assert(!await page.locator('#businessShareDialog').evaluate(n=>n.open));
  assert(await page.locator('#detail [data-business-share]').evaluate(n=>n===document.activeElement),'closing share restores focus');
  await page.locator('#detail [data-business-share]').click();await page.keyboard.press('Escape');
  assert(!await page.locator('#businessShareDialog').evaluate(n=>n.open));
  assert(await page.locator('#detailBody').isVisible(),'Escape only closes sharing');
  await page.locator('#detail [data-business-share]').click();await page.goBack();
  await page.waitForFunction(()=>!document.getElementById('businessShareDialog').open);
  assert(await page.locator('#detailBody').isVisible(),'Back only closes sharing');
  const readingPanel=await page.locator('#detail').boundingBox(),readingMap=await page.locator('.mapwrap').boundingBox();
  assert(readingPanel.y<=readingMap.y+readingMap.height*.23,'expanded detail uses the upper reading space on both layouts');
  const heading=await page.locator('#detail .detailHeader').boundingBox(),closeButton=await page.locator('#detailCloseBtn').boundingBox();
  assert(heading.y+heading.height-readingPanel.y<=90,'short business title leaves a compact anchored header');
  assert(closeButton.width>=44&&closeButton.height>=44,'compact header retains a usable close target');
  async function checkDetailReading(label){
   const panel=page.locator('#detail');
   // Every intermediate sheet moves first, even when marked expanded.
   await page.locator('#detail>.detailResizeHandle').press('End');
   await page.locator('#detail>.detailResizeHandle').press('ArrowDown');
   await page.locator('#detail>.detailResizeHandle').press('ArrowDown');
   const before=await panel.evaluate(p=>{p.scrollTop=80;const r=p.getBoundingClientRect();return {height:r.height,top:r.top,scroll:p.scrollTop};});
   assert.equal(before.scroll,80,label+' has enough real content to read');
   async function swipe(delta){
    const point=await panel.evaluate(p=>{const r=p.getBoundingClientRect(),h=p.querySelector('.detailHeader').getBoundingClientRect();return {x:r.left+Math.min(r.width/2,120),y:Math.max(h.bottom+24,r.top+r.height/2)};});
    const {x,y}=point;
    if(width<901){
     const cdp=await context.newCDPSession(page);
     await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
     for(let i=1;i<=8;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-delta*i/8}]});
     await page.waitForTimeout(160);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
    }else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-delta,{steps:8});await page.waitForTimeout(160);await page.mouse.up();}
    await page.waitForTimeout(280);
   }
   await swipe(-50);
   const folded=await panel.boundingBox();
   assert(Math.abs(folded.height-(before.height-50))<3,label+' slow body pull stays where released');
   await swipe(50);
   assert(Math.abs((await panel.boundingBox()).height-before.height)<3,label+' body drag raises the intermediate sheet');
   // At maximum, content scrolls until its top; further downward drag folds.
   await page.locator('#detail>.detailResizeHandle').press('End');
   await panel.evaluate(p=>p.scrollTop=80);
   const maximum=await panel.boundingBox();
   const readingStart=await panel.evaluate(p=>{const r=p.getBoundingClientRect(),h=p.querySelector('.detailHeader').getBoundingClientRect(),x=r.left+Math.min(r.width/2,120),y=Math.max(h.bottom+24,r.top+r.height/2);return {scroll:p.scrollTop,maxScroll:p.scrollHeight-p.clientHeight,height:r.height,ariaMax:p.querySelector('.detailResizeHandle').getAttribute('aria-valuemax'),point:{x,y},target:document.elementFromPoint(x,y)?.outerHTML.slice(0,300)};});
   await swipe(-50);
   const readingEnd=await panel.evaluate(p=>({height:p.getBoundingClientRect().height,scroll:p.scrollTop}));
   assert(Math.abs(readingEnd.height-maximum.height)<2,label+' reads back without folding before content reaches top '+JSON.stringify({readingStart,readingEnd,maximum}));
   assert(Math.abs(await panel.evaluate(p=>p.scrollTop)-30)<3,label+' body content scrolls toward top');
   await swipe(-70);
   assert.equal(await panel.evaluate(p=>p.scrollTop),0,label+' reaches the content top');
   assert(Math.abs((await panel.boundingBox()).height-maximum.height)<3,label+' reading gesture never unexpectedly folds at the top');
   await page.locator('#detail>.detailResizeHandle').press('End');
   await swipe(70);
   assert(await panel.evaluate(p=>p.scrollTop)>50,label+' scrolls forward at full height');
   assert(Math.abs((await panel.boundingBox()).height-maximum.height)<2,label+' reading at maximum preserves sheet height');
   await assertAnchored('#detail','.detailHeader','.detailResizeHandle');
   await panel.evaluate(p=>p.scrollTop=0);
   await page.screenshot({path:path.join(out,`detail-scroll-${label}-${width}.png`)});
  }
  await checkDetailReading('member');
  await page.evaluate(()=>setDetailExpanded(true));
  const detailBefore=await page.locator('#detail').evaluate(n=>({height:n.getBoundingClientRect().height,title:n.querySelector('.detailHeader').getBoundingClientRect().top}));
  const detailAfter=await page.locator('#detail').evaluate(n=>{n.scrollTop=100;return {height:n.getBoundingClientRect().height,title:n.querySelector('.detailHeader').getBoundingClientRect().top,top:n.scrollTop};});
  assert(detailAfter.top>=95,'detail panel itself scrolls');
  assert(Math.abs(detailBefore.title-detailAfter.title)<1,'detail title and close stay anchored while content scrolls');
  assert.equal(detailBefore.height,detailAfter.height,'detail native scroll keeps panel height');
  assert.equal(await page.locator('#detailBody').evaluate(n=>getComputedStyle(n).overflowY),'visible');
  await assertAnchored('#detail','.detailHeader','.detailResizeHandle');
  await page.locator('#detail').evaluate(n=>n.scrollTop=0);
  // Exercise real browser input, not only programmatic scrollTop assignments.
  const titleRect=await page.locator('#detail .detailHeader').boundingBox();
  if(width<901){
    const cdp=await context.newCDPSession(page),x=Math.round(titleRect.x+18),y=Math.round(titleRect.y+12);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*6}]});await page.waitForTimeout(20);}
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
  }else{
    await page.mouse.move(titleRect.x+18,titleRect.y+12);await page.mouse.wheel(0,100);
  }
  await page.waitForTimeout(200);
  if(width<901)assert(await page.locator('#detail').evaluate(n=>n.getBoundingClientRect().height)>detailBefore.height,'touch starting on business title expands the whole panel');
  else assert(await page.locator('#detail').evaluate(n=>n.scrollTop>30),'desktop wheel continues scrolling');
  await assertAnchored('#detail','.detailHeader','.detailResizeHandle');
  await page.screenshot({path:path.join(out,`pinned-detail-${width}.png`)});
  await page.locator('#detail>.detailResizeHandle').press('End');
  const tallestDetail=await page.locator('#detail').boundingBox();
  assert(Math.abs(tallestDetail.y-(width<901?searchHeader.y+searchHeader.height+8:readingMap.y+14))<=2,'maximized detail stays below the search header');
  await assertAnchored('#detail','.detailHeader','.detailResizeHandle');
  assert(await page.locator('#detail .detailName').evaluate(n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.left+8,r.top+8))}),'map controls never cover the maximized business title');
  await page.screenshot({path:path.join(out,`detail-reading-space-${width}.png`)});
  await page.locator('#detail').evaluate(n=>n.scrollTop=0);
  await dragAt('.placePhotos img',-65,160);
  assert((await page.locator('#detail').boundingBox()).height<tallestDetail.height-50,'photo drag folds the sheet');
  assert(!await page.locator('#memberPhotoViewer').evaluate(n=>n.open),'photo DRAG does not open the viewer');
  await checkDoubleClick('#detail','#detail .detailHeader h2');
  await page.locator('.placePhotos a').first().click();
  assert(await page.locator('#memberPhotoViewer').evaluate(n=>n.open));
  assert.equal(await page.evaluate(()=>state.selected),'ux-0');
  await checkDoubleClick('#memberPhotoViewer','#memberPhotoCount');
  await page.locator('#memberPhotoNext').click();assert.match(await page.locator('#memberPhotoCount').innerText(),/2 \/ 2/);
  await page.locator('#memberPhotoClose').click();
  assert(await page.locator('#detailBody').isVisible());
  await page.locator('#detailCloseBtn').click();
  if(width<901)assert(await page.locator('#businessSide').evaluate(n=>n.classList.contains('mobileOpen')),'X restores original business list');
  assert.match(await page.locator('#list .cardBenefit').first().innerText(),/숙소 2박/);
  // List scroll position survives opening and closing a business further down.
  const scroll=await page.locator('#businessSide').evaluate(n=>{n.scrollTop=300;return n.scrollTop;});
  assert(scroll>0,'restore test uses the actual outer scroll container');
  await page.evaluate(()=>MapUX.openBusiness('ux-4','list'));
  await page.locator('#detailCloseBtn').click();
  assert.equal(await page.locator('#businessSide').evaluate(n=>n.scrollTop),scroll,'whole-list scroll restored');
  if(width<901)await page.evaluate(()=>closeMobileBusinessList());
  // Each nearby origin gives the same informative cards and seamless detail navigation.
  for(const kind of ['current','stay','manual']){
   await page.evaluate(kind=>{state.nearby={lat:10.77,lng:106.7,name:kind==='stay'?'내 숙소':'현재 위치',kind,radius:1000};state.city='all';state.sort='distance';state.selected=null;closeMobileBusinessList();if(!isMobileMapLayout()&&!document.querySelector('.content').classList.contains('desktopListCollapsed'))document.getElementById('desktopListToggle').click();renderAll();},kind);
   assert(await page.locator('#nearbyResults').isVisible());
   assert.match(await page.locator('#nearbyResultCards').innerText(),/회원 평가|직선/);
   assert.match(await page.locator('#nearbyResultCards').innerText(),/숙소 2박/);
   const nearbyHeight=await page.locator('#nearbyResults').evaluate(n=>n.getBoundingClientRect().height);
   assert(nearbyHeight<=166,'nearby defaults to one readable card row and direct controls');
   assert(await page.locator('#nearbyResultsRadius').isVisible());
   assert(await page.locator('.nearbyResultCard').evaluateAll(cards=>cards.every(card=>card.querySelector('strong').getBoundingClientRect().top-card.getBoundingClientRect().top<16)),'long benefits cannot push neighboring titles below the fold');
   assert(await page.locator('#nearbyAllResults').isVisible());
   assert(await page.locator('#nearbyResultsClear').isVisible());
   assert(!await page.locator('.mapRegisterAction').isVisible(),'register cannot cover nearby cards');
   await page.locator('#nearbyResultsRadius').selectOption('500');
   assert.equal(await page.locator('#nearbyRadius').inputValue(),'500');
   await page.locator('#nearbyResultsRadius').selectOption('1000');
   const criteria=await page.evaluate(()=>JSON.stringify([state.nearby,state.city,state.cat,state.sub,state.query,state.benefitFilter,state.sort]));
   await page.locator('#nearbyCollapse').click();
   assert(!await page.locator('#nearbyResultsBody').isVisible());
   assert(await page.locator('#nearbyResults').evaluate(n=>n.getBoundingClientRect().height<=54));
   await page.evaluate(()=>renderAll());
   assert(!await page.locator('#nearbyResultsBody').isVisible(),'rerender does not undo collapse');
   if(kind==='stay')await page.screenshot({path:path.join(out,`nearby-collapsed-${width}.png`)});
   await page.locator('#nearbyClose').click();
   assert(!await page.locator('#nearbyResults').isVisible());
   assert(await page.locator('#nearbyReopen').isVisible(),'small reopen action remains accessible');
   await page.evaluate(()=>renderAll());
   assert(!await page.locator('#nearbyResults').isVisible(),'rerender does not reopen a dismissed tray');
   assert.equal(await page.evaluate(()=>JSON.stringify([state.nearby,state.city,state.cat,state.sub,state.query,state.benefitFilter,state.sort])),criteria,'collapse/close never clears origin, pins or filters');
   await page.locator('#nearbyReopen').click();
   assert(await page.locator('#nearbyResultsBody').isVisible());
   const grip=await page.locator('#nearbyResizeGrip').boundingBox();
   if(width<901){
    const cdp=await context.newCDPSession(page),x=Math.round(grip.x+grip.width/2),y=Math.round(grip.y+grip.height/2);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+135}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await cdp.detach();
   }else{await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2);await page.mouse.down();await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2+135,{steps:8});await page.mouse.up();}
   assert(!await page.locator('#nearbyResultsBody').isVisible(),'drag down folds nearby results');
   await page.locator('#nearbyCollapse').click();
   assert(await page.locator('#nearbyResultsBody').isVisible());
   const smallNearby=(await page.locator('#nearbyResults').boundingBox()).height;
   await dragAt('#nearbyResultCards .nearbyResultCard',65);
   assert((await page.locator('#nearbyResults').boundingBox()).height>smallNearby+30,'swipe on nearby business card expands panel instead of opening it');
   assert.equal(await page.evaluate(()=>state.selected),null);
   await dragAt('#nearbyResultsTitle',-250);
   assert(!await page.locator('#nearbyResultsBody').isVisible(),'nearby TITLE also folds panel');
   await page.locator('#nearbyCollapse').click();
   if(kind==='stay')await page.screenshot({path:path.join(out,`nearby-${width}.png`)});
   if(kind==='manual')await checkDoubleClick('#nearbyResults','#nearbyResultsTitle');
   await page.locator('[data-nearby-business="ux-0"]').click();
   await page.locator('[data-browse-next]').click();
   await page.locator('#detailCloseBtn').click();
   assert(await page.locator('#nearbyResults').isVisible(),'close restores nearby cards');
  }
  // Review editor has a visible close and a large viewport; closing is not saving.
  await page.evaluate(()=>{state.selected='ux-0';renderDetail();openReview();});
  assert(await page.locator('#reviewEditorClose').isVisible(),'review has explicit close');
  const reviewBox=await page.locator('#reviewModal .modal').boundingBox();
  assert(reviewBox.height>=Math.min(820,page.viewportSize().height*.86),'larger review editing area');
  assert.equal(await page.locator('#reviewModal .menuResizeGrip').count(),0,'writing is not intercepted by resizing');
  await page.locator('#rText').fill('취소할 임시 문장');
  await checkDoubleClick('#reviewModal .modal','#reviewEditorTitle');
  assert.equal(await page.locator('#rText').inputValue(),'취소할 임시 문장','resizing preserves review draft');
  const editingHeight=(await page.locator('#reviewModal .modal').boundingBox()).height;
  await page.locator('#rText').dblclick();assert.equal((await page.locator('#reviewModal .modal').boundingBox()).height,editingHeight,'text selection never resizes editor');
  await page.screenshot({path:path.join(out,`review-editor-${width}.png`)});
  await page.locator('#reviewEditorClose').click();
  assert.equal(await page.evaluate(()=>testData.reviews[0].text),'사진과 후기를 함께 확인하는 테스트입니다.','close does not change saved text');
  // Save explicitly targets the editor's business even when a map callback selects another place.
  await page.evaluate(()=>{
   openReview();window.__savedFunctions={supaRpc,uploadSelectedReviewPhotos,fetchSharedDb,saveDb};
   window.__writes=[];supaRpc=async(name,args)=>{window.__writes.push({name,args});return 'review-1';};
   uploadSelectedReviewPhotos=()=>new Promise(resolve=>window.__finishUpload=resolve);
   fetchSharedDb=async()=>testData;saveDb=()=>{};
   window.__savePromise=saveReview();state.selected='ux-1';
   closeModalById('reviewModal');
  });
  assert(await page.locator('#reviewModal').evaluate(n=>n.classList.contains('open')),'busy save cannot be dismissed and reset');
  await page.evaluate(()=>{window.__finishUpload(['https://fixture.invalid/photo3.png']);return window.__savePromise;});
  assert.equal(await page.evaluate(()=>window.__writes[0].args.p_place_id),'ux-0','save cannot overwrite another selected business');
  assert.equal(await page.evaluate(()=>window.__writes[0].args.p_body),'사진과 후기를 함께 확인하는 테스트입니다.');
  await page.evaluate(()=>{({supaRpc,uploadSelectedReviewPhotos,fetchSharedDb,saveDb}=window.__savedFunctions);closeDetailPanel();});
  // Admin is a role, never an ordinary rank; native scrolling does not resize membership.
  await page.evaluate(()=>{state.isAdmin=true;syncAdminButton();});
  assert.equal(await page.locator('#openMapMembership').isVisible(),false,'operator banner stays out of the header');
  assert(await page.locator('.communityStats').isVisible(),'operator can see dashboard counts');
  await page.locator('#browseShowList').click();await page.locator('#mobileFilterToggle').click();
  await page.locator('#openOperatorTools').click();
  assert(await page.locator('#operatorDialog').isVisible());
  assert.equal(await page.locator('#memberDialog').isVisible(),false);
  assert(await page.locator('#operatorPlaces').isVisible());
  assert(await page.locator('#memberModerationLoad').isVisible());
  assert.match(await page.locator('#memberModeration').innerText(),/접수된 정보 수정 제안이 없습니다/);
  assert.equal(await page.locator('#operatorDialog .menuResizeGrip').count(),0);
  const before=await page.locator('#operatorDialog').evaluate(n=>n.getBoundingClientRect().height);
  await page.locator('#operatorDialog .operatorBody').evaluate(n=>n.scrollTop=180);
  assert.equal(await page.locator('#operatorDialog').evaluate(n=>n.getBoundingClientRect().height),before);
  await page.locator('#operatorDialog .operatorBody').evaluate(n=>n.scrollTop=0);
  await checkDoubleClick('#operatorDialog','#operatorTitle');
  await page.screenshot({path:`test-results/operator-${width}.png`});
  await page.locator('#operatorClose').click();
  await page.evaluate(()=>{state.isAdmin=false;syncAdminButton();});
  assert.equal(await page.locator('.communityStats').isVisible(),false,'logout removes dashboard counts');
  assert.match(await page.locator('#memberBarRank').innerText(),/이등병/,await page.locator('#memberStatus').innerText());
  // Global search works even with nearby active; registration CTA remains outside scroll body.
  await page.locator('#searchInput').fill('검색한 새 업소');
  await page.waitForTimeout(420);
  await page.locator('.placeSearchOption').first().click();
  assert(await page.locator('#registerSearchPlace').isVisible());
  assert.equal(await page.locator('#detailBody #registerSearchPlace').count(),0);
  await page.screenshot({path:path.join(out,`search-${width}.png`)});
  await page.locator('#registerSearchPlace').click();
  assert(await page.locator('#placeModal').evaluate(n=>n.classList.contains('open')));
  assert.equal(await page.locator('#pName').inputValue(),'검색한 새 업소');
  await checkDoubleClick('#placeModal .modal','#placeModal h3');
  assert.equal(await page.locator('#pName').inputValue(),'검색한 새 업소','resizing preserves registration draft');
  // A Chrome profile used to combine unowned venue fields with map selectors
  // (including "경계 불러오기…") into a false personal address. Native browser
  // save bubbles depend on profile settings; verify form isolation and UX here.
  const venueForm=await page.locator('#placeEditorForm').evaluate(form=>({
    fields:['pName','pArea','pAddress','pNickname'].map(id=>({id,owner:document.getElementById(id).form?.id})),
    autocomplete:form.autocomplete,
    unrelated:[...form.elements].filter(el=>['adminRegionSelect','searchInput','rName'].includes(el.id)).length
  }));
  assert.equal(venueForm.autocomplete,'off');assert.equal(venueForm.unrelated,0);
  assert(venueForm.fields.every(field=>field.owner==='placeEditorForm'),'only venue fields belong to the registration form');
  const registrationOriginal=await page.evaluate(()=>JSON.stringify(testData));
  const registrationUrl=page.url();
  await page.locator('#pName').press('Enter');
  assert.equal(page.url(),registrationUrl,'Enter must not navigate or submit venue data');
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),registrationOriginal,'Enter must not register an incomplete draft');
  assert(await page.locator('#placeModal').isVisible());
  await page.locator('#placeModal [data-close="placeModal"]').click();
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),registrationOriginal,'cancel preserves places and reviews');
  // Failed lookup still offers a manual form, without assigning the map center as location.
  await page.locator('#searchInput').fill('직접 등록할 업소');
  await page.locator('#searchRegisterManually').click();
  assert.equal(await page.locator('#pName').inputValue(),'직접 등록할 업소');
  assert.equal(await page.evaluate(()=>state.clickLatLng),null);
  await page.evaluate(()=>closeModalById('placeModal'));
  await page.evaluate(()=>PlaceSearch.openGoogle({placeId:'reading-google',name:'UNAGI STATION - Japanese Fresh Grilled Eel - 新鮮焼日本鰻魚 - 신선한 장어구이 - Cơm lươn Nhật tươi nướng than.'}));
  assert.match(await page.locator('#detail h2').innerText(),/UNAGI STATION.*신선한 장어구이/,'loaded details retain the long multilingual test name');
  const googleReading=await page.locator('#detail').boundingBox();
  if(width<901)assert(googleReading.height>=page.viewportSize().height*.65&&googleReading.y>=searchHeader.y+searchHeader.height+24,'Google details keep search visible with the same initial gap');
  else assert(googleReading.width>=440,'Google details share the wider desktop column');
  await page.screenshot({path:path.join(out,`detail-large-google-${width}.png`)});
  await page.locator('#detail .externalInfo>div').first().scrollIntoViewIfNeeded();
  const address=await page.locator('#detail .externalInfo>div').first().boundingBox();
  assert(address.y+address.height<=googleReading.y+googleReading.height,'address remains reachable below photos and the long title');
  await page.locator('#detail .externalInfo summary').click();
  await checkDetailReading('google');
  await page.locator('#detail').evaluate(p=>p.scrollTop=140);
  await page.evaluate(()=>PlaceSearch.openGoogle({placeId:'reading-next',name:'다음 Google 장소'}));
  assert.equal(await page.locator('#detail').evaluate(p=>p.scrollTop),0,'switching Google places starts from the top');
  await page.evaluate(()=>{closeDetailPanel();renderAll();});
  if(width>900){
   await page.evaluate(()=>setMobileLegendExpanded(true));
   await checkDoubleClick('#areaLegend','#areaLegendTitle');
   await page.locator('#openAreaDirectory').click();
   await checkDoubleClick('#areaPanel','#areaPanelTitle');await page.locator('#areaPanelClose').click();
   await page.evaluate(()=>setMobileLegendExpanded(false));
  }
  // AI keeps member contributions first and adds attributed Google discoveries.
  await page.evaluate(()=>document.activeElement?.blur());
  await page.waitForTimeout(180); // Compare resting styles after the focus transition.
  const searchBox=await page.locator('.top .search').boundingBox(),aiBox=await page.locator('.aiComposer').boundingBox();
  assert(aiBox.y>=searchBox.y+searchBox.height,'AI composer sits below the existing search');
  assert(aiBox.x>=0&&aiBox.x+aiBox.width<=width+1,'composer fits the viewport');
  assert.equal(aiBox.height,34,'search and question rows use the slimmer height');
  assert(Math.abs(searchBox.width-aiBox.width)<1&&Math.abs(searchBox.height-aiBox.height)<1,'both search boxes use identical dimensions');
  const geometry=await page.evaluate(()=>['.top .search','.aiComposer'].map(selector=>{const css=getComputedStyle(document.querySelector(selector));return [css.borderRadius,css.backgroundColor,css.borderColor]}));
  assert.equal(geometry[0][0],geometry[1][0],'both search boxes share shape');
  assert.notEqual(geometry[0][1],geometry[1][1],'AI composer is visually distinct from normal search');
  await page.locator('#browseShowList').click();
  assert(await page.locator('#businessSide').isVisible(),'reproduce search with an existing list');
  const beforeSearchScope=await page.evaluate(()=>JSON.stringify([state.city,state.cat,state.sub,state.ratingFilter,state.benefitFilter,state.nearby]));
  await page.locator('#aiMapQuestion').focus();
  assert(await page.locator('#aiMapExamples').isVisible());
  assert(!await page.locator('#businessSide').isVisible(),'AI search closes the old business list on every layout');
  assert(!await page.locator('#areaLegend').isVisible(),'nearby toolbar cannot cover AI results');
  assert.equal(await page.evaluate(()=>JSON.stringify([state.city,state.cat,state.sub,state.ratingFilter,state.benefitFilter,state.nearby])),beforeSearchScope,'search focus preserves browsing filters');
  await page.goBack();await page.waitForFunction(()=>document.getElementById('aiMapPanel').hidden);
  assert(!await page.locator('#businessSide').isVisible(),'Back does not resurrect an unrelated list');
  await page.locator('#aiMapQuestion').focus();
  const sampleCalls=await page.evaluate(()=>window.aiQuestionCalls);
  if(width<901)await page.locator('#aiMapExamples button').first().tap();else await page.locator('#aiMapExamples button').first().click();
  assert.equal(await page.evaluate(()=>window.aiQuestionCalls),sampleCalls+1,'sample tap submits immediately');
  assert.match(await page.locator('#aiMapQuestion').inputValue(),/여자친구.*분위기 좋은 바/);
  await page.locator('#aiMapQuestion').fill('호치민 혜택 있는 카페 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiResult').waitFor();
  assert.equal(await page.locator('.aiResult').count(),1,'AI conditions search real fixture records');
  assert.equal(await page.locator('#aiMapExamples').isVisible(),false,'examples do not cover results');
  assert.match(await page.locator('.aiResult').innerText(),/혜택 있는 카페/);
  assert.equal(await page.locator('.aiResult .aiBenefit').count(),1,'actual benefit has its own badge');
  assert.equal(await page.locator('.aiResult .aiRecommended').count(),1,'actual recommendation has its own badge');
  await page.screenshot({path:path.join(out,`ai-search-${width}.png`)});
  assert(!await page.locator('#businessSide').isVisible(),'loaded results still own the reading space');
  if(width<901)await page.locator('.aiResult').tap();else await page.locator('.aiResult').click();
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);
  assert.match(await page.locator('#detail').innerText(),/혜택 있는 카페/);
  await page.waitForTimeout(300);
  assert(await page.locator('#detail').isVisible(),'selected detail does not disappear');
  await page.locator('#aiMapQuestion').focus();
  assert(!await page.locator('#detail').isVisible(),'a new search closes the previous detail');
  await page.locator('#searchInput').fill('혜택 있는 카페');
  assert(!await page.locator('#aiMapPanel').isVisible(),'ordinary search replaces AI results');
  assert(await page.locator('#placeSearchResults').isVisible());
  assert(!await page.locator('#businessSide').isVisible());
  // On narrow screens the dropdown covers this map button; close it first,
  // exactly as a user would, rather than force-clicking through the results.
  await page.locator('#searchInput').press('Escape');
  await page.locator('#browseShowList').click();
  assert(await page.locator('#businessSide').isVisible(),'explicit list entry remains available');
  assert(!await page.locator('#placeSearchResults').isVisible(),'opening the list dismisses suggestions');
  await page.evaluate(()=>closeDetailPanel());
  await page.evaluate(()=>{testData.places.push(...Array.from({length:12},(_,i)=>({id:'ai-hanoi-'+i,name:'하노이 등록 식당 '+i,category:'restaurant',subcategory:'베트남',area:'하노이',address:'Hà Nội, Việt Nam',lat:21.03,lng:105.84,initialRating:i%2?5:4,memberBenefit:i===0,benefitText:i===0?'회원 음료 혜택':'',tags:[]})),{id:'ai-bar-mood',googlePlaceId:'google-mood',name:'데이트 바',category:'bar',subcategory:'루프탑 바',area:'호치민',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,description:'분위기가 좋고 데이트하기 좋아요',initialRating:4},{id:'ai-bar-plain',googlePlaceId:'google-plain',name:'테스트 일반 바',category:'bar',subcategory:'펍',area:'호치민',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:5});});
  await page.locator('#aiMapQuestion').fill('하노이에서 회원들이 강추한 식당 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('#aiMapStatus').textContent.includes('모든 조건'));
  assert.equal(await page.locator('.aiResult').count(),0,'explicit endorsement request never falls back to unendorsed places');
  assert.equal(await page.locator('#aiGoogleSection').count(),0,'Google cannot prove member endorsements');
  await page.locator('#aiMapQuestion').fill('하노이 식당 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiResult').first().waitFor();
  assert.equal(await page.locator('.aiResult').count(),12,'generic restaurant request still lists all matching places');
  assert.match(await page.locator('#aiMapTitle').innerText(),/추천.*12곳/);
  assert.equal(await page.locator('.aiResult .aiRecommended').count(),0,'alternatives cannot acquire fake 강추 badges');
  assert.equal(await page.locator('.aiResult .aiBenefit').count(),1);
  await page.screenshot({path:path.join(out,`ai-fallback-${width}.png`)});
  const aiHeaderY=(await page.locator('.aiPanelHead').boundingBox()).y;
  await page.locator('.aiResult').last().scrollIntoViewIfNeeded();
  assert(Math.abs((await page.locator('.aiPanelHead').boundingBox()).y-aiHeaderY)<2,'result title and close stay anchored when scrolling');
  await page.locator('.aiResult').last().click();
  assert.match(await page.locator('#detail').innerText(),/하노이 등록 식당/);
  await page.evaluate(()=>closeDetailPanel());
  await page.locator('#aiMapQuestion').fill('오늘 여자친구와 갈만한 1군에서 분위기 좋은 바를 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiResult').first().waitFor();
  assert.equal(await page.locator('.aiResult').count(),2,'atmosphere preferences rank instead of blocking results');
  assert.match(await page.locator('.aiResult').first().innerText(),/데이트 바/);
  assert.match(await page.locator('#aiMapStatus').innerText(),/오늘 영업시간을 확인/);
  await page.waitForFunction(()=>document.querySelectorAll('.aiHours-open').length===2);
  assert.match(await page.locator('.aiHours').first().innerText(),/지금 영업 중[\s\S]*24시간[\s\S]*Google Maps/);
  await page.screenshot({path:path.join(out,`ai-hours-${width}.png`)});
  if(width<901)await page.locator('#aiMapClear').tap();else await page.locator('#aiMapClear').click();
  assert.equal(await page.locator('#aiMapQuestion').inputValue(),'');
  assert.equal(await page.locator('#aiMapClear').isVisible(),false);
  assert.equal(await page.locator('.aiResult').count(),0);
  assert(await page.locator('#aiMapExamples').isVisible());
  await page.locator('#aiMapQuestion').fill('12군 왁싱샵 추천해줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiGoogleResult').first().waitFor();
  assert.equal(await page.locator('.aiMemberResult').count(),0,'Google discovery works with zero member matches');
  assert.equal(await page.locator('.aiGoogleResult').count(),3,'exclude low ratings and other districts');
  assert.match(await page.locator('.aiGoogleResult').first().innerText(),/Waxing A[\s\S]*Google ★ 4.9[\s\S]*100개/);
  assert.equal(await page.locator('.aiGoogleResult .aiRecommended,.aiGoogleResult .aiBenefit').count(),0,'never invent member benefits for Google discoveries');
  if(width<901)await page.locator('.aiGoogleResult').first().tap();else await page.locator('.aiGoogleResult').first().click();
  await page.waitForFunction(()=>document.querySelector('#detail').textContent.includes('Waxing A'));
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false,'one tap opens the external detail');
  await page.waitForTimeout(200);assert(await page.locator('#detail').isVisible(),'external details remain open');
  await page.evaluate(()=>{closeDetailPanel();testData.places.push({id:'wax-member',googlePlaceId:'google-wax-registered',name:'회원 왁싱샵',category:'spa',subcategory:'스파',address:'Quận 12, Hồ Chí Minh, Vietnam',area:'호치민',lat:10.867,lng:106.654,initialRating:4});});
  await page.locator('#aiMapQuestion').focus();
  await page.locator('#aiMapQuestion').fill('12군 왁싱샵 추천해주세요');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiGoogleResult').first().waitFor();
  assert.equal(await page.locator('.aiMemberResult').count(),1);
  assert.equal(await page.locator('.aiGoogleResult').count(),2,'same Google place is not repeated');
  assert.match(await page.locator('.aiResult').first().innerText(),/회원 왁싱샵[\s\S]*회원 등록/);
  const colors=await page.evaluate(()=>['.aiMemberResult','.aiGoogleResult'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor));
  assert.notEqual(colors[0],colors[1],'member results have a distinct subtle tint');
  await page.screenshot({path:path.join(out,`ai-google-${width}.png`)});
  await page.evaluate(()=>{testData.places.push(...[['fr-local','프랑스 등록 식당','프랑스',false],['fr-benefit','프랑스 강추 제휴','프랑스',true],['fr-wrong-k','노출 금지 한식 강추 제휴','한식',true],['fr-wrong-v','노출 금지 베트남 강추 제휴','베트남',true]].map(([id,name,subcategory,promoted])=>({id,name,category:'restaurant',subcategory,area:'호치민',address:'Quận 1, Hồ Chí Minh, Vietnam',lat:10.779,lng:106.702,description:'조용한 식당',initialRating:promoted?5:4,memberBenefit:promoted,tags:promoted?['강추업소']:[]})));});
  await page.locator('#aiMapQuestion').fill('여자친구와 갈만한 조용한 프랑스 식당 추천해줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiGoogleResult').first().waitFor();
  assert.equal(await page.locator('.aiMemberResult').count(),2,'only French member restaurants qualify');
  assert.equal(await page.locator('.aiGoogleResult').count(),2,'French Google type is checked after text search');
  assert(!(await page.locator('#aiMapResults').innerText()).includes('노출 금지'));
  assert(!(await page.locator('#aiMapResults').innerText()).includes('잘못된'));
  assert.match(await page.locator('#aiMapStatus').innerText(),/프랑스/);
  assert.equal(await page.locator('.aiMemberResult .aiRecommended').count(),1,'endorsement remains visible for eligible French restaurants');
  assert.equal(await page.locator('.aiMemberResult .aiBenefit').count(),1);
  const request=await page.evaluate(()=>window.aiGoogleRequests.at(-1));assert.equal(request.includedType,'french_restaurant');assert.equal(request.useStrictTypeFiltering,true);
  await page.screenshot({path:path.join(out,`ai-french-${width}.png`)});
  const googleCalls=await page.evaluate(()=>window.aiGoogleRequests.length);
  await page.locator('#aiMapQuestion').fill('회원 강추 제휴 프랑스 식당 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.aiMemberResult')?.textContent.includes('프랑스 강추 제휴'));
  assert.equal(await page.locator('.aiResult').count(),1,'all requested conditions are intersected');
  assert.equal(await page.evaluate(()=>window.aiGoogleRequests.length),googleCalls,'no external request for unverified community benefits');
  await page.locator('#aiMapQuestion').fill('프랑스 식당에서 동태탕 먹을 곳 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.aiGoogleStatus')?.textContent.includes('찾지 못'));
  assert.equal(await page.locator('.aiResult').count(),0,'no cuisine or menu fallback when no exact match exists');
  await page.evaluate(()=>{testData.places.push(...[
   {id:'room-known',name:'별실 안내 회원 한식당',description:'별실 완비',memberBenefit:true,tags:['강추업소']},
   {id:'room-unknown',name:'룸 정보 없는 회원 한식당',description:'한식 메뉴',memberBenefit:true,tags:['강추업소']},
   {id:'room-no',name:'노출 금지 룸 없는 식당',description:'룸이 없습니다'},
   {id:'room-wrong',name:'노출 금지 베트남 룸 식당',description:'별실 완비',subcategory:'베트남'}
  ].map(p=>({category:'restaurant',subcategory:'한식',address:'Quận 2, Hồ Chí Minh, Vietnam',area:'호치민',lat:10.803,lng:106.732,initialRating:4,...p})));});
  await page.locator('#aiMapQuestion').fill('오늘 2군에서 여자친구와 갈건데 룸이 있는 한식당 추천해');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('#aiGoogleRoomUnknown .aiResult').first().waitFor();
  assert.equal(await page.locator('.aiMemberResult').count(),2);
  assert.equal(await page.locator('.aiGoogleResult').count(),2);
  assert.match(await page.locator('.aiRoomCredit').innerText(),/Google 후기 작성자/);
  assert.match(await page.locator('#aiMapTitle').innerText(),/룸 안내 2곳 · 문의 필요 2곳/);
  assert.equal(await page.locator('#aiRoomUnknownSection .aiResult').count(),2);
  assert.equal(await page.locator('#aiRoomUnknownSection .aiBenefit,#aiRoomUnknownSection .aiRecommended').count(),0);
  assert.equal(await page.locator('.aiMemberResult .aiBenefit').count(),1,'only verified room is promoted');
  assert.match(await page.locator('.aiResult').nth(1).innerText(),/별실 안내 Google/,'verified room precedes inquiry leads regardless of source');
  assert(!(await page.locator('#aiMapResults').innerText()).includes('노출 금지'));
  const roomBounds=await page.locator('#aiMapPanel').boundingBox();assert(roomBounds.x>=-1&&roomBounds.x+roomBounds.width<=width+1,'room groups fit mobile and desktop');
  await page.screenshot({path:path.join(out,`ai-room-${width}.png`)});
  const candidate=page.locator('[data-place-id="room-unknown"]');
  if(width<901)await candidate.tap();else await candidate.click();
  assert.match(await page.locator('#detail').innerText(),/룸 정보 없는 회원 한식당/,'inquiry lead opens detail in one tap');
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);
  await page.evaluate(()=>closeDetailPanel());
  await page.evaluate(()=>testData.places.push(...[
   {id:'menu-hang',name:'행님아',tags:['해산물','초밥·회','강추업소'],memberBenefit:true},
   {id:'menu-bbq',name:'등록 BBQ',tags:['고기·구이']},
   {id:'menu-wrong',name:'노출 금지 회식 업소',tags:['해산물','강추업소'],memberBenefit:true}
  ].map(p=>({category:'restaurant',subcategory:'한식',address:'Phú Mỹ Hưng, Hồ Chí Minh',lat:10.72975,lng:106.71302,initialRating:4,...p}))));
  await page.locator('#aiMapQuestion').fill('푸미흥에서 맛있는 고기집 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('#aiMapTitle').textContent==='추천 업소 · 2곳');
  assert.equal(await page.locator('.aiMemberResult').count(),1);assert.equal(await page.locator('.aiGoogleResult').count(),1);
  assert.match(await page.locator('.aiMemberResult').innerText(),/등록 BBQ/);
  await page.locator('#aiMapQuestion').fill('푸미흥에서 횟집 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('#aiMapTitle').textContent==='추천 업소 · 3곳');
  assert.equal(await page.locator('.aiMemberResult').count(),1);assert.equal(await page.locator('.aiGoogleResult').count(),2);
  assert.match(await page.locator('.aiResult').first().innerText(),/행님아/);
  assert.equal(await page.locator('.aiRecommended').count(),1);assert.equal(await page.locator('.aiBenefit').count(),1);
  assert.match(await page.locator('.aiRoomCredit').innerText(),/메뉴 후기 작성자/);
  assert(!(await page.locator('#aiMapResults').innerText()).includes('노출 금지'));
  await page.screenshot({path:path.join(out,`ai-menu-${width}.png`)});
  const hang=page.locator('[data-place-id="menu-hang"]');if(width<901)await hang.tap();else await hang.click();
  assert.match(await page.locator('#detail').innerText(),/행님아/);
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);
  await page.evaluate(()=>closeDetailPanel());
  // The reported ramen query must not match the combined registration tag.
  await page.evaluate(()=>testData.places.push(...[
   {id:'ramen-doya',name:'Doya Jjambbong 도야짬뽕',tags:['국수·라멘','강추업소'],memberBenefit:true,description:'중국집'},
   {id:'ramen-wok',name:'기름진 멜로 Wok of love',tags:['국수·라멘'],description:'퓨전 중국 요리집'},
   {id:'ramen-member',name:'회원 RAMEN 식당',tags:['국수·라멘']},
   {id:'ramen-mixed',name:'혼합 메뉴 식당',tags:['국수·라멘'],description:'돈코츠 라멘 판매'}
  ].map(p=>({category:'restaurant',subcategory:'중식',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:5,...p}))));
  await page.locator('#aiMapQuestion').fill('라멘.가장.맛있는 집 찾아줘');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('#aiMapTitle').textContent==='추천 업소 · 3곳'&&document.querySelectorAll('.aiGoogleResult').length===1);
  assert.deepEqual((await page.locator('.aiMemberResult').evaluateAll(nodes=>nodes.map(n=>n.dataset.placeId))).sort(),['ramen-member','ramen-mixed']);
  assert.equal(await page.locator('.aiGoogleResult').getAttribute('data-google-place-id'),'ramen-google');
  assert(!/도야짬뽕|기름진 멜로|중식 국수 전문점|국수·라멘/.test(await page.locator('#aiMapResults').innerText()));
  assert.equal(await page.locator('#nearbyResults').isVisible(),false,'search results own the active panel');
  await page.screenshot({path:path.join(out,`ai-ramen-${width}.png`)});
  const ramenCard=page.locator('[data-place-id="ramen-member"]');if(width<901)await ramenCard.tap();else await ramenCard.click();
  assert.match(await page.locator('#detail').innerText(),/회원 RAMEN 식당/);
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);
  await page.evaluate(()=>{closeDetailPanel();testData.places=testData.places.filter(p=>!p.id.startsWith('ramen-'));});
  await page.evaluate(()=>testData.places.push({id:'flower-member',name:'회원 꽃집',category:'shopping',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:5,memberBenefit:true,tags:['강추업소']}));
  await page.locator('#aiMapQuestion').fill('여자친구에게 꽃을 선물해주고 싶어');
  await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('#aiMapTitle').textContent==='추천 업소 · 2곳'&&document.querySelectorAll('.aiGoogleResult').length===1);
  assert.equal(await page.locator('.aiMemberResult').getAttribute('data-place-id'),'flower-member');
  assert.equal(await page.locator('.aiGoogleResult').getAttribute('data-google-place-id'),'flower-google');
  assert(!/꽃 장식 카페|AI의 일반 안내/.test(await page.locator('#aiMapPanel').innerText()));
  assert.match(await page.locator('#aiMapNote').innerText(),/공개된 전화·웹사이트/);
  assert.equal(await page.locator('#nearbyResults').isVisible(),false);
  await page.screenshot({path:path.join(out,`ai-florist-${width}.png`)});
  const flowerCard=page.locator('[data-google-place-id="flower-google"]');if(width<901)await flowerCard.tap();else await flowerCard.click();
  await page.waitForFunction(()=>document.querySelector('#detail .externalCall'));
  assert.match(await page.locator('#detail').innerText(),/Blossom 꽃집/);
  assert.equal(await page.locator('#detail .externalCall').getAttribute('href'),'tel:+84123456789');
  assert.equal(await page.locator('#detail a[href="https://flower.fixture.invalid/"]').count()+await page.locator('#detail a[href="https://flower.fixture.invalid"]').count(),1);
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false,'a result tap switches to contact/details');
  await page.evaluate(()=>{closeDetailPanel();testData.places=testData.places.filter(p=>p.id!=='flower-member');});
  await page.evaluate(()=>testData.places.push({id:'rank-member',googlePlaceId:'rank-local-google',name:'가격 비교 회원 식당',category:'restaurant',subcategory:'한식',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:5}));
  await page.locator('#aiMapQuestion').fill('호치민에서 저렴한 식당 찾아줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>!document.querySelector('#aiMapResults').classList.contains('aiRankingPending')&&document.querySelector('.aiResult')?.dataset.googlePlaceId==='rank-cheap-google');
  assert.match(await page.locator('[data-place-id="rank-member"] .aiPrice').innerText(),/높은 가격대/);
  assert.equal(await page.locator('.aiResult').first().getAttribute('data-google-place-id'),'rank-cheap-google','price outranks membership');
  await page.screenshot({path:path.join(out,`ai-price-${width}.png`)});
  await page.locator('#aiMapQuestion').focus();assert.equal(await page.locator('.aiResult').first().getAttribute('data-google-place-id'),'rank-cheap-google','refocus keeps enriched prices');
  await page.locator('#aiMapQuestion').fill('1군에서 분위기 좋은 식당 찾아줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.aiResult')?.dataset.googlePlaceId==='rank-mood-google');
  assert.match(await page.locator('.aiResult').first().innerText(),/Great atmosphere/);
  await page.screenshot({path:path.join(out,`ai-atmosphere-${width}.png`)});
  const ranked=page.locator('.aiResult').first();if(width<901)await ranked.tap();else await ranked.click();
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false,'ranked card opens detail directly');
  await page.evaluate(()=>closeDetailPanel());
  if(width<901)await page.locator('#searchClear').tap();else await page.locator('#searchClear').click();
  assert.equal(await page.locator('#searchInput').inputValue(),'');
  assert.equal(await page.locator('#placeSearchResults').isVisible(),false);
  await page.evaluate(()=>{testData.places.push({id:'alias-onsi',name:'Onsi Spa',category:'spa',subcategory:'스파',address:'Nha Trang',area:'나트랑',lat:12.24,lng:109.19});});
  await page.locator('#searchInput').fill('온시 스파');
  await page.locator('.placeSearchOption').filter({hasText:'Onsi Spa'}).click();
  assert.match(await page.locator('#detail .detailName').innerText(),/Onsi Spa/);
  await page.evaluate(()=>closeDetailPanel());
  await page.locator('#aiMapQuestion').fill('호치민에서 달랏으로 가는 교통편 찾아줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelectorAll('.aiTravelAnswer').length===3);
  assert.match(await page.locator('#aiMapTitle').innerText(),/호치민 → 달랏/);
  assert.match(await page.locator('#aiMapResults').innerText(),/달랏 직통 없음/);
  assert.match(await page.locator('#aiMapNote').innerText(),/실시간 시간표.*조회한 결과는 아닙니다/);
  const travelBox=await page.locator('#aiMapPanel').boundingBox();assert(travelBox.x>=-1&&travelBox.x+travelBox.width<=width+1,'travel results fit the viewport');
  await page.screenshot({path:path.join(out,`ai-travel-${width}.png`)});
  await page.locator('.aiTravelPlace').first().click();
  assert.match(await page.evaluate(()=>window.lastAutocompleteQuery),/tan son nhat/i,'airport query reaches Google autocomplete');
  assert.match(await page.locator('#detail h2').innerText(),/검색한 새 업소/,'resolved airport result opens the persistent detail panel');
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);
  await page.evaluate(()=>closeDetailPanel());
  await page.evaluate(()=>testData.places.push({id:'delivery-burger',name:'샘플 햄버거',category:'restaurant',subcategory:'퓨전',description:'수제 햄버거',address:'1 Test, Ho Chi Minh',area:'호치민',lat:10.77,lng:106.7}));
  await page.locator('#aiMapQuestion').fill('맛있는 햄버거집 찾아서 그랩푸드로 연결해줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelectorAll('.aiActionBox').length>0);
  assert.equal(await page.locator('.aiMemberResult button,.aiMemberResult a').count(),0,'action links cannot be nested in the detail button');
  const grab=page.locator('.aiActionBox a').first();assert.equal(await grab.getAttribute('href'),'https://food.grab.com/vn/en/');
  assert.equal(await grab.getAttribute('target'),'_blank');
  await page.locator('.aiActionCopy').first().click();assert.equal(await page.locator('#aiMapPanel').isVisible(),true,'copy does not open detail/close results');
  const actionBox=await page.locator('.aiActionBox').first().boundingBox();assert(actionBox.x>=0&&actionBox.x+actionBox.width<=width+1);
  await page.screenshot({path:path.join(out,`ai-delivery-${width}.png`)});
  await page.locator('#aiMapQuestion').fill('호치민에서 아이폰 듀오 가장 저렴한 매장 찾아줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.querySelector('.aiProductAnswer')?.textContent.includes('2026-10-23'));
  assert.equal(await page.locator('.aiResult').count(),0,'product answer never shows shopping mall candidates');
  assert.equal(await page.locator('.aiProductAnswer a').first().getAttribute('href'),'https://www.apple.com/vn/iphone-duo/');
  await page.screenshot({path:path.join(out,`ai-product-${width}.png`)});
  await page.locator('.aiProductAnswer button').click();assert.equal(await page.locator('#aiMapQuestion').inputValue(),'호치민에서 아이폰 듀오 가장 저렴한 매장 찾아줘','editing preserves question');
  await page.locator('#aiMapClear').click();assert.equal(await page.locator('.aiProductAnswer').count(),0,'clear removes product results');
  await page.screenshot({path:path.join(out,`overview-${width}.png`)});
  assert.deepEqual(errors,[],`no runtime error at ${width}px`);
  await page.locator('#aiMapQuestion').fill('꼰선섬 어떻게 가야해?');
  await page.locator('#aiMapSend').click();
  await page.getByRole('button',{name:'껀터의 꼰선섬 · Cồn Sơn',exact:true}).click();
  await page.getByRole('heading',{name:'껀터 꼰선섬 · Cồn Sơn 가는 방법',exact:true}).waitFor();
  assert.equal(await page.locator('#aiMapResults .aiMemberResult').count(),0);
  assert.equal(await page.locator('#aiMapResults .aiGoogleResult').count(),0);
  assert.match(await page.locator('#aiMapResults').innerText(),/꼬박 선착장/);
  assert(!(await page.locator('#aiMapResults').innerText()).includes('사이공강에서 보내는 한때'));
  await page.screenshot({path:`test-results/ai-destination-${width}.png`});
  await page.locator('#aiMapClear').click();
  await page.evaluate(()=>testData.places.push({id:'answer-pho',name:'Phở 테스트',category:'restaurant',subcategory:'베트남',area:'호치민',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:4.8}));
  await page.locator('#aiMapQuestion').fill('호치민 쌀국수 원탑은?');await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiAnswerPick').first().waitFor();
  assert.match(await page.locator('.aiAnswer').innerText(),/한 곳을 고르면/);
  assert.match(await page.locator('.aiAnswer').innerText(),/Phở 테스트/);
  assert.equal(await page.locator('.aiResult').count(),1);
  const answerBounds=await page.locator('.aiAnswer').boundingBox();assert(answerBounds.x>=0&&answerBounds.x+answerBounds.width<=width+1);
  const answerCalls=await page.evaluate(()=>window.aiAnswerCalls);
  await page.locator('#aiMapQuestion').focus();assert.equal(await page.evaluate(()=>window.aiAnswerCalls),answerCalls,'refocus reuses answer without another paid call');
  await page.screenshot({path:`test-results/ai-answer-${width}.png`});
  if(width<901)await page.locator('.aiAnswerPick').first().tap();else await page.locator('.aiAnswerPick').first().click();
  assert.equal(await page.locator('#aiMapPanel').isVisible(),false);assert.match(await page.locator('#detail').innerText(),/Phở 테스트/);
  await page.evaluate(()=>closeDetailPanel());
  await page.locator('#aiMapQuestion').fill('퍼와 분짜가 뭐가 달라?');await page.locator('#aiMapQuestion').press('Enter');
  await page.waitForFunction(()=>document.getElementById('aiMapTitle').textContent==='AI 답변');
  assert.equal(await page.locator('.aiResult').count(),0);assert.match(await page.locator('.aiAnswer').innerText(),/구운 돼지고기/);
  await page.screenshot({path:`test-results/ai-advice-${width}.png`});
  await page.locator('#aiMapClear').click();assert.equal(await page.locator('.aiAnswer').count(),0);
  // The real reported question must continue when both AI intent providers fail.
  await page.evaluate(()=>{state.city='hcmc';testData.places.push(
    {id:'context-group',name:'단체 모임 식당',description:'단체 모임 안내 있습니다.',category:'restaurant',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:4.6},
    {id:'context-cafe',name:'대화 카페',category:'cafe',address:'Quận 1, Hồ Chí Minh',lat:10.779,lng:106.702,initialRating:4.4}
  );});
  const contextBefore=await page.evaluate(()=>JSON.stringify(testData));
  await page.locator('#aiMapQuestion').fill('내일 정모인데 모일만한 장소 추천해줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('[data-place-id="context-group"]').waitFor();
  assert.match(await page.locator('.aiSearchContext').innerText(),/정모·단체 모임/);
  assert.equal(await page.locator('.aiContextOptions button').count(),3);
  assert.equal(await page.locator('.aiHours').count(),0,'tomorrow never displays today hours');
  const contextBounds=await page.locator('.aiSearchContext').boundingBox();assert(contextBounds.x>=0&&contextBounds.x+contextBounds.width<=width+1);
  await page.screenshot({path:path.join(out,`ai-context-recovery-${width}.png`)});
  await page.getByRole('button',{name:'카페 모임',exact:true}).click();await page.locator('[data-place-id="context-cafe"]').waitFor();
  assert.equal(await page.locator('[data-place-id="context-group"]').count(),0);
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),contextBefore,'context searches and switches preserve original data');
  await page.locator('#aiMapClear').click();
  // A named reference must work without first enabling the nearby map filter.
  await page.evaluate(()=>{
   state.nearby=null;state.city='hcmc';
   testData.places.push(
    {id:'near-anchor',name:'벤탄시장 테스트 지점',category:'market',address:'Ho Chi Minh',lat:10.73,lng:106.66},
    {id:'near-tiny',name:'회원 한 표 식당',category:'restaurant',address:'Ho Chi Minh',lat:10.731,lng:106.66,initialRating:5,memberBenefit:true,tags:['강추업소']}
   );
   const originalFetch=window.fetch;window.fetch=(url,options)=>String(url)==='/api/ask-map'?Promise.resolve({ok:true,json:async()=>({intent:AIQueryIntent.recoveryIntent(JSON.parse(options.body).query,'hcmc')})}):originalFetch(url,options);
   google.maps.places.Place.searchByText=async request=>{
    window.nearbyRequest=request;
    const place=(id,name,rating,count,lat)=>({id,displayName:name,rating,userRatingCount:count,location:{lat,lng:106.66},formattedAddress:'Ho Chi Minh',types:['restaurant'],addressComponents:[{types:['country'],shortText:'VN'}]});
    return {places:[place('near-best','주변 후기 좋은 식당',4.8,700,10.735),place('near-close','바로 옆 식당',4.1,1000,10.7302),place('near-far','멀리 있는 유명 식당',5,8000,10.78)]};
   };
  });
  const nearbyData=await page.evaluate(()=>JSON.stringify(testData));
  await page.locator('#aiMapQuestion').fill('벤탄시장 테스트 지점 근처 맛집 추천해줘');await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('.aiAnswerPick').first().waitFor();
  assert.match(await page.locator('.aiAnswerPick').first().innerText(),/주변 후기 좋은 식당/,'nearby best beats a one-vote member endorsement and nearer weak ratings');
  assert.match(await page.locator('.aiNearbyContext').innerText(),/벤탄시장 테스트 지점 기준 · 반경 2km/);
  assert.equal(await page.locator('.aiGoogleResults .aiResult').first().getAttribute('data-google-place-id'),'near-best','displayed results agree with the top recommendation');
  assert.equal(await page.locator('[data-google-place-id="near-far"]').count(),0,'out-of-radius reputation cannot beat proximity');
  assert(await page.evaluate(()=>!!nearbyRequest.locationRestriction),'Google discovery is restricted to the same nearby area');
  await page.screenshot({path:path.join(out,`ai-nearby-best-${width}.png`)});
  await page.getByRole('button',{name:'500m',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('.aiAnswerPick')?.textContent.includes('바로 옆 식당'));
  assert.equal(await page.locator('[data-google-place-id="near-best"]').count(),0,'changing radius rechecks Google and member results');
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),nearbyData);assert.equal(await page.evaluate(()=>state.nearby),null,'AI search never saves an address or changes nearby map filters');
  await page.locator('.aiAnswerPick').first().click();
  assert.match(await page.locator('#detail h2').innerText(),/검색한 새 업소/,'nearby recommendation opens its actual detail');
  await page.locator('#detailCloseBtn').click();
  await page.locator('#aiMapClear').click();
  // Reproduce the reported Korean dish question without changing its wording.
  await page.evaluate(()=>{
   testData.places.push({id:'dish-anchor',name:'선라이즈 아파트',category:'stay',address:'Ho Chi Minh',lat:10.73,lng:106.66});
   google.maps.places.Place.searchByText=async request=>{
    window.dishRequest=request;
    const p=(id,name,rating,lat)=>({id,displayName:name,rating,userRatingCount:300,location:{lat,lng:106.66},formattedAddress:'Ho Chi Minh',types:['restaurant'],addressComponents:[{types:['country'],shortText:'VN'}]});
    return {places:[p('dish-known','Cơm Sườn Nướng Test',4.8,10.734),p('dish-related','Cơm Tấm Test',5,10.731),p('dish-wrong','Phở Test',5,10.731),p('dish-far','Cơm Sườn Far',5,10.8)]};
   };
  });
  const dishData=await page.evaluate(()=>JSON.stringify(testData));
  await page.locator('#aiMapQuestion').fill('선라이즈 근처 껌승집');await page.locator('#aiMapQuestion').press('Enter');
  await page.locator('[data-google-place-id="dish-known"]').waitFor();
  assert.match(await page.locator('.aiAnswerPick').first().innerText(),/Cơm Sườn Nướng Test/);
  assert.match(await page.locator('.aiNearbyContext').innerText(),/선라이즈 아파트 기준 · 반경 2km/);
  assert.match(await page.evaluate(()=>dishRequest.textQuery),/cơm (?:tấm )?sườn/);
  assert(await page.evaluate(()=>!!dishRequest.locationRestriction));
  assert.match(await page.locator('[data-google-place-id="dish-related"]').innerText(),/껌승 메뉴는 확인 필요/);
  assert.equal(await page.locator('[data-google-place-id="dish-wrong"],[data-google-place-id="dish-far"]').count(),0);
  await page.screenshot({path:path.join(out,`ai-vietnamese-dish-${width}.png`)});
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),dishData);
  assert.equal(await page.evaluate(()=>state.nearby),null);
  await page.locator('#aiMapClear').click();
  // Shared vocabulary works in normal search and AI, in both layouts.
  await page.evaluate(()=>{
   testData.places.push({id:'vocab-member',name:'Vali Travel Test',category:'shopping',address:'Ho Chi Minh',lat:10.732,lng:106.66});
   google.maps.places.Place.searchByText=async request=>{
    window.vocabularyRequest=request;
    const p=(id,displayName,types)=>({id,displayName,types,rating:4.8,userRatingCount:70,location:{lat:10.732,lng:106.66},formattedAddress:'Ho Chi Minh'});
    return {places:[p('vocab-coffee','Cà Phê Trứng Test',['cafe']),p('vocab-item','Sạc Dự Phòng Test',['store','electronics_store']),p('vocab-lead','Electronics Store Test',['store','electronics_store']),p('vocab-wrong','Kem Chống Nắng Test',['store'])]};
   };
  });
  const vocabularyData=await page.evaluate(()=>JSON.stringify(testData));
  await page.locator('#searchInput').fill('캐리어');
  await page.locator('#placeSearchList [data-search-index]').filter({hasText:'Vali Travel Test'}).waitFor();
  assert.match(await page.evaluate(()=>NameSearch.googleQuery('보조배터리 20000mAh')),/sac du phong 20000mah/);
  await page.locator('#searchClear').click();
  for(const [question,id,translated] of [['선라이즈 근처 에그커피','vocab-coffee','cà phê trứng'],['선라이즈 근처 보조배터리 파는 가게','vocab-item','sạc dự phòng']]){
   await page.locator('#aiMapQuestion').fill(question);await page.locator('#aiMapQuestion').press('Enter');
   await page.locator('[data-google-place-id="'+id+'"]').waitFor();
   assert((await page.evaluate(()=>vocabularyRequest.textQuery)).includes(translated));
   assert.equal(await page.locator('[data-google-place-id="vocab-wrong"]').count(),0);
   if(id==='vocab-item'){assert.match(await page.locator('[data-google-place-id="'+id+'"]').innerText(),/재고·판매가/);assert.match(await page.locator('[data-google-place-id="vocab-lead"]').innerText(),/취급·재고 확인 필요/);}
   await page.screenshot({path:path.join(out,`korean-${id}-${width}.png`)});
   await page.locator('.aiAnswerPick').first().click();assert(await page.locator('#detail').isVisible());await page.locator('#detailCloseBtn').click();
   await page.locator('#aiMapClear').click();
  }
  assert.equal(await page.evaluate(()=>JSON.stringify(testData)),vocabularyData,'translation never rewrites place identities or reviews');
  if(width===390){
   await page.setViewportSize({width:844,height:390});
   await page.evaluate(()=>PlaceSearch.openGoogle({placeId:'reading-google',name:'UNAGI STATION'}));
   const landscape=await page.locator('#detail').boundingBox();
   const landscapeHeader=await page.locator('.top').boundingBox();
   assert(landscape.y>=landscapeHeader.y+landscapeHeader.height+8&&landscape.y+landscape.height<=390,'landscape details stay below search and within the screen');
   assert(landscape.width>800,'landscape also uses the wider reading area');
   await assertAnchored('#detail','.detailHeader','.detailResizeHandle');
   await page.screenshot({path:path.join(out,'detail-landscape.png')});
   await page.locator('#detailCloseBtn').click();
   assert(!await page.locator('#detail').isVisible(),'landscape close stays accessible');
  }
  results.push({width,passed:true,checks:['transport choices, truthful rail connections and bilingual name selection','matching search design, date preferences, strict cuisine and benefit eligibility, verified-room and inquiry groups, raw fish and BBQ menu discovery independent of cuisine, price and atmosphere ranking across member/Google sources, truthful badges and stable detail','list-only quick filters','no public dashboard counts','operator controls in list options','desktop double-click max/min and mobile drag preservation','readable list under half height','expand-first title drag with anchored header and grip','nearby collapse/close/reopen','drag-to-collapse','title to detail','previous/next','photo drag versus tap','review close and frozen save target','photo modal','list/nearby restoration','benefit text','membership height','search registration','manual location validation']});
  await context.close();
 }
 fs.writeFileSync(path.join(out,'map-ux-results.json'),JSON.stringify(results,null,2));console.log('PASS Map UX browser regression',JSON.stringify(results));
 }catch(error){for(const context of browser.contexts())for(const page of context.pages()){await page.screenshot({path:path.join(out,'failure-'+page.viewportSize().width+'.png')}).catch(()=>{});}throw error;}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
