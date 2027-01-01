(() => {
 const configs=[['#businessSide','.mobileSideHead,.browseHeading'],['#areaLegend','#areaLegendTitle'],['#areaPanel','.areaPanelHead'],['.modalback:not(#reviewModal) .modal','h3'],['dialog:not([data-no-sheet-resize])','.travellerDialogHead']];
 const records=new Map();
 function limits(p){
   const container=p.closest('.content')||p.closest('.modalback');
   const available=container?.getBoundingClientRect().height||window.visualViewport?.height||innerHeight;
   // A resized business sheet still has the same two 12px viewport insets.
   // Its own current height must never determine the next maximum.
   const business=p.id==='businessSide';
   let max=Math.max(80,available-(business?24:32));
   if(container&&['areaLegend','areaPanel'].includes(p.id))max=Math.max(80,Math.min(max,p.getBoundingClientRect().bottom-container.getBoundingClientRect().top-12));
   const detailHeader=p.querySelector?.('#detail.show .detailHeader')?.getBoundingClientRect().height||0;
   const minimum=detailHeader?Math.max(240,detailHeader+166):110;
   return {min:Math.min(business?minimum:150,max),max};
 }
 function size(p,value){
   const record=records.get(p),b=record.bounds||limits(p),h=Math.round(Math.max(b.min,Math.min(b.max,value)));
   p.style.setProperty('--menu-height',h+'px');p.classList.add('menuSized');
   record.grip.setAttribute('aria-valuenow',h);record.grip.setAttribute('aria-valuemin',b.min);record.grip.setAttribute('aria-valuemax',b.max);
 }
 function stop(p){
   const r=records.get(p);if(!r)return;
   if(r.frame!=null)cancelAnimationFrame(r.frame);r.frame=null;
   if(r.pending!=null){size(p,r.pending);r.pending=null;}
   if(r.animation!=null)cancelAnimationFrame(r.animation);r.animation=null;
   p.classList.remove('menuSettling');
 }
 function queue(p,value){
   const r=records.get(p);r.pending=value;
   if(r.frame==null)r.frame=requestAnimationFrame(()=>{r.frame=null;const next=r.pending;r.pending=null;size(p,next)});
 }
 function expand(p){if(p.id==='areaLegend'&&p.classList.contains('mobileCollapsed'))setMobileLegendExpanded(true)}
 function toggle(p){
   if(!records.has(p))return false;
   window.BodySheetDrag?.cancel(p);stop(p);records.get(p).bounds=null;
   const b=limits(p),minimize=p.getBoundingClientRect().height>=b.max-3;
   if(minimize&&p.id==='areaLegend')setMobileLegendExpanded(false);
   else{expand(p);size(p,minimize?b.min:b.max);}
   p.scrollTop=0;return true;
 }
 function end(p,{canceled=false,velocity=0}={}){
   stop(p);const r=records.get(p);r.bounds=null;p.classList.remove('menuDragging');
   if(canceled)return;
   // Keep the list at the height the user chose; snapping back also moves every card.
   if(p.id==='businessSide')return;
   if(!['businessSide','areaLegend','areaPanel'].includes(p.id)&&!window.matchMedia('(max-width:900px)').matches)return;
   const start=parseFloat(p.style.getPropertyValue('--menu-height'));if(!Number.isFinite(start))return;
   const b=limits(p),projected=Math.max(b.min,Math.min(b.max,start+velocity*150));
   const target=projected;
   if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){size(p,target);return;}
   if(Math.abs(target-start)<2)return;
   const began=performance.now();r.bounds=b;p.classList.add('menuSettling');
   function tick(now){const t=Math.min(1,(now-began)/260);size(p,start+(target-start)*(1-Math.pow(1-t,3)));if(t<1)r.animation=requestAnimationFrame(tick);else{r.animation=null;r.bounds=null;p.classList.remove('menuSettling')}}
   r.animation=requestAnimationFrame(tick);
 }
 function scan(){
   if(typeof document==='undefined')return;
   for(const [selector,header] of configs)for(const p of document.querySelectorAll(selector)){
     if(p.id==='areaLegend'&&p.closest('#businessSide'))continue;
     if(!records.has(p)){
       const grip=document.createElement('div');grip.className='menuResizeGrip';grip.tabIndex=0;
       grip.setAttribute('role','separator');grip.setAttribute('aria-orientation','horizontal');grip.setAttribute('aria-label','메뉴 높이 조절');
       grip.title=p.id==='businessSide'?'제목·업소명·본문을 위아래로 끌어 창 조절':'손잡이 또는 제목을 끌어 높이 조절 · 본문은 스크롤';grip.innerHTML='<span aria-hidden="true"></span>';p.prepend(grip);p.classList.add('menuResizable');records.set(p,{grip});
       window.BodySheetDrag?.bind(p,{
         enabled:()=>!(p.id==='businessSide'&&window.MobileSheets?.enabled()),anywhere:['businessSide','areaLegend','businessShareDialog'].includes(p.id)||p.classList.contains('appShareDialog'),separateResizeAndScroll:false,handlesOnly:true,includeHeaders:true,headerSelector:header+',.menuResizeGrip,.detailHeader',scrollElement:()=>p.id==='businessSide'&&p.querySelector('#detail.show')?(p.querySelector('#detail .detailScroll')||p.querySelector('#detail')):p,bounds:()=>records.get(p).bounds||limits(p),
         prepare(){stop(p);records.get(p).tracking=true;records.get(p).bounds=limits(p)},
         start(){expand(p);p.classList.add('menuDragging')},size:value=>queue(p,value),flush:()=>stop(p),end:info=>end(p,info),afterEnd(){records.get(p).tracking=false;if(records.get(p).animation==null)records.get(p).bounds=null;if(p.id==='businessSide')window.DetailSheetResize?.flushRefresh?.()}
       });
       grip.addEventListener('keydown',event=>{
         const b=limits(p),h=p.getBoundingClientRect().height,next={ArrowUp:h+40,ArrowDown:h-40,Home:b.min,End:b.max}[event.key];
         if(next===undefined)return;event.preventDefault();stop(p);expand(p);size(p,next);
       });
     }
     p.querySelectorAll(header).forEach(h=>h.classList.add('menuResizeHeader'));
   }
 }
 function start(){
   scan();
   const selector=configs.map(([selector])=>selector).join(',');
   let scheduled=false;
   new MutationObserver(changes=>{
     // Ignore text updates, map tiles and business cards; only new panels need binding.
     const relevant=changes.some(change=>[...change.addedNodes].some(node=>
       node.nodeType===1&&(node.matches(selector)||node.querySelector(selector))));
     if(!relevant||scheduled)return;
     scheduled=true;queueMicrotask(()=>{scheduled=false;scan()});
   }).observe(document.body,{childList:true,subtree:true});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 window.MenuSheetResize={toggle,isInteracting:p=>Boolean(records.get(p)?.tracking)};
 for(const event of ['blur','pagehide','resize'])window.addEventListener(event,()=>{for(const p of records.keys()){window.BodySheetDrag?.cancel(p);stop(p);records.get(p).bounds=null;if(event==='resize'&&p.classList.contains('menuSized'))size(p,parseFloat(p.style.getPropertyValue('--menu-height')))}});
})();
