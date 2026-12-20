import {readShare,preview,uuid,escape,ORIGIN} from '../../_lib/ai-share.js';
const key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vcHh0YWRmaW1zaHlkc3NrY3lxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk1NjcyMDYsImV4cCI6MjEwNTE0MzIwNn0.iPS9NPtWvxV6NSe1uL4vTb-76EC-FGdS_jyUU4IRuzo";
function errorPage(status,message){return new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>베트남맵 AI 공유</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:480px;margin:60px auto;padding:20px;color:#203344}a{color:#2458c8}</style><h1>베트남맵 AI 공유</h1><p>'+escape(message)+'</p><a href="/">베트남맵 열기</a></html>',{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});}
export function withPreview(html,shared){
 const {snapshot,id}=shared,p=preview(snapshot),link=ORIGIN+'/share/ai/'+id,image=ORIGIN+'/assets/icons/vietmap-512.png';
 const data=JSON.stringify(shared).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
 const tags=[
  '<base href="/">','<title>'+escape(p.title)+'</title>','<meta name="description" content="'+escape(p.description)+'">',
  ...Object.entries({'og:type':'website','og:title':p.title,'og:description':p.description,'og:image':image,'og:url':link,'og:site_name':'일상탈출 베트남맵'}).map(([k,v])=>'<meta property="'+k+'" content="'+escape(v)+'">'),
  '<meta name="twitter:card" content="summary">','<meta name="twitter:title" content="'+escape(p.title)+'">','<meta name="twitter:description" content="'+escape(p.description)+'">','<meta name="twitter:image" content="'+image+'">',
  '<meta name="robots" content="noindex, nofollow">','<link rel="canonical" href="'+link+'">','<script id="sharedAIData" type="application/json">'+data+'</script>'
 ];
 return html.replace(/<head([^>]*)>([\s\S]*?)<\/head>/i,(_,attrs,head)=>'<head'+attrs+'>'+tags.join('\n')+'\n'+head.replace(/<base\b[^>]*>/gi,'').replace(/<title>[\s\S]*?<\/title>/gi,'').replace(/<meta\s+(?:property="og:[^"]+"|name="(?:description|twitter:[^"]+|robots)")\s+content="[^"]*"\s*\/?\s*>/gi,'').replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/gi,'')+'</head>');
}
export async function onRequest({request,params,env}){
 if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
 const id=String(params.id||'').toLowerCase();
 if(!uuid(id))return errorPage(404,'공유 링크를 찾을 수 없습니다.');
 try{
  const shared=await readShare(id,key);if(!shared)return errorPage(404,'저장된 AI 답변을 찾을 수 없습니다.');
  const base=await env.ASSETS.fetch(new Request(ORIGIN+'/'));
  if(!base.ok)throw Error('map unavailable');
  const headers=new Headers(base.headers);for(const h of ['Content-Length','Content-Encoding','ETag','Last-Modified'])headers.delete(h);
  headers.set('Cache-Control','no-store');headers.set('X-Map-Link-Preview','ai');headers.set('X-Robots-Tag','noindex, nofollow');headers.set('Content-Type','text/html; charset=utf-8');
  return new Response(request.method==='HEAD'?null:withPreview(await base.text(),shared),{headers,status:200});
 }catch{return errorPage(503,'공유 답변을 일시적으로 불러오지 못했습니다. 잠시 후 다시 열어 주세요.');}
}
