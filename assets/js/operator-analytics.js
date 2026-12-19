/* Every operator query is checked against the existing server-side administrator credential. */
(()=>{
'use strict';
const by=id=>document.getElementById(id),dialog=by('operatorDialog');
if(!dialog)return;
let revision=0,offset=0,search='',timer=null,loading=false;
const nf=new Intl.NumberFormat('ko-KR'),fmt=x=>Number.isFinite(Number(x))&&x!=null?nf.format(Number(x)):'—';
const date=x=>{if(!x)return '—';try{return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'}).format(new Date(x))}catch{return '—'}};
function node(tag,t){const n=document.createElement(tag);if(t!=null)n.textContent=t;return n}
function clear(){
 revision++;loading=false;clearInterval(timer);timer=null;
 for(const n of dialog.querySelectorAll('[data-stat]'))n.textContent='—';
 by('operatorMemberRows').replaceChildren();by('operatorDailyRows').replaceChildren();by('operatorAnalyticsStatus').textContent='';by('operatorPage').textContent='';by('operatorTrackingNote').textContent='';
 by('operatorPrev').disabled=true;by('operatorNext').disabled=true;
}
function render(data){
 for(const n of dialog.querySelectorAll('[data-stat]'))n.textContent=fmt(data[n.dataset.stat]);
 const tracking=data.tracking_since||'집계 시작 전',maps=data.map_since?date(data.map_since):'집계 시작 전';
 by('operatorTrackingNote').textContent='고유 브라우저 집계 시작: '+tracking+' · 지도 로드 집계 시작: '+maps+'. 누적 방문은 기존 기록 포함(30분 단위), 동일 실제 사람과는 다를 수 있습니다.';
 const daily=by('operatorDailyRows');daily.replaceChildren();
 for(const d of data.daily||[]){const tr=node('tr');for(const v of [d.day,fmt(d.visits),fmt(d.visitors),fmt(d.maps),fmt(d.new_members)])tr.append(node('td',v));daily.append(tr)}
 const rows=by('operatorMemberRows');rows.replaceChildren();
 for(const m of data.members||[]){const tr=node('tr');const who=node('td');who.append(node('strong',m.nickname||'닉네임 없음'),node('small',String(m.id||'').slice(0,8)));tr.append(who);for(const v of [date(m.created_at),date(m.last_login_at),date(m.last_seen_at),fmt(m.saved),fmt(m.hidden),fmt(m.reviews),fmt(m.places),fmt(m.contributions)])tr.append(node('td',v));rows.append(tr)}
 if(!rows.children.length){const tr=node('tr'),td=node('td','등록 회원이 없거나 검색 결과가 없습니다.');td.colSpan=9;tr.append(td);rows.append(tr)}
 const count=Number(data.member_matches||0);by('operatorPage').textContent=count?fmt(offset+1)+'–'+fmt(Math.min(offset+50,count))+' / '+fmt(count)+'명':'0명';by('operatorPrev').disabled=offset<=0;by('operatorNext').disabled=offset+50>=count;
 by('operatorAnalyticsStatus').textContent='업데이트 '+date(new Date());by('operatorAnalyticsStatus').classList.remove('isError');
}
async function load(){
 if(!dialog.open||!state.isAdmin||loading)return;
 const key=adminKey();if(!key)return;
 loading=true;const version=++revision,controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),14000);
 by('operatorAnalyticsStatus').textContent='통계 확인 중…';
 try{const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/map_operator_dashboard',{method:'POST',headers:SUPABASE_HEADERS,body:JSON.stringify({p_admin_key:key,p_offset:offset,p_search:search}),signal:controller.signal});const data=await r.json().catch(()=>null);if(!r.ok||!data?.day)throw Error('관리자 통계를 불러오지 못했습니다.');if(version===revision&&dialog.open&&state.isAdmin&&key===adminKey())render(data);}
 catch(e){if(version===revision&&dialog.open&&state.isAdmin){by('operatorAnalyticsStatus').textContent='통계를 불러오지 못했습니다. 새로고침해 주세요.';by('operatorAnalyticsStatus').classList.add('isError');}}
 finally{clearTimeout(timeout);if(version===revision)loading=false;}
}
function start(){if(!dialog.open||!state.isAdmin){clear();return;}if(timer)return;offset=0;search='';by('operatorMemberSearch').value='';load();timer=setInterval(()=>{if(!document.hidden)load()},45000);}
new MutationObserver(start).observe(dialog,{attributes:true,attributeFilter:['open']});
dialog.addEventListener('close',clear);
by('operatorRefresh').addEventListener('click',load);
by('operatorMemberForm').onsubmit=e=>{e.preventDefault();if(loading)return;search=by('operatorMemberSearch').value.trim();offset=0;load()};
by('operatorPrev').onclick=()=>{if(loading)return;offset=Math.max(0,offset-50);load()};
by('operatorNext').onclick=()=>{if(loading)return;offset+=50;load()};
window.OperatorAnalytics={refresh:load};
})();