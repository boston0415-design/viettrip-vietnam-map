/* Public conversation tools: anchored actions, reply drafts and compatible plain-text quotes. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),input=$('chatMessage'),form=$('chatForm'),box=$('chatMessages');if(!input||!form||!box)return;
 let reply=null,selected=null;
 const preview=document.createElement('div');preview.id='chatReplyPreview';preview.hidden=true;
 const previewCopy=document.createElement('div');previewCopy.className='chatReplyPreviewText';
 const replyTitle=document.createElement('strong'),quote=document.createElement('span');previewCopy.append(replyTitle,quote);
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent='×';cancel.setAttribute('aria-label','답장 취소');preview.append(previewCopy,cancel);form.prepend(preview);
 const feedback=document.createElement('p');feedback.id='chatComposeStatus';feedback.setAttribute('role','status');form.append(feedback);
 const menu=document.createElement('div');menu.id='chatMessageMenu';menu.hidden=true;menu.setAttribute('role','group');menu.setAttribute('data-no-sheet-resize','');menu.setAttribute('aria-label','메시지 메뉴');
 menu.innerHTML='<div class="chatMenuHead"><strong>메시지</strong><button type="button" data-close aria-label="메시지 메뉴 닫기">×</button></div><p class="chatMenuExcerpt"></p><button type="button" class="chatMenuAction" data-reply>↩ <span>답장</span></button><button type="button" class="chatMenuAction" data-copy>⧉ <span>복사</span></button>';document.body.append(menu);
 const excerpt=menu.querySelector('.chatMenuExcerpt');
 function save(){try{sessionStorage.setItem('viettrip_chat_draft_v1',JSON.stringify({text:input.value,reply,time:Date.now()}))}catch{}}
 function resize(){input.style.height='auto';input.style.height=Math.min(120,Math.max(42,input.scrollHeight))+'px';}
 function paint(){preview.hidden=!reply;replyTitle.textContent=reply?reply.name+'에게 답장':'';quote.textContent=reply?.text||'';resize();}
 try{const draft=JSON.parse(sessionStorage.getItem('viettrip_chat_draft_v1'));if(draft&&Date.now()-draft.time<86400000){input.value=String(draft.text||'').slice(0,1000);if(draft.reply&&typeof draft.reply.name==='string'&&typeof draft.reply.text==='string')reply=draft.reply;}}catch{}
 cancel.onclick=()=>{reply=null;paint();save();input.focus({preventScroll:true})};
 input.addEventListener('input',()=>{resize();save();feedback.textContent=''});
 const uuid=value=>typeof value==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
 const replyTarget=text=>/^↪ \[to:([0-9a-f-]{36})\] /i.exec(text)?.[1]||null;
 const visible=text=>String(text||'').replace(/^↪ \[to:[0-9a-f-]{36}\] /i,'↪ ');
 const prefix=()=>reply?'↪ '+(uuid(reply.target)?'[to:'+reply.target+'] ':'')+reply.name+': '+reply.text+'\n\n':'';
 function messageText(text){const clean=visible(text),split=clean.startsWith('↪ ')?clean.indexOf('\n\n'):-1;return split>0?clean.slice(split+2):clean;}
 function closeMenu(restoreFocus=false){const trigger=selected?.trigger;menu.hidden=true;selected=null;trigger?.setAttribute('aria-expanded','false');if(restoreFocus&&trigger?.isConnected)trigger.focus({preventScroll:true});}
 function startReply(row){reply={target:row.sender_id,name:String(row.nickname||'회원').replace(/\s+/g,' ').slice(0,30),text:messageText(row.body).replace(/\s+/g,' ').slice(0,100)};closeMenu();paint();save();feedback.textContent='';input.focus({preventScroll:true});}
 function positionMenu(){
  if(!selected?.trigger?.isConnected){closeMenu();return;}
  const anchor=selected.trigger.getBoundingClientRect(),v=window.visualViewport,left=v?.offsetLeft||0,right=left+(v?.width||innerWidth),gap=8;
  let top=v?.offsetTop||0,bottom=top+(v?.height||innerHeight);const w=menu.offsetWidth,h=menu.offsetHeight,dock=$('chatDock')?.getBoundingClientRect();
  // Keep actions inside the conversation panel whenever it has room, not over the composer or navigation.
  if(dock){const t=Math.max(top,dock.top),b=Math.min(bottom,dock.bottom);if(b-t>=h+gap*2){top=t;bottom=b;}}
  let x=selected.trigger.closest('.chatMessageMine')?anchor.right-w:anchor.left;
  x=Math.max(left+gap,Math.min(x,right-w-gap));let y=anchor.bottom+gap;if(y+h>bottom-gap&&anchor.top-h-gap>=top+gap)y=anchor.top-h-gap;
  y=Math.max(top+gap,Math.min(y,bottom-h-gap));menu.style.left=Math.round(x)+'px';menu.style.top=Math.round(y)+'px';
 }
 function openMenu(row,trigger){if(selected?.trigger===trigger){closeMenu(true);return;}closeMenu();selected={row,trigger};excerpt.textContent=messageText(row.body).slice(0,120);trigger.setAttribute('aria-expanded','true');menu.style.visibility='hidden';menu.hidden=false;positionMenu();menu.style.visibility='visible';menu.querySelector('[data-reply]').focus({preventScroll:true});}
 menu.querySelector('[data-close]').onclick=()=>closeMenu(true);
 menu.querySelector('[data-reply]').onclick=()=>{if(selected)startReply(selected.row)};
 menu.querySelector('[data-copy]').onclick=async()=>{if(!selected)return;const value=visible(selected.row.body);closeMenu(true);let ok=false;try{if(typeof copyTextToClipboard==='function')ok=await copyTextToClipboard(value);else{await navigator.clipboard.writeText(value);ok=true}}catch{}feedback.textContent=ok?'복사했습니다.':'복사하지 못했어요. 다시 시도해 주세요.'};
 function outside(e){if(selected&&!menu.contains(e.target)&&!selected.trigger?.contains(e.target))closeMenu();}
 document.addEventListener('pointerdown',outside,true);document.addEventListener('click',outside,true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&selected){e.preventDefault();e.stopPropagation();closeMenu(true);}},true);
 box.addEventListener('scroll',()=>{if(selected)closeMenu()},{passive:true});window.addEventListener('resize',()=>closeMenu());window.visualViewport?.addEventListener('resize',()=>closeMenu());
 function richText(node,text){const pattern=/https?:\/\/[^\s<>]+/g;let from=0;for(const match of text.matchAll(pattern)){node.append(document.createTextNode(text.slice(from,match.index)));const a=document.createElement('a');a.href=match[0];a.textContent=match[0];a.target='_blank';a.rel='noopener noreferrer';node.append(a);from=match.index+match[0].length;}node.append(document.createTextNode(text.slice(from)));}
 function decorate(node,row){
  const body=node.querySelector('p'),raw=visible(row.body),split=raw.startsWith('↪ ')?raw.indexOf('\n\n'):-1;
  const line=document.createElement('div');line.className='chatMessageLine';
  const bubble=document.createElement('div');bubble.className='chatBubble';body.before(line);line.append(bubble);body.replaceChildren();
  if(split>0){const block=document.createElement('blockquote');block.className='chatQuote';block.textContent=raw.slice(2,split);bubble.append(block);richText(body,raw.slice(split+2));}else richText(body,raw);
  bubble.append(body);
  const actions=document.createElement('div');actions.className='chatMessageTools';
  const direct=document.createElement('button');direct.type='button';direct.className='chatMessageReply';direct.textContent='답장';direct.setAttribute('aria-label',row.nickname+' 메시지에 답장');direct.onclick=()=>startReply(row);
  const action=document.createElement('button');action.type='button';action.className='chatMessageActions';action.textContent='⋯';action.setAttribute('aria-label',row.nickname+' 메시지 메뉴');action.setAttribute('aria-controls',menu.id);action.setAttribute('aria-expanded','false');action.onclick=()=>openMenu(row,action);
  actions.append(direct,action);line.append(actions);
  bubble.addEventListener('contextmenu',e=>{if(e.target.closest('a')||String(window.getSelection?.()||'').trim())return;e.preventDefault();openMenu(row,action);});
 }
 window.ChatComfort={decorate,replyTarget,closeMenu,isMenuOpen:()=>!menu.hidden,compose:text=>prefix()+text,sent(text,sentBody){if(input.value.trim()===text&&prefix()+text===sentBody){input.value='';reply=null;paint();save();}},feedback:text=>{feedback.textContent=text},changed:resize};
 input.rows=1;input.placeholder='메시지 입력';input.setAttribute('enterkeyhint','enter');
 const hint=form.querySelector('small');if(hint)hint.textContent=window.matchMedia('(min-width:901px)').matches?'Enter 전송 · Shift+Enter 줄바꿈':'';
 paint();
})();
