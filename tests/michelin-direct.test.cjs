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
 assert.equal(w.PlaceSearch.currentPlace().placeId,'verified');assert.equal(centers.length,1);assert.equal(markers.length,1);
 assert.equal(markers[0].label.text,'Coco Dining');assert.equal(d.querySelector('#detail h2').textContent,'Coco Dining');
 const action=d.querySelector('#detail .detailQuickActions .bookingButton');assert(action);assert.equal(action.href,'https://cocosgn.com/reservation/');assert.match(action.textContent,/예약하기/);assert.equal(action.target,'_blank');assert(d.querySelector('#detail .detailQuickActions').classList.contains('hasBooking'));
 assert(d.querySelector('#detail').classList.contains('michelinDetail'));assert.equal(d.querySelector('#placeSearchResults').hidden,true);assert.notEqual(d.activeElement,d.querySelector('#searchInput'));
 assert.match(d.querySelector('#detail .micDetailTier').textContent,/미쉐린 1스타/);assert.equal(d.querySelector('#searchInput').value,'');assert.match(d.querySelector('#detail').textContent,/Google 평점/);
 results=[wrong];await w.PlaceSearch.openMichelin(official);
 assert.equal(markers.length,1,'wrong street number must not create any pin');assert.match(d.querySelector('#detail').textContent,/정확한 위치를 확인하지 못했습니다/);assert(d.querySelector('#retryMichelin'));
 w.close();console.log('PASS Michelin direct map and booking: all guide actions, verified stars, safe contacts, wrong address rejected');
})().catch(e=>{console.error(e);process.exitCode=1});