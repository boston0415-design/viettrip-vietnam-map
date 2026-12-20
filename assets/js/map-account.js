/* Account login is separate from the existing operator password and from guest device activity. */
(()=>{
'use strict';
const KEY='viettrip_account_session_v1',NEXT=KEY+'_next',by=id=>document.getElementById(id),validDevice=v=>/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(v||'');
const validSession=s=>s&&/^VS-[a-f0-9]{64}$/.test(s.token)&&validDevice(s.device)&&Date.parse(s.expires_at)>Date.now();
const read=(kind,key)=>{try{return window[kind].getItem(key)}catch{return null}};
const write=(kind,key,value)=>{try{window[kind].setItem(key,value);return true}catch{return false}};
const remove=(kind,key)=>{try{window[kind].removeItem(key)}catch{}};
function readSession(){for(const kind of ['localStorage','sessionStorage']){try{const s=JSON.parse(read(kind,KEY)||'null');if(validSession(s))return s;if(s)remove(kind,KEY)}catch{remove(kind,KEY)}}return null;}
let session=readSession(),profile=null,request=null,queue=Promise.resolve(),busy=false,tab='favorites',mode='login',pendingCode=null,choiceRevision=0;
const dialog=by('accountDialog');
if(!dialog)return;
function canStore(remember){let ok=write('sessionStorage',KEY+'_check','1');remove('sessionStorage',KEY+'_check');if(remember){const local=write('localStorage',KEY+'_check','1');remove('localStorage',KEY+'_check');ok=ok||local;}return ok;}
function storeSession(s,remember=false){
 const clean={token:s?.token,device:s?.device,expires_at:s?.expires_at};
 if(!validSession(clean))throw Error('로그인 응답을 확인하지 못했습니다. 다시 시도해 주세요.');
 const raw=JSON.stringify(clean);
 const persisted=remember&&write('localStorage',KEY,raw);const inTab=write('sessionStorage',KEY,raw);
 if(!persisted&&!inTab)throw Error('이 브라우저는 로그인 상태를 저장할 수 없습니다. 브라우저 저장 권한을 확인해 주세요.');
 if(!persisted)remove('localStorage',KEY);
 session=clean;if(s.profile)profile=s.profile;
}
function clear(){
 session=null;profile=null;pendingCode=null;
 for(const kind of ['sessionStorage','localStorage'])remove(kind,KEY);
 remove('sessionStorage','viettrip_account_nickname_v1');
}
function reopen(text){write('sessionStorage',NEXT,text);location.reload();}
function normalizeCode(value){return String(value||'').normalize('NFKC').replace(/[\s\u200B-\u200D\uFEFF]/g,'').replace(/[‐‑‒–—−]/g,'-').toUpperCase();}
function showCodeVisibility(input,button,visible){if(!input||!button)return;input.type=visible?'text':'password';button.setAttribute('aria-pressed',String(visible));button.textContent=visible?'숨기기':'보기';}
function message(t,error=false){by('accountStatus').textContent=t||'';by('accountStatus').classList.toggle('isError',error);}
async function rpc(action,payload={}){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),14000);
 try{
 const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/map_account',{method:'POST',headers:SUPABASE_HEADERS,body:JSON.stringify({p_action:action,p_token:session?.token||null,p_payload:payload}),signal:controller.signal});
 const data=await r.json().catch(()=>null);
 if(!r.ok){const reason=r.status===429?'요청이 많습니다. 잠시 후 다시 시도해 주세요.':r.status>=500||!data?.message?'서버 연결이 불안정합니다. 잠시 후 다시 시도해 주세요.':data.message;const e=new Error(reason);e.code=data?.code;throw e;}if(!data)throw Error('서버 응답을 확인하지 못했습니다. 다시 시도해 주세요.');return data;
 }catch(e){if(e instanceof TypeError)throw Error('인터넷 연결을 확인한 후 다시 시도해 주세요.');throw e;}finally{clearTimeout(timer)}
}
function expired(e){if(e?.code!=='28000'||!session)return false;clear();reopen('회원 로그인 세션이 만료되었습니다. 다시 로그인해 주세요.');return true;}
function entryLabel(){
 const b=by('memberLoginEntry');if(b)b.textContent= session?'내 정보 · 저장 목록':'회원 로그인';
}
function adopt(data){
 if(!data?.id)return;
 profile=data;window.PersonalPlaces?.replaceAccount?.(data);
 if(dialog.open)paint();
}
async function refresh(){
 if(!session)return null;if(request)return request;
 const revision=choiceRevision;
 request=(async()=>{try{const data=await rpc('profile');if(session&&revision===choiceRevision)adopt(data);return data;}catch(e){if(!expired(e)&&dialog.open)message('내 활동을 불러오지 못했습니다. 다시 시도해 주세요.',true);throw e;}finally{request=null;}})();
 return request;
}
function placeName(id){try{return db().places.find(p=>p.id===id)?.name||'업소 정보 확인 필요';}catch{return '업소 정보 확인 필요'}}
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
function fmtDate(s){if(!s)return '—';try{return new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'medium'}).format(new Date(s))}catch{return '—'}}
function actionButton(text,handler,cls){const b=node('button',text,cls);b.type='button';b.onclick=handler;return b;}
function openPlace(id){dialog.close();if(typeof db==='function'&&db().places.some(p=>p.id===id))window.PlaceSearch?.openMember(id);else{dialog.showModal();message('업소 정보를 먼저 불러온 후 다시 확인해 주세요.',true);}}
function paint(){
 entryLabel();
 if(pendingCode)return;
 by('accountAuth').hidden=!!session;by('accountHome').hidden=!session;
 by('accountTitle').textContent=session?'내 계정':'회원 로그인';
 if(session){
   by('accountName').textContent=profile?.nickname||'회원';by('accountSince').textContent=profile?.created_at?'가입 '+fmtDate(profile.created_at):'회원 정보 확인 중';
   const choices=profile||{favorites:[],hidden:[],reviews:[],review_count:0};
   by('accountFavoriteCount').textContent=profile?String(choices.favorites?.length||0):'—';
   by('accountHiddenCount').textContent=profile?String(choices.hidden?.length||0):'—';
   by('accountReviewCount').textContent=profile?String(choices.review_count||0):'—';
   for(const b of dialog.querySelectorAll('[data-account-tab]')) b.setAttribute('aria-pressed',String(b.dataset.accountTab===tab));
   const list=by('accountList');list.replaceChildren();
   if(!profile){list.append(node('p','회원 정보를 불러오는 중…','accountEmpty'));return;}
   const rows=tab==='reviews'?choices.reviews||[]:choices[tab]||[];
   if(!rows.length){list.append(node('p',tab==='favorites'?'저장한 업소가 없습니다.':tab==='hidden'?'숨긴 업소가 없습니다.':'작성한 후기가 없습니다.','accountEmpty'));return;}
   if(tab==='reviews'&&choices.review_count>rows.length)list.append(node('p','최근 '+rows.length+'건','accountMuted'));
   for(const item of rows){
    const id=tab==='reviews'?item.place_id:item;
    const row=node('article',null,'accountRow');
    const copy=node('div',null,'accountRowCopy');
    const name=actionButton(tab==='reviews'?item.name:placeName(id),()=>openPlace(id),'accountPlaceName');copy.append(name);
    if(tab==='reviews'){copy.append(node('small','★ '+Number(item.rating||0).toFixed(1)+' · '+fmtDate(item.created_at)));if(item.body)copy.append(node('p',item.body));}
    row.append(copy);
    if(tab!=='reviews'){const kind=tab==='favorites'?'favorite':'hidden';row.append(actionButton(kind==='favorite'?'저장 해제':'숨김 해제',async e=>{const b=e.currentTarget;b.disabled=true;try{await setChoice(id,kind,false);message(kind==='favorite'?'저장 해제했습니다.':'숨김을 해제했습니다.');}catch(err){message(err.message,true);b.disabled=false;}},'accountSmallButton'));}
    list.append(row);
   }
 }else{
   by('accountLoginForm').hidden=mode!=='login';by('accountRegisterForm').hidden=mode!=='register';
   for(const b of dialog.querySelectorAll('[data-auth-mode]'))b.setAttribute('aria-pressed',String(b.dataset.authMode===mode));
 }
}
function open(){if(by('mapMainMenu')?.open)by('mapMainMenu').close();if(!dialog.open)dialog.showModal();message('');paint();if(session)refresh().catch(()=>{});}
function setMode(v){mode=v;message('');paint();}
async function perform(button,fn){if(busy)return;busy=true;button.disabled=true;message('');try{await fn()}catch(e){if(!expired(e))message(e.name==='AbortError'?'연결이 지연되었습니다. 다시 시도해 주세요.':e.message,true)}finally{busy=false;button.disabled=false}}
function showCode(code){
 pendingCode=code;by('accountCode').value=code;by('accountCodePanel').hidden=false;
 by('accountCodeContinue').textContent='코드를 보관했어요 · 내 계정 열기';
 by('accountAuth').hidden=true;by('accountHome').hidden=true;by('accountTitle').textContent='회원 로그인 코드';
}
function completeCode(){by('accountCode').value='';pendingCode=null;by('accountCodePanel').hidden=true;reopen('회원 로그인 완료');}
function setChoice(id,kind,active){
 // Serialize changes so an older response cannot replace a newer member list.
 choiceRevision++;
 const job=queue.then(async()=>{if(!session)throw Error('회원 로그인이 필요합니다.');try{const data=await rpc('choice',{place_id:id,kind,active});if(!data?.ok)throw Error('저장 결과를 확인하지 못했습니다.');choiceRevision++;if(profile){profile={...profile,favorites:data.favorites,hidden:data.hidden};}window.PersonalPlaces?.replaceAccount?.(data);if(dialog.open)paint();return {changed:true,saved:true,active:data.active};}catch(e){expired(e);throw e;}});
 queue=job.catch(()=>{});return job;
}
by('accountLoginForm').onsubmit=e=>{e.preventDefault();perform(by('accountLoginSubmit'),async()=>{
 const code=normalizeCode(by('accountLoginCode').value),remember=!!by('accountRemember')?.checked;
 if(!/^VT-[A-F0-9]{48}$/.test(code)){by('accountLoginCode').focus();throw Error('VT-로 시작하는 회원 로그인 코드 전체를 입력해 주세요.');}
 if(!canStore(remember))throw Error('이 브라우저에서는 로그인 상태를 유지할 수 없습니다. 저장 권한을 허용해 주세요.');
 const data=await rpc('login',{code});storeSession(data,remember);by('accountLoginCode').value='';reopen('회원 로그인 완료');
});};
by('accountRegisterForm').onsubmit=e=>{e.preventDefault();perform(by('accountRegisterSubmit'),async()=>{
 // Fail before creating an account if this browser cannot retain a session.
 const remember=!!by('accountRegisterRemember')?.checked;if(!canStore(remember))throw Error('이 브라우저는 로그인 상태를 유지할 수 없습니다. 저장 권한을 허용해 주세요.');
 const snapshot=window.PersonalPlaces?.snapshot?.()||{favorites:[],hidden:[]};
 const guest=getDeviceId();
 const data=await rpc('register',{device:guest,nickname:by('accountNickname').value.trim(),...snapshot});
 if(!data?.code)throw Error('회원 가입 결과를 확인하지 못했습니다.');
 storeSession(data,remember);
 // The old guest identity belongs to the newly enrolled account. A later logout starts a new guest identity.
 safeStorageSet('viettrip_device_id_v1',crypto.randomUUID());
 safeStorageSet('viettrip_member_nickname_v1','');
 // The verified database copy now owns the migrated choices; no account choices are saved in guest storage.
 window.PersonalPlaces?.clearGuest?.();
 by('accountNickname').value='';showCode(data.code);entryLabel();
});};
by('accountCopyCode').onclick=async()=>{try{await navigator.clipboard.writeText(by('accountCode').value);message('로그인 코드를 복사했습니다.')}catch{by('accountCode').focus();by('accountCode').select();message('코드를 길게 눌러 복사해 주세요.')}};
by('accountCodeContinue').onclick=completeCode;
by('accountClose').onclick=()=>{if(pendingCode){message('로그인 코드를 먼저 보관하거나 계속하기를 눌러 주세요.',true);return;}dialog.close()};
dialog.addEventListener('cancel',e=>{if(pendingCode)e.preventDefault()});
by('accountLogout').onclick=()=>perform(by('accountLogout'),async()=>{try{await rpc('logout')}finally{clear();location.reload()}});
by('accountRefresh').onclick=()=>perform(by('accountRefresh'),async()=>{await refresh();message('최신 정보를 확인했습니다.')});
by('accountGrade').onclick=()=>{dialog.close();window.MapMembership?.open()};
by('accountGuestActivity').onclick=()=>{dialog.close();window.MapMembership?.open()};
by('accountRotate').onclick=()=>{if(!confirm('새 로그인 코드를 발급하면 이전 코드는 로그인에 사용할 수 없습니다. 발급할까요?'))return;perform(by('accountRotate'),async()=>{const d=await rpc('rotate');showCode(d.code)})};
dialog.querySelectorAll('[data-auth-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.authMode));
dialog.querySelectorAll('[data-account-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.accountTab;paint()});
const visibility=by('accountCodeVisibility');if(visibility)visibility.onclick=()=>showCodeVisibility(by('accountLoginCode'),visibility,by('accountLoginCode').type==='password');
dialog.addEventListener('close',()=>{by('accountLoginCode').value='';showCodeVisibility(by('accountLoginCode'),visibility,false);message('');});
window.MapAccount={hasSession:()=>Boolean(session),deviceKey:()=>session?.device||null,open,refresh,setChoice};
by('memberLoginEntry').onclick=open;
entryLabel();
const next=read('sessionStorage',NEXT);if(next){remove('sessionStorage',NEXT);const ready=()=>{open();message(next,!session);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();}
if(session)refresh().catch(()=>{});
window.addEventListener('storage',e=>{if(e.key!==KEY)return;const before=session?.token;const incoming=(()=>{try{return JSON.parse(e.newValue||'null')}catch{return null}})();if(validSession(incoming)&&incoming.token!==before){remove('sessionStorage',KEY);location.reload();}else if(!incoming&&before&&e.oldValue){try{if(JSON.parse(e.oldValue).token===before){remove('sessionStorage',KEY);location.reload();}}catch{}}});
document.addEventListener('map-data-saved',()=>{if(session)refresh().catch(()=>{})});
window.addEventListener('map-membership-ready',()=>{if(session&&dialog.open&&!pendingCode)paint()});
document.addEventListener('visibilitychange',()=>{if(session&&!document.hidden&&!pendingCode)refresh().catch(()=>{})});
setInterval(()=>{if(session&&!document.hidden&&!pendingCode)refresh().catch(()=>{})},120000);
})();