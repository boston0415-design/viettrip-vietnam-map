const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
const read=path=>fs.readFileSync(path,'utf8');
for(const width of [390,1440]){
  const dom=new JSDOM(read('index.html'),{url:'https://map.test/',runScripts:'outside-only'});
  const w=dom.window,run=js=>vm.runInContext(js,dom.getInternalVMContext());
  w.innerWidth=width;
  w.matchMedia=()=>({matches:width<900});
  const places=[
    {id:1,name:'Hà Nội',address:'Quận 1',category:'cafe',tags:['동문']},
    {id:2,name:'Ha Noi Cafe',area:'Saigon',category:'cafe'},
    {id:3,name:'하노이',category:'cafe',subcategory:'프라이빗 룸'},
    {id:4,name:'Onsi Spa',category:'spa',address:'Nha Trang'},
    {id:5,name:'Phở Thìn',category:'restaurant',address:'Đà Nẵng'},
  ];
  const data={places,reviews:[{placeId:2,text:'기존 후기'}]};
  let snapshot=JSON.stringify(data);
  Object.assign(w,{db:()=>JSON.parse(snapshot),CONFIG:{categories:{cafe:1,restaurant:1,spa:1}},
    catLabel:id=>id,CITY_DATA:{},placeCityKey:()=>'',googlePhotoKey:p=>p.id,googlePhotoSavedId:()=>null,
    esc:String,requestAnimationFrame:()=>0});
  // Load the same service classification used by the production search index.
  run(read('assets/js/03-business-ui.js'));
  for(const file of ['search-vocabulary','name-search','place-search'])run(read('assets/js/'+file+'.js'));
  const lookup=term=>Array.from(w.PlaceSearch.localMatches(term),p=>p.id);
  let prepares=0;
  const prepare=w.NameSearch.prepareName;
  w.NameSearch.prepareName=(...args)=>{prepares++;return prepare(...args)};
  w.PlaceSearch.init();
  const input=w.document.getElementById('searchInput');
  const type=q=>{input.value=q;input.dispatchEvent(new w.Event('input',{bubbles:true}))};
  type('ha noi');
  assert.equal(prepares,4);
  assert.deepEqual(lookup('ha noi'),[1,2]);
  assert.deepEqual(lookup('온시 스파'),[4]);
  assert.deepEqual(lookup('da nang'),[5]);
  assert.deepEqual(lookup('동문'),[1]);
  assert.equal(prepares,4,'reparsing the DB and changing the query must reuse unchanged rows');
  assert.equal(JSON.stringify(data),snapshot);
  places[0].tags[0]='새이름';places[0].googlePlaceId='fresh';
  places[1].name='Hanoi Central';places[1].address='Phú Quốc';
  places[2].subcategory='카페';places.pop();snapshot=JSON.stringify(data);
  assert.deepEqual(lookup('동문'),[]);
  assert.deepEqual(lookup('새이름'),[1]);
  assert.equal(w.PlaceSearch.localMatches('새이름')[0].placeId,'fresh');
  assert.deepEqual(lookup('da nang'),[]);
  assert.deepEqual(lookup('phu quoc'),[2]);
  assert.equal(lookup('하노이')[0],3);
  assert.equal(prepares,7,'only changed and newly visible rows are rebuilt');
  assert.equal(JSON.stringify(data),snapshot,'search must not modify places or reviews');
  dom.window.close();
}
console.log('PASS 390/1440 incremental search, ranking, reloaded data, updated labels, membership scope and deleted places');
