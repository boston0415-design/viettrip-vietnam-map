/* Share the exact displayed answer, never run the AI again on opening a link. */
(()=>{
 'use strict';
 const el=id=>document.getElementById(id), list=el('aiMapResults'), field=el('aiMapQuestion'), button=el('aiAnswerShareBtn'), feedback=el('aiAnswerShareFeedback'), stamp=el('aiAnswerSharedStamp'), linkField=el('aiAnswerShareLink');
 if(!list||!field||!button)return;
 const tags=new Set('li ul ol p h2 h3 h4 h5 div section span strong small b em i br a button dl dt dd table thead tbody tr th td'.split(' '));
 const allowed=new Set(['place','member','ask','copy','google','airport']);
 let saved=null,restored=null,working=false,epoch=0;
 function capture(node){
  if(node.nodeType===3)return node.textContent;
  if(node.nodeType!==1||node.hidden||node.getAttribute('aria-hidden')==='true')return null;
  let t=node.tagName.toLowerCase();
  if(!tags.has(t))return null;
  const o={t},c=Array.from(node.classList).filter(c=>/^ai[A-Za-z0-9_-]{0,60}$/.test(c)).slice(0,8).join(' ');
  if(c)o.c=c;
  if(t==='a'){try{const u=new URL(node.href);if(u.protocol==='https:'&&!u.username&&!u.password)o.h=u.href;else o.t='span';}catch{o.t='span';}}
  if(t==='button'){
   const a=node.dataset.aiShareAction||(node.dataset.placeId?'member':''),x=node.dataset.aiShareValue||node.dataset.placeId;
   if(allowed.has(a)&&typeof x==='string'&&x.length<=1000){o.a=a;o.x=x;}
   else o.t='span';
  }
  o.n=Array.from(node.childNodes).map(capture).filter(n=>n!==null);
  return o;
 }
 function snapshot(){return {v:1,query:field.value.trim(),title:el('aiMapTitle').textContent,status:el('aiMapStatus').textContent,note:el('aiMapNote').textContent,nodes:Array.from(list.childNodes).map(capture).filter(n=>n!==null)};}
 function act(a,x){
  switch(a){
   case 'ask':el('chatQuickAi')?.click();window.AIMapSearch?.ask(x);break;
   case 'place':window.AITravelSearch?.searchPlace(x);break;
   case 'member':window.AIMapSearch?.close();window.PlaceSearch?.openMember(x);break;
   case 'google':try{const v=JSON.parse(x);if(typeof v.placeId==='string'&&typeof v.name==='string')window.AIMapSearch?.openResult(v,false);}catch{}break;
   case 'copy':window.MapSharing?.copyUrl(x);break;
   case 'airport':window.AIAirportPickup?.openShared(x);break;
  }
 }
 function renderNode(n){
  if(typeof n==='string')return document.createTextNode(n);
  if(!n||!tags.has(n.t))return null;
  let t=n.t;if(t==='button'&&!allowed.has(n.a))t='span';
  const elem=document.createElement(t);
  if(typeof n.c==='string')elem.className=n.c.split(/\s+/).filter(c=>/^ai[A-Za-z0-9_-]{0,60}$/.test(c)).join(' ');
  if(t==='a'){try{const url=new URL(n.h);if(url.protocol==='https:'&&!url.username&&!url.password){elem.href=url.href;elem.target='_blank';elem.rel='noopener noreferrer';}}catch{}}
  if(t==='button'){elem.type='button';elem.dataset.aiShareAction=n.a;elem.dataset.aiShareValue=n.x;elem.addEventListener('click',()=>act(n.a,n.x));}
  if(Array.isArray(n.n))for(const child of n.n){const e=renderNode(child);if(e)elem.append(e);}
  return elem;
 }
 function renderNodes(nodes){return nodes.map(renderNode).filter(Boolean);}
 function refresh(){const busy=field.closest('form')?.getAttribute('aria-busy')==='true';button.hidden=!field.value.trim()||!list.textContent.trim()||busy;button.disabled=working;}
 function status(message,url=''){feedback.hidden=!message;feedback.textContent=message;linkField.hidden=!url;linkField.value=url;}
 function reset(){epoch++;saved=null;working=false;restored=null;status('');stamp.hidden=true;if(location.pathname.startsWith('/share/ai/')){history.replaceState(null,'','/');el('sharedAIData')?.remove();}refresh();}
 button.addEventListener('click',async()=>{
  if(working)return;
  working=true;button.disabled=true;const token=epoch;
  try{
   const data=snapshot(),body=JSON.stringify(data);let url=restored?.url||(saved?.body===body?saved.url:'');
   if(!url){
    status('공유 링크를 저장하는 중…');
    const res=await fetch('/api/ai-share',{method:'POST',headers:{'Content-Type':'application/json'},body});
    const payload=await res.json();
    if(!res.ok||!payload.url)throw Error(payload.error||'공유 링크를 만들지 못했습니다.');
    if(token!==epoch)return;
    saved={body,url:payload.url};url=payload.url;
   }
   const copied=await window.MapSharing?.copyUrl(url,button.parentElement);
   if(token!==epoch)return;
   status(copied?'링크 복사 완료 · 카페·블로그·메신저에 붙여넣으세요.':'공유 링크 생성 완료 · 아래 링크를 복사하세요.',copied?'':url);
   if(!copied){linkField.focus();linkField.select();}
  }catch(e){if(token===epoch)status(e.message||'공유 링크를 만들지 못했습니다.');}
  finally{if(token===epoch){working=false;refresh();}}
 });
 new MutationObserver(refresh).observe(list,{childList:true,subtree:true,characterData:true});
 const form=field.closest('form');if(form)new MutationObserver(refresh).observe(form,{attributes:true,attributeFilter:['aria-busy']});
 field.addEventListener('input',refresh);
 window.AIAnswerShare={reset,renderNodes,snapshot};
 function openShared(){
 const data=el('sharedAIData');
 if(data)try{
  const share=JSON.parse(data.textContent);
  if(share.snapshot?.v!==1||!Array.isArray(share.snapshot.nodes))throw Error('invalid shared answer');
  window.AIMapSearch.restoreShared(share.snapshot);
  restored={url:location.origin+'/share/ai/'+share.id};
  const date=new Date(share.createdAt);
  stamp.textContent='공유 당시 답변'+(Number.isNaN(date.getTime())?'':' · '+new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'medium',timeStyle:'short'}).format(date)+' (베트남 시간)');
  stamp.hidden=false;
 }catch{status('공유 답변을 열지 못했습니다. 링크를 다시 확인해 주세요.');}
 refresh();
 }
 // Default mobile/desktop layout initialization completes at DOMContentLoaded.
 // Restore after it, so a shared answer is visible without a second click.
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openShared,{once:true});else openShared();
})();
