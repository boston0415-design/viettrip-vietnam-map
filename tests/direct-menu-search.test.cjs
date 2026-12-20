const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom');
const read=p=>fs.readFileSync(p,'utf8');
(async()=>{
for(const width of [390,768,1440]){
 const dom=new JSDOM(read('index.html'),{url:'https://viettrip-vietnam-map.pages.dev/',runScripts:'outside-only'}),w=dom.window,d=w.document;
 const run=code=>vm.runInContext(code,dom.getInternalVMContext());w.assert=assert;
 w.matchMedia=q=>({matches:q.includes('max-width')?width<=900:false});w.requestAnimationFrame=()=>0;
 w.HTMLElement.prototype.scrollIntoView=function(){};
 let timerId=0;const timers=new Map();w.setTimeout=(fn,delay)=>{timers.set(++timerId,{fn,delay});return timerId};w.clearTimeout=id=>timers.delete(id);
 const debounce=()=>{for(const [id,t] of timers)if(t.delay===350){timers.delete(id);t.fn()}};
 const tick=async()=>{for(let i=0;i<8;i++)await Promise.resolve()};
 const input=d.getElementById('searchInput'),list=d.getElementById('placeSearchList'),panel=d.getElementById('detail');
 const type=q=>{input.value=q;input.dispatchEvent(new w.Event('input',{bubbles:true}))};
 for(const file of fs.readdirSync('assets/js').filter(f=>/^0[1-8]-/.test(f)).sort())run(read('assets/js/'+file));
 run(read('assets/js/place-photos.js'));
 run(`
 const fixture={places:[{id:'local',name:'한인 카페',category:'cafe',subcategory:'카페',address:'184 Trần Hưng Đạo, Hồ Chí Minh',lat:10.77,lng:106.7,initialRating:4},{id:'branch',name:'한인 카페 2호점',category:'cafe',subcategory:'카페',address:'하노이',lat:21.02,lng:105.85}],reviews:[]};
 db=()=>fixture;const no=()=>{};
 renderList=no;renderMarkers=no;refreshRegisteredCoverage=no;renderCityControls=no;renderAreaList=no;renderPopularAreas=no;renderCats=no;renderHierarchyNav=no;renderRatingFilterState=no;clearSelectionRanges=no;clearAreaLabels=no;clearSelectedSystemIcons=no;closeAreaPanel=no;closeSystemInfo=no;setMobileLegendExpanded=no;closeMobileBusinessList=no;refreshMapAfterMobileLayout=no;isOwnerPlace=()=>false;
 let cameraCalls=0,photoCalls=0;focusLocationAtZoom=async()=>{cameraCalls++};
 const predictions=[],details=[],finds=[];
 class Marker{constructor(o){Object.assign(this,o);this.listeners={}}setMap(m){this.map=m}addListener(n,f){this.listeners[n]=f}}
 google={maps:{Marker,places:{AutocompleteSessionToken:class{},AutocompleteService:class{getPlacePredictions(r,cb){predictions.push({r,cb})}},PlacesService:class{getDetails(r,cb){details.push({r,cb})}findPlaceFromQuery(r,cb){finds.push({r,cb})}}}}};
 state.map={getCenter:()=>({lat:()=>10.77,lng:()=>106.7})};
 const raw=(id,name='NJ184 Vietnam Head Spa')=>({place_id:id,name,formatted_address:'184 Trần Hưng Đạo',geometry:{location:{lat:()=>10.761,lng:()=>106.686}},rating:4.8,user_ratings_total:2372,formatted_phone_number:'+84 708 999 184',website:'https://example.com/',opening_hours:{weekday_text:['월요일 10:00–22:00'],isOpen:()=>true},photos:[{getUrl(){photoCalls++;return 'https://example.com/photo.jpg'},html_attributions:['<a href="https://example.com/author">작가</a>']}],types:['spa'],html_attributions:[]});
 `);
 run(read('assets/js/place-search.js'));w.PlaceSearch.init();
 assert.equal(w.PlaceSearch.localMatches('한인 카페')[0].id,'local','Korean normalization');
 assert.equal(w.PlaceSearch.localMatches('tran hung dao')[0].id,'local','accent-insensitive address lookup');

 assert.equal(w.PlaceSearch.directMatch([{name:'One',placeId:'one'}],'one').placeId,'one');
 assert.equal(w.PlaceSearch.directMatch([{name:'One',placeId:'a'},{name:'One',placeId:'b'}],'one'),null);
 assert.equal(w.PlaceSearch.directMatch([{name:'One',placeId:'a'},{name:'One 2',placeId:'b'}],'one').placeId,'a');
 type('Single Venue');const direct=w.PlaceSearch.submit();
 run(`predictions.at(-1).cb([{place_id:'single',structured_formatting:{main_text:'Single Venue',secondary_text:'Ho Chi Minh'}}],'OK')`);await tick();
 assert.equal(run('details.at(-1).r.placeId'),'single','single explicit search opens details automatically');
 run(`details.at(-1).cb(raw('single','Single Venue'),'OK')`);await direct;
 assert.equal(w.PlaceSearch.currentPlace().placeId,'single');assert(d.getElementById('placeSearchResults').hidden);
 assert(!panel.querySelector('.externalFooter > a'),'loaded detail has no redundant maps link');
 assert(panel.querySelector('a[href="tel:+84708999184"]'));
 type('Branch Venue');const ambiguous=w.PlaceSearch.submit();
 const before=run('details.length');run(`predictions.at(-1).cb([{place_id:'branch-one',structured_formatting:{main_text:'Branch Venue',secondary_text:'123 HCMC'}},{place_id:'branch-two',structured_formatting:{main_text:'Branch Venue',secondary_text:'456 HCMC'}}],'OK')`);await ambiguous;
 assert.equal(run('details.length'),before,'ambiguous branches require selection');
 assert.equal(list.children.length,2);assert(!d.getElementById('placeSearchResults').hidden);
 list.children[1].click();assert.equal(run('details.at(-1).r.placeId'),'branch-two');run(`details.at(-1).cb(raw('branch-two','Branch Venue'),'OK')`);await tick();
 assert.equal(w.PlaceSearch.currentPlace().placeId,'branch-two');
 w.close();
}
console.log('PASS direct menu search: unique result auto-opens, ambiguous locations remain selectable, no redundant Google link');
})().catch(e=>{console.error(e);process.exitCode=1});
