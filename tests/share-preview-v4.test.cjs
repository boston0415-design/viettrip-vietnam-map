const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const {onRequest,onRequestPhoto,onRequestMichelin,onRequestLegacyRoot}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('functions/share/place/[id].js','utf8')).toString('base64'));
 const origin='https://viettrip-vietnam-map.pages.dev';
 const stored='https://oopxtadfimshydsskcyq.supabase.co/storage/v1/object/public/place-photos/demo/real.webp';
 const place={id:'demo',name:'업소 <사진>',address:'277 Nguyễn Trãi, Hồ Chí Minh',area:'호치민',category:'restaurant',description:'업소 안내',initial_rating:5,photo_urls:[stored]};
 let images=0,places=place,reviews=[{rating:4,photo_urls:[]}],failImage=false,seen=[];
 const original=global.fetch;
 global.fetch=async(url,options={})=>{
  seen.push({url:String(url),method:options.method});
  const u=new URL(url);
  if(u.pathname.endsWith('/places_public'))return Response.json(places?[places]:[]);
  if(u.pathname.endsWith('/reviews_public'))return Response.json(reviews);
  if(url===stored){images++;assert.equal(options.redirect,'manual');return failImage?new Response('failed',{status:404}):new Response(options.method==='HEAD'?null:Uint8Array.of(82,73,70,70,4,0,0,0,87,69,66,80),{headers:{'Content-Type':'image/webp','Content-Length':'12'}});}
  throw Error('Unexpected URL');
 };
 const request=new Request(origin+'/share/business/demo');
 try{
  for(const agent of ['Naver preview test','Messenger preview test']){
   const r=await onRequest({request:new Request(request.url,{headers:{'User-Agent':agent}}),params:{id:'demo'}});
   assert.equal(r.status,200);const html=await r.text();
   assert.match(html,/<meta property="og:title" content="업소 &lt;사진&gt; · ★ 4.5 · 277 Nguyễn Trãi/);
   assert.match(html,/<meta property="og:description" content="회원 평균 ★ 4.5\/5 · 평가 2개/);
   assert(html.includes('og:image" content="'+origin+'/share/photo/demo?v=5"'));
   assert(html.includes('og:image:type" content="image/webp"'));
   assert(html.includes('og:url" content="'+request.url+'"'));assert(html.includes('share-open.js'));assert(!html.includes('http-equiv="refresh"'));
   assert.match(html,/\?place=demo"/);assert(!html.includes('navigate=1'));assert(!html.includes('업소 <사진>'));
  }
  const photoRequest=new Request(origin+'/share/photo/demo');
  const img=await onRequestPhoto({request:photoRequest,params:{id:'demo'}});assert.equal(img.status,200);assert.equal(img.headers.get('content-type'),'image/webp');assert.equal((await img.arrayBuffer()).byteLength,12);assert.equal(images,1);
  const head=await onRequestPhoto({request:new Request(photoRequest.url,{method:'HEAD'}),params:{id:'demo'}});assert.equal(head.status,200);assert.equal(await head.text(),'');
  failImage=true;const broken=await onRequestPhoto({request:photoRequest,params:{id:'demo'}});assert.equal(broken.status,302);assert.equal(broken.headers.get('location'),stored);failImage=false;
  places={...place,photo_urls:[]};const missing=await onRequest({request,params:{id:'demo'}});assert.match(await missing.text(),/og:image" content="[^"]+vietmap-512\.png/);
  places={...place,photo_urls:['https://example.invalid/other.jpg']};const external=await onRequestPhoto({request:photoRequest,params:{id:'demo'}});assert.equal(external.status,302);assert(!seen.some(x=>x.url.includes('example.invalid')));
  places=place;
  const mic={id:'hcmc-%C4%91ong-pho',name:'Đông Phố',address:'57 Hồ Xuân Hương',city:'hcmc',tier:'selected',cuisine:'Vietnamese',memberId:'demo'};
  const env={ASSETS:{fetch:async(req)=>{assert.equal(new URL(req.url).pathname,'/assets/data/michelin-vietnam-2026.json');return Response.json({restaurants:[mic,{...mic,id:'hcmc-other',memberId:null,tier:'star'},{id:'danang-la-maison-1888',name:'La Maison 1888',city:'danang',tier:'star',cuisine:'French Contemporary',address:'InterContinental Danang Sun Peninsula Resort, Son Tra Ward, Da Nang'}]})}}};
  const micUrl=origin+'/share/michelin/'+encodeURIComponent(mic.id);
  const mh=await onRequestMichelin({request:new Request(micUrl),env});assert.equal(mh.status,200);const html=await mh.text();assert(html.includes('og:url" content="'+micUrl+'"'));assert.match(html,/미쉐린 셀렉티드/);assert.match(html,/\/share\/photo\/demo/);assert(html.includes('/?michelin='+encodeURIComponent(mic.id)));
  const unlinked=await onRequestMichelin({request:new Request(origin+'/share/michelin/hcmc-other'),env});const text=await unlinked.text();assert.match(text,/미쉐린 1스타/);assert.match(text,/vietmap-512\.png/);assert(!text.includes('★ 4.5'));
  assert.equal((await onRequestMichelin({request:new Request(origin+'/share/michelin/missing'),env})).status,404);
  // Old query links must expose real metadata without redirecting or changing the map app.
  const fixture='<!doctype html><html><head><title>Generic map</title><meta name="description" content="old"><meta property="og:title" content="Generic map"><meta property="og:description" content="old"><meta property="og:image" content="generic.png"><meta property="og:image:width" content="512"><meta property="og:url" content="old"><meta name="twitter:title" content="Generic"><link rel="stylesheet" href="./assets/map.css"></head><body><div id="map">MAP APP</div><script src="./assets/map.js"></script></body></html>';
  const next=()=>Promise.resolve(new Response(fixture,{headers:{'Content-Type':'text/html; charset=utf-8','ETag':'original'}}));
  const legacyUrl=origin+'/?michelin=danang-la-maison-1888';
  const oldResponse=await onRequestLegacyRoot({request:new Request(legacyUrl+'&preview=6'),env,next});
  assert.equal(oldResponse.status,200);assert.equal(oldResponse.headers.get('x-map-link-preview'),'michelin');assert.equal(oldResponse.headers.get('etag'),null);
  const oldHtml=await oldResponse.text();
  assert.match(oldHtml,/<meta property="og:title" content="La Maison 1888 · ★ 미쉐린 1스타/);
  assert.match(oldHtml,/<meta property="og:description" content="미쉐린 1스타 \| 인터컨티넨탈 다낭 리조트의 현대 프랑스 파인다이닝/);
  assert.match(oldHtml,/og:image" content="https:\/\/digital\.ihg\.com\/is\/image\/ihg\/intercontinental-danang-8210244397-2x1"/);
  assert(oldHtml.includes('og:url" content="'+legacyUrl+'"'));assert(oldHtml.includes('<div id="map">MAP APP</div>'));assert(oldHtml.includes('./assets/map.js'));
  assert.equal((oldHtml.match(/property="og:title"/g)||[]).length,1);assert(!oldHtml.includes('Generic map'));assert(!oldHtml.includes('http-equiv="refresh"'));
  const normal=await onRequestLegacyRoot({request:new Request(origin+'/?michelin=danang'),env,next});assert.equal(await normal.text(),fixture);
  const generic=await onRequestLegacyRoot({request:new Request(origin+'/'),env,next});assert.equal(await generic.text(),fixture);
  const invalid=await onRequestLegacyRoot({request:new Request(origin+'/?michelin=danang-missing'),env,next});assert.equal(await invalid.text(),fixture);
  const oldBusiness=await onRequestLegacyRoot({request:new Request(origin+'/?place=demo&navigate=1'),env,next});const oldBusinessHtml=await oldBusiness.text();assert.match(oldBusinessHtml,/업소 &lt;사진&gt; · ★ 4.5/);assert(oldBusinessHtml.includes('/share/photo/demo?v=5'));assert(oldBusinessHtml.includes('MAP APP'));
  const source=await onRequestMichelin({request:new Request(origin+'/share/michelin/danang-la-maison-1888'),env});assert.match(await source.text(),/사진: <a class="source"/);
  assert(!seen.some(x=>x.method==='POST'||x.method==='PUT'||x.method==='DELETE'));
 }finally{global.fetch=original;}
 console.log('PASS query-free business/Michelin links, static crawler metadata, address/actual ratings, same-origin photo GET/HEAD, fallback, no arbitrary proxy, read-only requests');
})().catch(e=>{console.error(e);process.exitCode=1;});
