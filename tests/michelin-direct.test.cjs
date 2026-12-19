const assert=require('node:assert/strict'),fs=require('node:fs');
const {JSDOM}=require('jsdom');
(async()=>{
 const w=new JSDOM('<div class="mapwrap"></div><aside id="businessSide"><section id="detail"></section></aside><div class="search"><input id="searchInput"><button id="searchClear"></button><div id="placeSearchResults"></div></div>',{runScripts:'outside-only',url:'https://fixture.test'}).window;
 const d=w.document,noop=()=>{};
 const official={id:'hcmc-coco-dining',city:'hcmc',cityLabel:'호치민',name:'Coco Dining',address:'143 Nam Ky Khoi Nghia Street, Xuan Hoa Ward, Ho Chi Minh City, 700000, Vietnam',tierLabel:'미쉐린 1스타',cuisineLabel:'창의적 요리',url:'https://guide.michelin.com/official'};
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
 w.eval(fs.readFileSync('assets/js/place-search.js','utf8'));
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[correct]).place_id,'verified');
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[wrong]),null);
 assert.equal(w.PlaceSearch.verifiedMichelinCandidate(official,[correct,{...correct,place_id:'duplicate'}]),null);
 await w.PlaceSearch.openMichelin(official);
 assert.equal(w.PlaceSearch.currentPlace().placeId,'verified');assert.equal(centers.length,1);assert.equal(markers.length,1);
 assert.equal(markers[0].label.text,'Coco Dining');assert.equal(d.querySelector('#detail h2').textContent,'Coco Dining');
 assert(d.querySelector('#detail').classList.contains('michelinDetail'));assert.equal(d.querySelector('#placeSearchResults').hidden,true);assert.notEqual(d.activeElement,d.querySelector('#searchInput'));
 assert.match(d.querySelector('#detail .micDetailTier').textContent,/미쉐린 1스타/);assert.equal(d.querySelector('#searchInput').value,'');assert.match(d.querySelector('#detail').textContent,/Google 평점/);
 results=[wrong];await w.PlaceSearch.openMichelin(official);
 assert.equal(markers.length,1,'wrong street number must not create any pin');assert.match(d.querySelector('#detail').textContent,/정확한 위치를 확인하지 못했습니다/);assert(d.querySelector('#retryMichelin'));
 w.close();console.log('PASS Michelin direct verified map pin, consistent detail, no search input activation, wrong address rejected');
})().catch(e=>{console.error(e);process.exitCode=1});