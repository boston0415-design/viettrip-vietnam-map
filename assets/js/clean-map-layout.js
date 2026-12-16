// One map surface and one active panel. Move existing controls to preserve their handlers and permissions.
(()=>{
 'use strict';
 const byId=id=>document.getElementById(id),top=document.querySelector('.top'),wrap=document.querySelector('.mapwrap');
 if(!top||!wrap)return;
 document.body.classList.add('cleanMap');
 // Keep editor actions inside the visible viewport when the phone keyboard opens.
 const syncModalViewport=()=>{const viewport=window.visualViewport;document.documentElement.style.setProperty('--modal-viewport-height',(viewport?.height||innerHeight)+'px');document.documentElement.style.setProperty('--modal-viewport-top',(viewport?.offsetTop||0)+'px');};
 window.visualViewport?.addEventListener('resize',syncModalViewport);window.visualViewport?.addEventListener('scroll',syncModalViewport);window.addEventListener('resize',syncModalViewport);syncModalViewport();
 const menu=document.createElement('dialog');menu.id='mapMainMenu';menu.setAttribute('aria-label','베트남맵 메뉴');menu.setAttribute('data-no-sheet-resize','');
 const head=document.createElement('div');head.className='cleanMenuHead';
 const title=document.createElement('strong');title.textContent='일상탈출 베트남맵';
 const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','메뉴 닫기');close.onclick=()=>menu.close();head.append(title,close);menu.append(head);
 const content=document.createElement('div');content.className='cleanMenuContent';menu.append(content);document.body.append(menu);
 const controls=[document.querySelector('.brand'),byId('openMapMembership'),byId('shareMapApp'),byId('homeScreenBar'),byId('addBtn'),document.querySelector('.communityStats'),document.querySelector('.operatorOptions')];
 for(const node of controls)if(node)content.append(node);
 const button=document.createElement('button');button.id='mapMenuButton';button.type='button';button.setAttribute('aria-label','메뉴 열기');button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',menu.id);button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';button.onclick=()=>menu.showModal();top.append(button);
 menu.addEventListener('click',e=>{if(e.target===menu)menu.close();else if(e.target.closest('button,a')&&!e.target.closest('.cleanMenuHead'))menu.close();});
 const location=byId('locBtn');if(location){wrap.append(location);location.classList.add('cleanLocation');location.setAttribute('aria-label','현재 위치 찾기');}
 // Use one navigation everywhere. Keep the original controls and their event handlers.
 const nav=document.createElement('nav');nav.id='mapBottomNav';nav.setAttribute('aria-label','주요 메뉴');
 const brand=document.createElement('a');brand.className='vietBrand';brand.href='./';brand.setAttribute('aria-label','일상탈출 베트남맵 지도');brand.innerHTML='<img src="./assets/icons/vietmap.svg?v=20261216-v2" alt=""><span><small>일상탈출</small>베트남맵</span>';top.prepend(brand);
 const explore=document.createElement('button');explore.type='button';explore.id='cleanExplore';explore.textContent='지도';
 function showMap(){
   window.ChatDock?.close();
   if(byId('detail')?.classList.contains('show')&&typeof closeDetailPanel==='function')closeDetailPanel();
   if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();
   window.ListLayout?.setCollapsed(true);updateNav();
 }
 explore.onclick=showMap;brand.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();showMap();}});nav.append(explore);
 const browse=byId('browseShowList');if(browse){browse.addEventListener('click',()=>{window.ChatDock?.close();});nav.append(browse);}
 const materials=document.createElement('button');materials.type='button';materials.id='cleanTravelMaterials';materials.textContent='여행자료';materials.setAttribute('aria-label','여행자료 62개 보기');materials.onclick=()=>window.location.assign('./guide/materials/');nav.append(materials);
 for(const [id,label] of [['chatQuickPeople','채팅'],['chatQuickAi','AI 질문']]){const node=byId(id);if(!node)continue;const text=[...node.childNodes].find(n=>n.nodeType===3);if(text)text.textContent=label;node.querySelector('[aria-hidden="true"]')?.remove();node.addEventListener('click',()=>{window.DestinationLine?.clear();if(byId('detail')?.classList.contains('show')&&typeof closeDetailPanel==='function')closeDetailPanel();if(typeof closeMobileBusinessList==='function')closeMobileBusinessList();window.ListLayout?.setCollapsed(true);});nav.append(node);}
 document.body.append(nav);
 const menuEntry=()=>menu.close();for(const node of controls)node?.addEventListener('click',menuEntry);
 document.addEventListener('click',e=>{if(e.target.closest?.('#browseShowList,#desktopListToggle'))window.ChatDock?.close();});
 // A direct favorites shortcut; personal-place controls continue to own the data.
 const side=byId('businessSide'),contentArea=document.querySelector('.content'),favoriteSource=side?.querySelector('[data-personal-view="favorites"]');
 const mapTools=byId('areaLegendTitle');if(mapTools)mapTools.title='주변 검색·지도 도구';
 const statistics=menu.querySelector('.communityStats');
 if(statistics){const syncStats=()=>{statistics.dataset.statsReady=String(['onlineUsers','totalVisits'].some(id=>/[0-9]/.test(byId(id)?.textContent||'')));};new MutationObserver(syncStats).observe(statistics,{childList:true,subtree:true,characterData:true});syncStats();}
 const reset=byId('browseClear');if(reset&&side){const resetBar=document.createElement('div');resetBar.className='listResetBar';resetBar.append(reset);side.querySelector('.browseQuickFilters')?.after(resetBar);}
 if(side&&favoriteSource){
   const favorite=document.createElement('button');favorite.id='listFavoriteQuick';favorite.type='button';favorite.setAttribute('aria-label','즐겨찾기 목록');favorite.setAttribute('title','즐겨찾기 목록');
   favorite.setAttribute('aria-pressed','false');byId('mobileFilterToggle')?.before(favorite);
   const syncFavorite=()=>favorite.setAttribute('aria-pressed',favoriteSource.getAttribute('aria-pressed')||'false');
   favorite.onclick=()=>{const isActive=favoriteSource.getAttribute('aria-pressed')==='true';(isActive?side.querySelector('[data-personal-view="all"]'):favoriteSource)?.click();syncFavorite();};
   new MutationObserver(syncFavorite).observe(favoriteSource,{attributes:true,attributeFilter:['aria-pressed']});syncFavorite();
 }
 function updateNav(){
   const chat=document.body.classList.contains('chatExpanded');
   const mobile=window.matchMedia?.('(max-width:900px)')?.matches??(window.innerWidth<=900);
   const list=side&&(mobile?side.classList.contains('mobileOpen')||side.dataset.detail==='true':!contentArea?.classList.contains('desktopListCollapsed')||side.dataset.detail==='true');
   const active=chat?(byId('aiTab')?.getAttribute('aria-selected')==='true'?'chatQuickAi':'chatQuickPeople'):(list?'browseShowList':'cleanExplore');
   nav.querySelectorAll('button').forEach(n=>{if(n.id===active)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current');});
   const titleNode=[...byId('chatToggle')?.childNodes||[]].find(n=>n.nodeType===3);
   if(titleNode)titleNode.textContent=byId('aiTab')?.getAttribute('aria-selected')==='true'?'AI 질문':'회원 채팅';
 }
 const navObserver=new MutationObserver(updateNav);
 navObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
 if(contentArea)navObserver.observe(contentArea,{attributes:true,attributeFilter:['class']});
 if(side)navObserver.observe(side,{attributes:true,attributeFilter:['class','data-detail']});
 if(byId('aiTab'))navObserver.observe(byId('aiTab'),{attributes:true,attributeFilter:['aria-selected']});
 window.addEventListener('resize',updateNav);updateNav();
 // Members see usable venue results immediately; a shared business link keeps its detail flow.
 const initial=()=>{if(!new URLSearchParams(window.location.search).has('place'))browse?.click();updateNav();};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initial,{once:true});else initial();
})();
