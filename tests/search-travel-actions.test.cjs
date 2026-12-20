const assert=require('node:assert/strict'),fs=require('node:fs'),{JSDOM}=require('jsdom');
const html=fs.readFileSync('index.html','utf8'),read=p=>fs.readFileSync('assets/js/'+p,'utf8');
const tick=()=>new Promise(r=>setTimeout(r,15));
(async()=>{
 for(const width of [390,1440]){
  const w=new JSDOM(html,{url:'https://viettrip-vietnam-map.pages.dev/',runScripts:'outside-only'}).window;
  w.innerWidth=width;w.matchMedia=()=>({matches:width<=900});w.state={city:'hcmc',map:null};w.ListLayout={setCollapsed(){}};w.ChatDock={close(){}};w.MobileSheets={mapView:()=>false,collapseActive:()=>false};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  const rendering=read('04-rendering.js');w.eval(rendering.slice(rendering.indexOf('function businessDirectionsUrl('),rendering.indexOf('function businessDirectionsLinkHtml(')));
  w.eval(read('clean-map-layout.js'));const d=w.document,by=id=>d.getElementById(id);
  let called=[],place={name:'벤탄시장',address:'Bến Thành, Hồ Chí Minh',placeId:'fixture-market',lat:10.77,lng:106.69};
  w.GrabRide={openDestination:p=>called.push(['destination',p]),openPickup:p=>called.push(['pickup',p])};
  w.DestinationLine={openFor:(p,options)=>{called.push(['route',p,options.mode]);return true;}};
  w.MapSearchTrail.show(place.name,{label:'검색 결과',destination:()=>place});
  assert(!by('mapSearchTrail').hidden&&by('searchTrailDirections').parentElement.hidden);by('searchTrailToggle').click();assert(!by('searchTrailDirections').parentElement.hidden);
  let url=new URL(by('searchTrailDirections').href);assert.equal(url.searchParams.get('travelmode'),'driving');assert.equal(url.searchParams.get('dir_action'),'navigate');assert.equal(url.searchParams.get('destination_place_id'),'fixture-market');assert.equal(url.searchParams.get('destination'),'10.77,106.69');
  const drive=new w.MouseEvent('click',{bubbles:true,cancelable:true});by('searchTrailDirections').dispatchEvent(drive);assert(drive.defaultPrevented);assert.equal(called.at(-1)[2],'DRIVING');
  by('searchTrailGrab').click();assert.equal(called.at(-1)[0],'destination');assert.equal(called.at(-1)[1],place);
  const pickup={name:'T2 참고 승차 위치',lat:10.81,lng:106.66,city:'hcmc'};
  w.MapSearchTrail.show(pickup.name,{label:'AI 답변',pickup:true,destination:pickup});assert(by('searchTrailDirections').parentElement.hidden);by('searchTrailToggle').click();
  url=new URL(by('searchTrailDirections').href);assert.equal(url.searchParams.get('travelmode'),'walking');assert.equal(url.searchParams.get('destination'),'10.81,106.66');assert.equal(url.searchParams.has('destination_place_id'),false);
  const walk=new w.MouseEvent('click',{bubbles:true,cancelable:true});by('searchTrailDirections').dispatchEvent(walk);assert(walk.defaultPrevented);assert.equal(called.at(-1)[2],'WALKING');
  by('searchTrailGrab').click();assert.equal(called.at(-1)[0],'pickup');assert.equal(called.at(-1)[1],pickup);
  w.MapSearchTrail.show('장소 미확인',{label:'AI 결과',destination:{name:'위치 없음'}});assert(by('searchTrailDirections').parentElement.hidden);
  w.MapSearchTrail.show(place.name,{label:'AI 결과',detail:true,destination:place});assert(by('mapSearchTrail').hidden,'detail actions must not be duplicated on map');w.MapSearchTrail.exit();assert(by('mapSearchTrail').hidden);w.close();
 }
 const w=new JSDOM(html,{url:'https://viettrip-vietnam-map.pages.dev/',runScripts:'outside-only'}).window;
 w.state={city:'hcmc'};let queries=[],answers=[];w.AIMapAnswer={cancel(){},advice(list,text){answers.push(text);list.textContent=text;}};
 w.fetch=async(u,o)=>{queries.push(JSON.parse(o.body).query);return {ok:true,json:async()=>({intent:{mode:'advice',answer:'즉시 답변',terms:[],unsupported:[]}})}};
 w.HTMLFormElement.prototype.requestSubmit=function(){throw Error('direct questions must not depend on requestSubmit')};
 w.eval(read('ai-map-search.js'));let d=w.document;
 const example=d.querySelector('#aiMapExamples [data-question]');example.click();assert.equal(queries.length,1);assert.equal(queries[0],example.dataset.question);await tick();assert.equal(d.getElementById('aiMapTitle').textContent,'AI 답변');assert.equal(answers.length,1);
 await w.AIMapSearch.ask('다른 추천 질문을 바로 실행');assert.equal(queries.length,2);assert.equal(answers.length,2);
 const input=d.getElementById('aiMapQuestion');input.value='직접 입력한 질문';input.dispatchEvent(new w.Event('input'));input.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));await tick();assert.equal(queries.length,3);assert.equal(queries[2],'직접 입력한 질문');w.close();
 console.log('PASS normal/AI search route actions, airport pickup distinction, missing destination and instant AI question submission');
})().catch(e=>{console.error(e);process.exitCode=1});
