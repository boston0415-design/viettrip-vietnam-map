// Share a public Google place ID without storing or requesting Google content.
const origin='https://viettrip-vietnam-map.pages.dev';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tidy=(s,n)=>Array.from(String(s||'').replace(/[\s\u0000-\u001f\u007f]+/g,' ').trim()).slice(0,n).join('');
export function onRequest({request,params}){
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  const id=params.id;
  if(!/^[A-Za-z0-9_-]{1,250}$/.test(id||''))return new Response('Invalid place ID',{status:400});
  const u=new URL(request.url),name=tidy(u.searchParams.get('name'),120)||'공유된 장소',address=tidy(u.searchParams.get('address'),145),description=address?address+' · 베트남맵에서 위치 확인':'베트남맵에서 공유된 장소의 위치와 정보를 확인하세요.';
  const destination=origin+'/?google_place='+encodeURIComponent(id),image=origin+'/assets/icons/vietmap-512.png?v=20261216-v2';
  const canonical=new URL('/share/google/'+encodeURIComponent(id),origin);if(name!=='공유된 장소')canonical.searchParams.set('name',name);if(address)canonical.searchParams.set('address',address);
  const body='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(name)+' | 베트남맵</title><meta name="description" content="'+escape(description)+'"><meta name="robots" content="noindex"><meta property="og:type" content="website"><meta property="og:title" content="'+escape(name)+'"><meta property="og:description" content="'+escape(description)+'"><meta property="og:image" content="'+image+'"><meta property="og:url" content="'+escape(canonical.href)+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+escape(name)+'"><meta name="twitter:description" content="'+escape(description)+'"><meta name="twitter:image" content="'+image+'"></head><body style="font:16px system-ui,sans-serif;padding:24px;color:#243449"><h1>'+escape(name)+'</h1><p>'+escape(description)+'</p><a id="destination" href="'+escape(destination)+'">베트남맵에서 위치 보기</a><script>location.replace(document.getElementById("destination").href);</script></body></html>';
  return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
}
