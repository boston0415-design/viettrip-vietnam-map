const {JSDOM}=require('jsdom');const fs=require('fs');const assert=require('node:assert/strict');
for(const width of [390,1280]){
 const d=new JSDOM('<div id="aiMapResults"></div><div id="aiMapExamples"></div><div id="aiMapTitle"></div><div id="aiMapStatus"></div><div id="aiMapNote"></div>',{runScripts:'outside-only'});const w=d.window;w.innerWidth=width;
 w.eval('var view={center:{lat:21,lng:105},zoom:12};var state={city:"hanoi",navCategory:null,map:{getCenter:()=>view.center,getZoom:()=>view.zoom,setCenter:p=>view.center=p,setZoom:z=>view.zoom=z}};var EXTRA_DATA={hcmc:{points:[1,2,3].map(n=>({type:"그랩승차",name:"Grab T"+n+" 승차",lat:10+n/100,lng:106}))}};var selected="";');let closed=0,trail=null;w.ChatDock={close(){closed++}};w.google={maps:{SymbolPath:{CIRCLE:0},Marker:class{constructor(opts){w.selected=opts.title;this.opts=opts}setMap(m){if(m===null)w.selected=""}}}};w.MapSearchTrail={show(name,actions){trail={name,actions}},exit(){if(trail){const old=trail;trail=null;old.actions.clear()}},back(){this.exit()}};
 w.eval(fs.readFileSync('assets/js/ai-airport-pickup.js','utf8'));const a=w.AIAirportPickup,list=w.document.getElementById('aiMapResults');
 assert(a.matches('공항에서 그랩타고 싶어'));a.render(list);assert(list.textContent.includes('떤선녓'));assert.equal(w.eval('selected'),'');
 assert(a.matches('떤션녓'));a.render(list);assert(list.textContent.includes('T3'));assert.equal(w.eval('selected'),'');
 [...list.querySelectorAll('button')].find(b=>b.textContent.startsWith('T2')).click();assert.equal(w.eval('selected'),'');assert.equal(closed,0);assert(list.textContent.includes('주차장'));[...list.querySelectorAll('button')].find(b=>b.textContent==='승차구역 지도 보기').click();assert.match(w.eval('selected'),/Grab T2 승차/);assert.equal(w.eval('state.city'),'hanoi');assert.equal(w.eval('state.navCategory'),null);assert.equal(closed,1);assert.equal(trail.actions.label,'AI 답변');assert.equal(trail.actions.pickup,true);assert.equal(trail.actions.destination.lat,10.02);assert.equal(trail.actions.destination.city,'hcmc');w.MapSearchTrail.exit();assert.equal(w.eval('selected'),'');assert.equal(w.eval('view.zoom'),12);
 assert(a.matches('T3'));a.render(list);a.showMap(true);assert.match(w.eval('selected'),/Grab T3 승차/);w.MapSearchTrail.exit();assert(list.textContent.includes('PNA'));
 assert.equal(a.matches('맛있는 라멘집 알려줘'),false);assert.equal(a.active,false);
 assert(a.matches('떤선녓 국제선에서 그랩 타고 싶어'));a.render(list);assert(list.textContent.includes('Grab T2'));
 assert(a.matches('공항에서 그랩 타고 싶어'));a.render(list);assert(!list.textContent.includes('Grab T2'));
 assert.equal(a.matches('호치민에서 맛있는 햄버거집 찾아서 그랩푸드로 연결해줘'),false);
 assert.equal(a.matches('호치민에서 그랩 타고 벤탄시장 가고 싶어'),false);
 assert(a.matches('공항에서 그랩 타고 싶어'));assert(a.matches('떤션녓이요'));assert(a.matches('T2요'));assert(a.matches('국내선'));a.render(list);assert(list.textContent.includes('T1 · 국내선'));
 assert.equal(a.matches('호치민 프랑스 음식점 추천해줘'),false);
 assert(a.matches('떤선녓 공항 그랩'));a.reset();assert.equal(a.active,false);

}
console.log('Airport selection, terminal context, explicit map focus, original city/filter preservation, and map return pass at mobile/desktop widths');
