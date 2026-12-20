// Public, immutable AI-answer snapshots. Do not store raw HTML or private app state.
const ORIGIN='https://viettrip-vietnam-map.pages.dev';
const ENDPOINT='https://oopxtadfimshydsskcyq.supabase.co';
const TAGS=new Set(['li','ul','ol','p','h2','h3','h4','h5','div','section','span','strong','small','b','em','i','br','a','button','dl','dt','dd','table','thead','tbody','tr','th','td']);
const ACTIONS=new Set(['place','member','ask','copy','google','airport']);
export const uuid=value=>/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value||'');
const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const safeUrl=value=>{try{const u=new URL(value,ORIGIN);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=2000?u.href:'';}catch{return '';}};
export const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function cleanSnapshot(value){
 if(!value||typeof value!=='object'||value.v!==1||!Array.isArray(value.nodes))throw Error('invalid snapshot');
 const query=str(value.query,300).trim(),title=str(value.title,180).trim();
 if(!query||!title)throw Error('missing question or answer');
 let count=0;
 function clean(n,depth=0){
  if(++count>3800||depth>20)throw Error('answer too complex');
  if(typeof n==='string')return str(n,13000);
  if(!n||!TAGS.has(n.t))return null;
  const t=n.t, out={t};
  if(n.c&&typeof n.c==='string')out.c=n.c.split(/\s+/).filter(s=>/^ai[A-Za-z0-9_-]{0,60}$/.test(s)).slice(0,8).join(' ');
  if(t==='a'){const h=safeUrl(n.h);if(h)out.h=h;else out.t='span';}
  if(t==='button'){if(ACTIONS.has(n.a)&&typeof n.x==='string'&&n.x.length<=1000){out.a=n.a;out.x=n.x;}else out.t='span';}
  if(n.n&&Array.isArray(n.n))out.n=n.n.map(v=>clean(v,depth+1)).filter(v=>v!==null);
  return out;
 }
 const nodes=value.nodes.map(n=>clean(n)).filter(n=>n!==null);
 const snapshot={v:1,query,title,status:str(value.status,1800),note:str(value.note,2500),nodes};
 if(!nodes.length||!nodes.some(n=>flatten(n).trim()))throw Error('empty answer');
 if(new TextEncoder().encode(JSON.stringify(snapshot)).length>80000)throw Error('answer too long');
 return snapshot;
}
export function flatten(n){return typeof n==='string'?n:(n?.n||[]).map(flatten).join(' ');}
const tidy=(v,n)=>Array.from(String(v).replace(/\s+/g,' ').trim()).slice(0,n).join('');
export function preview(snapshot){return {title:tidy(snapshot.query,145)+' | 베트남맵 AI',description:tidy(snapshot.nodes.map(flatten).join(' '),220)||tidy(snapshot.note||snapshot.status,220)};}
export function json(value,status=200){return new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});}
export function headers(id,key){return {apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json','x-vietmap-share-id':id};}
export async function readShare(id,key,fetcher=fetch){
 const response=await fetcher(ENDPOINT+'/rest/v1/ai_answer_shares?id=eq.'+id+'&select=id,snapshot,created_at&limit=1',{headers:headers(id,key),signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error('share lookup failed');
 const rows=await response.json();if(!rows.length)return null;
 const snapshot=cleanSnapshot(rows[0].snapshot);
 return {id,snapshot,createdAt:rows[0].created_at};
}
export async function createShare(snapshot,key,fetcher=fetch){
 const id=crypto.randomUUID();
 const response=await fetcher(ENDPOINT+'/rest/v1/ai_answer_shares',{method:'POST',headers:{...headers(id,key),Prefer:'return=minimal'},body:JSON.stringify({id,snapshot}),signal:AbortSignal.timeout(10000)});
 if(!response.ok)throw Error('share create failed');
 return id;
}
export {ORIGIN};
