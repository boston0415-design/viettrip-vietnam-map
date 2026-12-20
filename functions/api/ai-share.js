import {cleanSnapshot,createShare,json,ORIGIN} from '../_lib/ai-share.js';
// Same public publishable key as the map's existing read endpoints; RLS restricts each row to its link id.
const key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vcHh0YWRmaW1zaHlkc3NrY3lxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk1NjcyMDYsImV4cCI6MjEwNTE0MzIwNn0.iPS9NPtWvxV6NSe1uL4vTb-76EC-FGdS_jyUU4IRuzo";
export async function onRequest({request}){
 if(request.method!=='POST')return json({error:'Method not allowed'},405);
 const origin=request.headers.get('Origin');
 if(origin&&origin!==new URL(request.url).origin)return json({error:'Invalid origin'},403);
 if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'JSON required'},415);
 try{
  if(Number(request.headers.get('content-length'))>100000)return json({error:'공유할 답변이 너무 깁니다.'},413);
  const raw=await request.text();if(new TextEncoder().encode(raw).length>100000)return json({error:'공유할 답변이 너무 깁니다.'},413);
  let snapshot;try{snapshot=cleanSnapshot(JSON.parse(raw));}catch{return json({error:'공유할 답변을 확인하지 못했습니다.'},400);}
  const id=await createShare(snapshot,key);
  return json({id,url:ORIGIN+'/share/ai/'+id},201);
 }catch{return json({error:'링크를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.'},503);}
}
