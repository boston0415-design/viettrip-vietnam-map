// Public metadata only: no admin credentials or writes.
const origin='https://viettrip-vietnam-map.pages.dev';
const endpoint='https://oopxtadfimshydsskcyq.supabase.co';
const anon="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vcHh0YWRmaW1zaHlkc3NrY3lxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk1NjcyMDYsImV4cCI6MjEwNTE0MzIwNn0.iPS9NPtWvxV6NSe1uL4vTb-76EC-FGdS_jyUU4IRuzo";
const shareCode='20270101-direct1';
const imageFallback=origin+'/assets/icons/vietmap-512.png?v=20261216-v2';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tidy=(value,max=140)=>{
 const chars=Array.from(String(value??'').replace(/[\s\u0000-\u001f\u007f]+/g,' ').trim());
 return chars.length>max?chars.slice(0,max-1).join('')+'…':chars.join('');
};
const categories={restaurant:'식당',spa:'마사지',barber:'이발소',stay:'숙소',karaoke:'가라오케',cafe:'카페',exchange:'환전소',shopping:'쇼핑',market:'시장',attraction:'관광명소',bar:'클럽·바',golf:'골프장',pharmacy:'약국',public_office:'공공기관',hospital:'병원'};
const httpsImage=value=>{
 if(typeof value!=='string'||value.length>4000)return '';
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}
};
export function photo(place,reviews=[]){
 for(const row of [place,...reviews]){
  for(const value of Array.isArray(row?.photo_urls)?row.photo_urls:[]){const url=httpsImage(value);if(url)return url;}
 }
 return '';
}
export function preview(place,reviews,available=true){
 const name=tidy(place.name,120)||'등록 업소';
 const scores=available?[place.initial_rating,...reviews.map(r=>r.rating)].filter(v=>v!==null&&v!==undefined&&v!=='').map(Number).filter(v=>Number.isFinite(v)&&v>=1&&v<=5):[];
 const rating=scores.length?(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1):null;
 const count=scores.length;
 const summary=tidy(place.description,135);
 const category=tidy(categories[place.category]||place.category,36),sub=tidy(place.subcategory,36),area=tidy(place.area,40);
 const labels=[...new Set([area,category,sub].filter(Boolean))].join(' · ');
 const address=tidy(place.address,145);
 const detail=summary||address||'지도에서 업소 위치와 회원 후기를 확인하세요.';
 const description=tidy([rating!==null?'회원 평균 ★ '+rating+'/5 · 평가 '+count+'개':available?'아직 회원 평가 없음':'회원 평가 정보 확인 중',labels,detail].filter(Boolean).join(' | '),190);
 return {name,title:name+(rating!==null?' · ★ '+rating:''),description,rating,count,labels,detail,address,image:photo(place,reviews)||imageFallback,hasPhoto:Boolean(photo(place,reviews))};
}
function storedImage(value){
 const url=httpsImage(value);if(!url)return '';
 const u=new URL(url);
 return u.origin===endpoint&&/^\/storage\/v1\/object\/public\/(place-photos|review-photos)\/[a-zA-Z0-9_./%-]+$/.test(u.pathname)&&!u.search&&!u.hash?url:'';
}
function imageType(value){
 const pathname=new URL(value).pathname.toLowerCase();
 if(/\.jpe?g$/.test(pathname))return 'image/jpeg';
 if(pathname.endsWith('.png'))return 'image/png';
 if(pathname.endsWith('.webp'))return 'image/webp';
 if(pathname.endsWith('.gif'))return 'image/gif';
 return '';
}
function versionedPhoto(id,source){return storedImage(source)?origin+'/share/photo/'+encodeURIComponent(id)+'?v=5':source;}
function enrich(p,id){
 const ratingText=p.rating!==null?'회원 평균 ★ '+p.rating+'/5 · 평가 '+p.count+'개':'';
 const title=tidy([p.name,p.rating!==null?'★ '+p.rating:'',p.address].filter(Boolean).join(' · '),175);
 const description=tidy([ratingText||p.description.split(' | ')[0],p.labels,p.address,p.detail!==p.address?p.detail:''].filter(Boolean).join(' · '),260);
 return {...p,title,description,image:versionedPhoto(id,p.image),imageType:imageType(p.image)};
}
async function publicRead(table,query,signal){
 const response=await fetch(endpoint+'/rest/v1/'+table+'?'+query,{headers:{apikey:anon,Authorization:'Bearer '+anon},signal});
 if(!response.ok)throw Error('lookup');
 const rows=await response.json();
 if(!Array.isArray(rows))throw Error('invalid response');
 return rows;
}
async function getReviews(id,signal){
 const rows=[];
 for(let i=0;i<20;i++){
  const page=await publicRead('reviews_public','select=rating,photo_urls&place_id=eq.'+encodeURIComponent(id)+'&order=created_at.desc,id.desc&limit=500&offset='+(i*500),signal);
  rows.push(...page);
  if(page.length<500)return rows;
 }
 // Never display a partial average as if it represented all reviews.
 throw Error('too many rows');
}
const validId=id=>/^[a-zA-Z0-9_-]{1,160}$/.test(id);
const placeFields='select=id,name,address,area,category,subcategory,description,initial_rating,photo_urls&id=eq.';
const lookupPlace=(id,signal)=>publicRead('places_public',placeFields+encodeURIComponent(id)+'&limit=1',signal);
async function lookup(id,signal){
 const [placesResult,reviewsResult]=await Promise.allSettled([lookupPlace(id,signal),getReviews(id,signal)]);
 if(placesResult.status!=='fulfilled')throw Error('lookup');
 if(!placesResult.value.length)return null;
 return {place:placesResult.value[0],reviews:reviewsResult.status==='fulfilled'?reviewsResult.value:[],available:reviewsResult.status==='fulfilled'};
}
// Browser navigations can skip both preview lookups. Unfurlers still get the
// business-specific Open Graph document at the original share URL.
function isNavigation(request){
 return request.headers.get('Sec-Fetch-Mode')==='navigate'||['document','iframe'].includes(request.headers.get('Sec-Fetch-Dest'));
}
export async function onRequest({request,params}){
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 const id=String(params.id||'');
 if(!validId(id))return new Response('Invalid place',{status:400});
 const map=origin+'/?place='+encodeURIComponent(id);
 const inspect=new URL(request.url).searchParams.get('preview')==='1';
 if(!inspect&&isNavigation(request)){
  return new Response(null,{status:302,headers:{Location:map,'Cache-Control':'no-store','X-Share-Code':shareCode}});
 }
 let result;
 try{result=await lookup(id,AbortSignal.timeout(6500));}catch{return new Response('잠시 후 다시 열어 주세요.',{status:503,headers:{'Cache-Control':'no-store'}});}
 if(!result)return new Response('등록된 장소를 찾을 수 없습니다.',{status:404,headers:{'Cache-Control':'no-store'}});
 const clean=new URL(request.url).pathname.startsWith('/share/business/');
 const canonical=origin+(clean?'/share/business/':'/share/place/')+encodeURIComponent(id)+(clean?'':'?v=3');
 const raw=preview(result.place,result.reviews,result.available),p=clean?enrich(raw,id):raw;
 return page({request,p,canonical,stableCard:inspect,map,reviewsAvailable:result.available});
}
function page({request,p,canonical,stableCard=true,map,reviewsAvailable=true,actionLabel='베트남맵에서 위치 보기'}){
 const title=escape(p.title),name=escape(p.name),description=escape(p.description),image=escape(p.image);
 const meta=(property,value)=>'<meta property="'+property+'" content="'+escape(value)+'">';
 const twitter=(name,value)=>'<meta name="'+name+'" content="'+escape(value)+'">';
 // Older in-app browsers without Fetch Metadata headers follow the link
 // using location.replace. Do not paint a card or download its hero first.
 const html=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · 베트남맵</title>
<link rel="canonical" href="${escape(canonical)}"><meta name="description" content="${description}"><meta name="robots" content="index,follow,max-image-preview:large">
${meta('og:type','website')}${meta('og:locale','ko_KR')}${meta('og:site_name','일상탈출 베트남맵')}${meta('og:title',p.title)}${meta('og:description',p.description)}${meta('og:image',p.image)}${meta('og:image:secure_url',p.image)}${p.imageType?meta('og:image:type',p.imageType):''}${meta('og:image:alt',p.hasPhoto?p.name+' 사진'+(p.imageSource?' · '+p.imageSource:''):'일상탈출 베트남맵')}${!p.hasPhoto?meta('og:image:width','512')+meta('og:image:height','512'):''}${meta('og:url',canonical)}
${twitter('twitter:card','summary_large_image')}${twitter('twitter:title',p.title)}${twitter('twitter:description',p.description)}${twitter('twitter:image',p.image)}${twitter('twitter:image:alt',p.hasPhoto?p.name+' 사진':'일상탈출 베트남맵')}
<link rel="icon" href="/assets/icons/vietmap-192.png">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#f0f4f8;color:#1e3042;font:15px/1.6 system-ui,-apple-system,"Noto Sans KR","Malgun Gothic",sans-serif;padding:24px 14px;display:grid;place-items:center}main{width:min(100%,460px);background:white;border:1px solid #dbe3eb;border-radius:18px;overflow:hidden;box-shadow:0 8px 35px #22394f14}.hero{width:100%;aspect-ratio:1.91;object-fit:cover;background:#edf2f5;display:block}.hero.logo{object-fit:contain;padding:16px;background:#e8f0ef}.body{padding:20px}.brand{font-size:12px;color:#627386;margin:0 0 6px;font-weight:600}h1{font-size:23px;line-height:1.3;margin:0 0 9px;overflow-wrap:anywhere;letter-spacing:-.045em}.rating{display:flex;align-items:center;gap:7px;font-size:13px;color:#526477;margin:0 0 8px}.rating strong{color:#9b6a0d;font-size:18px;font-weight:700}.labels{color:#526477;font-size:13px;margin:0 0 10px}.summary{font-size:15px;margin:0 0 10px;white-space:pre-line;overflow-wrap:anywhere}.address{font-size:12px;color:#576b7b;margin:0 0 18px;overflow-wrap:anywhere}a{display:block;padding:12px 16px;border-radius:11px;background:#1d4ed8;color:white;text-align:center;text-decoration:none;font-weight:650}a:focus-visible{outline:2px solid #1d4ed8;outline-offset:3px}.source{display:inline;background:none;color:#526477;padding:0;border:0;font-size:11px;text-decoration:underline;font-weight:400}.sourceNote{margin:8px 0 14px;font-size:11px;color:#576b7b}</style></head>
<body>`;
 const content=stableCard?`<main><img class="hero${p.hasPhoto?'':' logo'}" src="${image}" alt="${escape(p.hasPhoto?p.name+' 사진':'베트남맵')}"><div class="body"><p class="brand">일상탈출 베트남맵</p><h1>${name}</h1><p class="rating">${p.rating!==null?`<strong>★ ${escape(p.rating)}</strong><span>회원 평가 ${p.count}개</span>`:escape(p.ratingLabel||(reviewsAvailable?'아직 회원 평가 없음':'회원 평가 정보 확인 중'))}</p>${p.labels?`<p class="labels">${escape(p.labels)}</p>`:''}<p class="summary">${escape(p.detail)}</p>${p.address&&p.detail!==p.address?`<p class="address">${escape(p.address)}</p>`:''}${p.sourceUrl?`<p class="sourceNote">사진: <a class="source" href="${escape(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escape(p.imageSource)}</a></p>`:'' }<a id="openSharedBusiness" href="${escape(map)}">${escape(actionLabel)}</a></div></main>`:
 `<a id="openSharedBusiness" hidden href="${escape(map)}"></a><script src="/assets/js/share-open.js?v=20261217-og2"></script><noscript><a href="${escape(map)}">업소 상세 보기</a></noscript>`;
 return new Response(request.method==='HEAD'?null:html+content+'</body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':stableCard&&reviewsAvailable?'public, max-age=60, s-maxage=300':'no-store','X-Content-Type-Options':'nosniff','X-Share-Code':shareCode,'Content-Security-Policy':"default-src 'none'; img-src https:; style-src 'unsafe-inline'; script-src 'self'; base-uri 'none'; frame-ancestors 'none'"}});
}

/* Only known, publicly uploaded place/review photos can pass through this
   same-origin endpoint. Never proxy arbitrary URLs or Google Places photos. */
export async function onRequestPhoto({request,params}){
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 const id=String(params.id||'');if(!validId(id))return new Response('Invalid place',{status:400});
 const redirect=(url,reason)=>new Response(null,{status:302,headers:{Location:url,'Cache-Control':'no-store','X-Share-Photo-Status':reason,'X-Share-Code':shareCode}});
 let source='';
 try{
  const signal=AbortSignal.timeout(6500),rows=await lookupPlace(id,signal);
  if(!rows.length)return new Response('Not found',{status:404});
  source=storedImage(photo(rows[0]));
  if(!source){try{source=storedImage(photo(rows[0],await getReviews(id,signal)));}catch{}}
  if(!source)return redirect(imageFallback,'no-public-photo');
  // Never substitute an unrelated image when an uploaded photo is registered.
  // If the object store redirects/denies the edge fetch, let the scraper access
  // that exact public object directly (not an arbitrary redirect destination).
  let target=source,upstream;
  const mediaSignal=AbortSignal.timeout(6500);
  for(let attempt=0;attempt<2;attempt++){
   upstream=await fetch(target,{method:request.method,redirect:'manual',signal:mediaSignal,headers:{Accept:'image/*'}});
   if(upstream.status>=300&&upstream.status<400){
    const location=upstream.headers.get('location');
    const next=location?storedImage(new URL(location,target).href):'';
    if(next&&next!==target){target=next;continue;}
    return redirect(source,'upstream-redirect');
   }
   break;
  }
  if(!upstream?.ok)return redirect(source,'upstream-'+(upstream?.status||'unavailable'));
  const length=Number(upstream.headers.get('content-length')||0);
  if(length>8*1024*1024)return redirect(source,'large-photo');
  const declared=(upstream.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
  const allowed=['image/jpeg','image/png','image/webp','image/gif'];
  const headers={'Cache-Control':'public, max-age=300, s-maxage=900','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'cross-origin','Content-Disposition':'inline','X-Share-Code':shareCode};
  if(request.method==='HEAD'){
   const type=allowed.includes(declared)?declared:imageType(source);
   return type?new Response(null,{headers:{...headers,'Content-Type':type}}):redirect(source,'unknown-image-type');
  }
  const bytes=await upstream.arrayBuffer();
  if(!bytes.byteLength||bytes.byteLength>8*1024*1024)return redirect(source,'invalid-image-size');
  const a=new Uint8Array(bytes),ascii=(i,n)=>String.fromCharCode(...a.slice(i,i+n));
  const type=a[0]===255&&a[1]===216&&a[2]===255?'image/jpeg':a[0]===137&&ascii(1,3)==='PNG'?'image/png':ascii(0,4)==='RIFF'&&ascii(8,4)==='WEBP'?'image/webp':ascii(0,3)==='GIF'?'image/gif':'';
  if(!type)return redirect(source,'unsupported-image-format');
  return new Response(bytes,{headers:{...headers,'Content-Type':type}});
 }catch{return redirect(source||imageFallback,source?'edge-fetch-unavailable':'lookup-unavailable');}
}
const michelinTiers={star:'미쉐린 1스타',bib:'빕 구르망',selected:'미쉐린 셀렉티드'};
const michelinCities={hcmc:'호치민',hanoi:'하노이',danang:'다낭'};
const michelinCuisineNames={'Vietnamese':'베트남 요리','Vietnamese Contemporary':'현대 베트남 요리','Noodles':'면 요리','Innovative':'창의적 요리','International':'세계 요리','French':'프랑스 요리','Japanese':'일식','Chinese':'중식','Seafood':'해산물','Street Food':'길거리 음식','Vegetarian':'채식','Contemporary':'현대 요리','Asian':'아시아 요리','Sushi':'스시','European':'유럽 요리','Italian':'이탈리아 요리','Modern Cuisine':'모던 요리','Steakhouse':'스테이크','Thai':'태국 요리','Korean':'한식','Cantonese':'광둥 요리','Mediterranean Cuisine':'지중해 요리','Latin American':'중남미 요리','Fish and Seafood':'생선·해산물','Asian Contemporary':'현대 아시아 요리','European Contemporary':'현대 유럽 요리','French Contemporary':'현대 프랑스 요리','British Contemporary':'현대 영국 요리','Teppanyaki':'철판 요리','Korean Contemporary':'현대 한식','Fusion':'퓨전 요리','Indian':'인도 요리','Rice Dishes':'쌀 요리','Small eats':'간단한 음식','Italian Contemporary':'현대 이탈리아 요리'};
const verifiedMichelinInfo={
 'danang-la-maison-1888':{
  summary:'인터컨티넨탈 다낭 리조트의 현대 프랑스 파인다이닝. 크리스티앙 르 스케르 셰프의 계절별 코스 요리와 와인 페어링이 특징입니다.',
  image:'https://digital.ihg.com/is/image/ihg/intercontinental-danang-8210244397-2x1',
  imageSource:'인터컨티넨탈 다낭(IHG) 공식 홈페이지',
  sourceUrl:'https://www.ihg.com/intercontinental/hotels/us/en/danang-city/dadha/hoteldetail/dining',
  imageType:'image/jpeg'
 }
};
export async function onRequestMichelin({request,env}){
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 let id;try{id=decodeURIComponent(new URL(request.url).pathname.split('/').pop());}catch{return new Response('Invalid place',{status:400});}
 if(!/^[a-zA-Z0-9_%.-]{1,200}$/.test(id))return new Response('Invalid place',{status:400});
 try{
  const staticResponse=await env.ASSETS.fetch(new Request(origin+'/assets/data/michelin-vietnam-2026.json'));
  if(!staticResponse.ok)throw Error('directory');
  const data=await staticResponse.json();
  const p=data.restaurants.find(x=>x.id===id);
  if(!p)return new Response('등록된 미쉐린 업소를 찾을 수 없습니다.',{status:404});
  let member=null;if(p.memberId&&validId(p.memberId)){try{member=await lookup(p.memberId,AbortSignal.timeout(6500));}catch{}}
  const m=member?preview(member.place,member.reviews,member.available):null;
  const label=michelinTiers[p.tier]||'미쉐린 가이드',city=michelinCities[p.city]||'베트남';
  const rank=[label,p.green?'그린 스타':''].filter(Boolean).join(' · ');
  const name=tidy(p.name,120),address=tidy(p.address,160);
  const facts=verifiedMichelinInfo[p.id];
  const cuisine=michelinCuisineNames[p.cuisine]||tidy(p.cuisine,50)||'요리';
  const summary=facts?.summary||((m?.detail&&m.detail!==m.address)?m.detail:city+'의 '+cuisine+' 미쉐린 가이드 선정 레스토랑입니다.');
  const memberPhoto=Boolean(m?.hasPhoto),officialPhoto=!memberPhoto&&facts?.image;
  const image=memberPhoto?versionedPhoto(p.memberId,m.image):officialPhoto||imageFallback;
  const sourceLabel=officialPhoto?facts.imageSource:'';
  const info={name,title:tidy([name,p.tier==='star'?'★ '+rank:rank,m?.rating!=null?'회원 ★ '+m.rating:'',city].filter(Boolean).join(' · '),175),
   description:tidy([rank,m?.rating!=null?'회원 평균 ★ '+m.rating+'/5 · 평가 '+m.count+'개':'',summary,address,sourceLabel?'사진: '+sourceLabel:''].filter(Boolean).join(' | '),320),
   labels:[rank,city,cuisine].filter(Boolean).join(' · '),detail:summary,address,
   rating:m?.rating??null,count:m?.count??0,ratingLabel:rank,image,imageType:memberPhoto?imageType(m.image):officialPhoto?facts.imageType:'image/png',
   hasPhoto:Boolean(memberPhoto||officialPhoto),imageSource:sourceLabel,sourceUrl:officialPhoto?facts.sourceUrl:''};
  const canonical=origin+'/share/michelin/'+encodeURIComponent(id);
  return page({request,p:info,canonical,map:origin+'/?michelin='+encodeURIComponent(id),actionLabel:'베트남맵에서 맛집 보기',reviewsAvailable:!member||member.available});
 }catch{return new Response('잠시 후 다시 열어 주세요.',{status:503,headers:{'Cache-Control':'no-store'}});}
}

/* Legacy links copied from the map or cafe posts. Metadata is generated from
   the same public share handler as query-free links; the real map remains
   the response body so humans keep the original click-to-map behavior. */
export async function onRequestLegacyRoot(context){
 const {request,env}=context;
 const url=new URL(request.url);
 if(!['GET','HEAD'].includes(request.method)||url.pathname!=='/')return context.next();
 const mic=url.searchParams.get('michelin')||'';
 const placeId=url.searchParams.get('place')||'';
 const isMic=/^(?:hcmc|hanoi|danang)-[a-zA-Z0-9_%.-]{1,195}$/.test(mic);
 const isPlace=!isMic&&validId(placeId);
 if(!isMic&&!isPlace)return context.next();
 if(isPlace&&isNavigation(request))return context.next();
 const id=isMic?mic:placeId,kind=isMic?'michelin':'business',key=isMic?'michelin':'place';
 const canonical=origin+'/?'+key+'='+encodeURIComponent(id);
 const shareRequest=new Request(origin+'/share/'+kind+'/'+encodeURIComponent(id),{method:'GET'});
 const cardPromise=isMic?onRequestMichelin({request:shareRequest,env}):onRequest({request:shareRequest,params:{id}});
 let base;
 try{
  const [mapResponse,card]=await Promise.all([context.next(),cardPromise]);
  base=mapResponse;
  if(!base.ok||!card.ok||!base.headers.get('content-type')?.includes('text/html'))return base;
  const headers=new Headers(base.headers);
  // Metadata belongs to a particular query, not to the generic cached map.
  for(const h of ['Content-Length','Content-Encoding','ETag','Last-Modified'])headers.delete(h);
  headers.set('Cache-Control','no-store');headers.set('X-Share-Code',shareCode);headers.set('X-Map-Link-Preview',kind);
  if(request.method==='HEAD')return new Response(null,{status:base.status,headers});
  const cardHtml=await card.text();
  const head=cardHtml.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1]||'';
  const title=head.match(/<title>[\s\S]*?<\/title>/i)?.[0];
  if(!title)return base;
  const tags=(head.match(/<meta\s+(?:property="og:[^"]+"|name="(?:description|twitter:[^"]+|robots)")\s+content="[^"]*"\s*\/?\s*>/gi)||[]).filter(tag=>!tag.includes('property="og:url"'));
  tags.push('<meta property="og:url" content="'+escape(canonical)+'">','<link rel="canonical" href="'+escape(canonical)+'">');
  // Read only after the preview has been validated. This leaves the real app's
  // markup, scripts, styles and selection behavior completely unchanged.
  const original=await base.text();
  const updated=original.replace(/<head([^>]*)>([\s\S]*?)<\/head>/i,(_,attrs,html)=>{
   const clean=html.replace(/<title>[\s\S]*?<\/title>/gi,'').replace(/<meta\s+(?:property="og:[^"]+"|name="(?:description|twitter:[^"]+|robots)")\s+content="[^"]*"\s*\/?\s*>/gi,'').replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/gi,'');
   return '<head'+attrs+'>'+clean+'\n'+title+'\n'+tags.join('\n')+'\n</head>';
  });
  return new Response(updated,{status:base.status,headers});
 }catch{if(base&&!base.bodyUsed)return base;return context.next();}
}
