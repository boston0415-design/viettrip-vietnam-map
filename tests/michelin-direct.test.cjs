const assert=require('node:assert/strict'),fs=require('node:fs');
const {JSDOM}=require('jsdom');
(async()=>{
 const w=new JSDOM('<div class="mapwrap"></div><aside id="businessSide"><section id="detail"></section></aside><div class="search"><input id="searchInput"><button id="searchClear"></button><div id="placeSearchResults"></div></div>',{runScripts:'outside-only',url:'https://fixture.test'}).window;
 const d=w.document,noop=()=>{};
 const all=JSON.parse(fs.readFileSync('assets/data/michelin-vietnam-2026.json','utf8')).restaurants;
 const official={...all.find(p=>p.id==='hcmc-coco-dining'),cityLabel:'호치민',tierLabel:'미쉐린 1스타',cuisineLabel:'창의적 요리'};
 const correct={place_id:'verified',name:'CoCo Dining',formatted_address:'143 Nam Kỳ Khởi Nghĩa, Xuân Hòa, Hồ Chí Minh 700000, Vietnam',geometry:{location:{lat:10.78,lng:106.69}}};
 const wrong={...correct,place_id:'wrong',formatted_address:'140 Nam Kỳ Khởi Nghĩa, Xuân Hòa, Hồ Chí Minh 700000, Vietnam'};
 let results=[correct],centers=[],markers=[];
 Object.assign(w,{state:{map:{setCenter:p=>centers.push(p),getZoom:()=>13,setZoom:noop},markers:[]},CITY_DATA:{hcmc:{center:{lat:10.77,lng:106.69}}},google:{maps:{places:{PlacesService:class{}},Marker:class{constructor(o){markers.push(o)}addListener(){}setMap(){}}}},
 googlePhotoPosition:p=>p?.geometry?.location||(Number.isFinite(p?.lat)&&Number.isFinite(p?.lng)?{lat:p.lat,lng:p.lng}:null),
 googlePhotoRequest:async(_,type)=>type==='findPlaceFromQuery'?results:{rating:4.5,user_ratings_total:100,photos:[]},
 googlePhotoSafeUrl:()=>'',googlePhotoMapsUrl:()=>'',googlePhotoAttribution:()=>d.createTextNode(''),
 esc:v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),
 businessMarkerIcon:()=>({}),selectedBusinessLabel:p=>({text:p.name}),businessDirectionsLinkHtml:()=>'<button>길찾기</button>',
 businessAddressHtml:p=>'<p>'+p.address+'</p>',findRegisteredMatchForSearch:()=>null,
 isMobileMapLayout:()=>false,closeMobileBusinessList:noop,clearSearchMarker:noop,clearSelectionRanges:noop,clearAreaLabels:noop,clearSelectedSystemIcons:noop,closeSystemInfo:noop,closeAreaPanel:noop,setMobileLegendExpanded:noop,cancelPendingMapWork:noop,renderCityControls:noop,renderAreaList:noop,renderPopularAreas:noop,renderHierarchyNav:noop,positionSelectedPlaceInView:noop,syncDetailPanelLayout:noop,
 closeDetailPanel:()=>w.PlaceSearch.clearExternal(),renderAll:()=>w.PlaceSearch.renderDetail(),renderDetail:()=>w.PlaceSearch.renderDetail(),BusinessShare:{html:()=>'<button>공유</button>'}});
 w.eval(fs.readFileSync('assets/js/booking-links.js','utf8'));
 w.eval(fs.readFileSync('assets/js/place-search.js','utf8'));
 assert(all.every(p=>w.michelinBookingLinkHtml(p).includes('bookingButton')),'all guide venues have booking/contact action');
 const stars=all.filter(p=>p.tier==='star');assert(stars.every(p=>w.michelinBookingRoute(p).mode!=='guide'),'all star venues have checked booking or contact');
 const generic=all.find(p=>w.michelinBookingRoute(p).mode==='guide');
 assert.equal(w.michelinBookingRoute(generic,{place_id:'same',international_phone_number:'+84 901 234 567'},'same').url,'tel:+84901234567');
 assert.equal(w.michelinBookingRoute(generic,{place_id:'wrong',international_phone_number:'+84 901 234 567'},'same').mode,'guide');
 assert.equal(w.michelinBookingRoute(generic,{place_id:'same',international_phone_number:'javascript:alert(1)'},'same').mode,'guide');
 assert.equal(w.michelinBookingRoute({...official,address:'Wrong street'}).mode,'guide','curated link cannot follow changed address');
 assert.equal(w.michelinBookingLinkHtml({...official,url:'javascript:alert(1)'}),'');
 assert(w.michelinBookingLinkHtml(stars.find(p=>p.id==='hanoi-onvit')).includes('tel:+84971688100'));
 assert.match(w.michelinBookingLinkHtml(generic),/예약 확인/);
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[correct]).place_id,'verified');
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[wrong]),null);
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[correct,{...correct,place_id:'duplicate'}]),null);
 await w.PlaceSearch.openMichelin(official);
 assert.equal(w.PlaceSearch.currentPlace().placeId,'verified');assert.equal(centers.length,2);assert.deepEqual({lat:centers[0].lat,lng:centers[0].lng},{lat:official.lat,lng:official.lng},'static guide pin provides immediate position before Places responds');assert.equal(markers.length,1);
 assert.equal(markers[0].label.text,'Coco Dining');assert.equal(d.querySelector('#detail h2').textContent,'Coco Dining');
 const action=d.querySelector('#detail .detailQuickActions .bookingButton');assert(action);assert.equal(action.href,'https://cocosgn.com/reservation/');assert.match(action.textContent,/예약하기/);assert.equal(action.target,'_blank');assert(d.querySelector('#detail .detailQuickActions').classList.contains('hasBooking'));
 assert(d.querySelector('#detail').classList.contains('michelinDetail'));assert.equal(d.querySelector('#placeSearchResults').hidden,true);assert.notEqual(d.activeElement,d.querySelector('#searchInput'));
 assert.match(d.querySelector('#detail .micDetailTier').textContent,/미쉐린 1스타/);assert.equal(d.querySelector('#searchInput').value,'');assert.match(d.querySelector('#detail').textContent,/Google 평점/);
 results=[wrong];await w.PlaceSearch.openMichelin(official);
 assert.equal(markers.length,2,'wrong street candidate is rejected; the verified static guide pin remains');assert.equal(w.PlaceSearch.currentPlace().placeId,undefined);assert.equal(markers.at(-1).position.lat,official.lat);assert.equal(markers.at(-1).position.lng,official.lng);assert(!d.querySelector('#retryMichelin'));
 await w.PlaceSearch.openMichelin({...official,lat:null,lng:null});assert.equal(markers.length,2,'wrong street candidate without a verified static point creates no pin');assert(d.querySelector('#retryMichelin'));
 // Hold a real action across both the late place ID and details response.
 const side=d.getElementById('businessSide'),panel=d.getElementById('detail');
 side.classList.add('mobileOpen');w.matchMedia=()=>({matches:true});w.isMobileMapLayout=()=>true;
 w.eval(fs.readFileSync('assets/js/mobile-sheets.js','utf8'));
 w.eval(fs.readFileSync('assets/js/detail-resize.js','utf8'));
 w.syncDetailPanelLayout=()=>{
  w.DetailSheetResize.sync();
  w.MobileSheets.syncBusiness('detail',w.MobileSheets.detailIdentity(panel,null,w.PlaceSearch.currentPlace()));
 };
 let finish;
 w.googlePhotoRequest=(_,op)=>op==='findPlaceFromQuery'?new Promise(r=>{finish=r}):Promise.resolve({photos:[],rating:4.4});
 const pending=w.PlaceSearch.openMichelin(official);
 w.MobileSheets.businessStage('middle');
 const original=panel.querySelector('.bookingButton');let taps=0;
 original.addEventListener('click',e=>{e.preventDefault();taps++});
 panel.querySelector('.detailScroll').scrollTop=122;
 original.dispatchEvent(new w.MouseEvent('pointerdown',{bubbles:true,button:0}));
 finish([correct]);await pending;
 assert.equal(panel.querySelector('.bookingButton'),original);
 original.dispatchEvent(new w.MouseEvent('pointerup',{bubbles:true,button:0}));
 original.click();
 await new Promise(r=>setTimeout(r,18));
 assert.equal(taps,1);
 assert.equal(side.dataset.mobileSheetStage,'middle');
 assert.equal(panel.querySelector('.detailScroll').scrollTop,122);
 assert.match(panel.textContent,/4\.4/);
 console.log('PASS A late Google match and refresh preserve a pending Michelin tap, the middle stage and current reading position');
 // A member record may still be loading while an independent venue is tapped.
 const opened=[],linked=all.find(p=>p.memberId),independent=all.find(p=>!p.memberId);
 w.eval(fs.readFileSync('assets/js/michelin-directory.js','utf8'));
 w.PlaceSearch={openMichelin:p=>opened.push(p.id),openMember:id=>opened.push(id)};
 let resolveMembers,resolveMap;
 const places=[];w.db=()=>({places});w.sharedBootstrapPromise=new Promise(r=>{resolveMembers=r});
 const early=w.MichelinDirectory.showOnMap(linked);
 await w.MichelinDirectory.showOnMap(independent);
 assert.deepEqual(opened,[independent.id]);
 places.push({id:linked.memberId});resolveMembers();await early;
 assert.deepEqual(opened,[independent.id]);
 w.state.map=null;w.loadGoogle=()=>new Promise(r=>{resolveMap=r});
 const loading=w.MichelinDirectory.showOnMap(linked);
 await w.MichelinDirectory.showOnMap(independent);resolveMap();await loading;
 assert.deepEqual(opened,[independent.id,independent.id]);
 w.state.map={};await w.MichelinDirectory.showOnMap(linked);
 assert.equal(opened.at(-1),linked.memberId);
 console.log('PASS Latest Michelin tap wins over delayed membership or map initialization');
 w.close();console.log('PASS Michelin direct map and booking: all guide actions, verified stars, safe contacts, wrong address rejected');
})().catch(e=>{console.error(e);process.exitCode=1});