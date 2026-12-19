/* Traffic is anonymous and separate from member/device credentials. */
(()=>{
'use strict';
if(location.hostname!=='viettrip-vietnam-map.pages.dev')return;
const KEY='viettrip_analytics_browser_v1',valid=x=>/^[0-9a-f-]{36}$/i.test(x||'');
let identity,pageEvent,mapEvent;
function browserId(){if(identity)return identity;try{const old=localStorage.getItem(KEY);if(valid(old))return identity=old;const id=crypto.randomUUID();localStorage.setItem(KEY,id);return identity=localStorage.getItem(KEY)||id;}catch{return identity=crypto.randomUUID()}}
async function send(kind,event,attempt=0){try{const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/map_traffic',{method:'POST',headers:SUPABASE_HEADERS,keepalive:true,body:JSON.stringify({p_browser:browserId(),p_event:event,p_kind:kind})});if(!r.ok)throw Error('statistics unavailable');}catch{if(attempt<2)setTimeout(()=>send(kind,event,attempt+1),1500*(attempt+1))}}
function visit(){pageEvent=pageEvent||crypto.randomUUID();send('visit',pageEvent)}
window.MapTelemetry={mapLoaded(){if(mapEvent)return;mapEvent=crypto.randomUUID();send('map_load',mapEvent);}};
visit();
// Re-attribute a long-running open tab on a new local day without increasing map-load counts.
let day=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;const now=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Ho_Chi_Minh'});if(now!==day){day=now;visit()}});
})();