const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom'),{chromium}=require('playwright');
const doc=new JSDOM(fs.readFileSync('index.html','utf8')).window.document;
const dock=doc.querySelector('#chatDock');dock.querySelector('#chatContent').hidden=false;dock.querySelector('#chatFold').hidden=false;
dock.querySelector('#chatMessages').innerHTML=Array.from({length:60},(_,i)=>'<p style="min-height:36px">대화 '+i+'</p>').join('');
dock.querySelector('#aiMapPanel').hidden=false;dock.querySelector('#aiMapClose').hidden=false;dock.querySelector('#aiAnswerShareBtn').hidden=false;dock.querySelector('#aiMapExamples').hidden=true;dock.querySelector('#aiMapResults').innerHTML=Array.from({length:60},(_,i)=>'<li style="min-height:55px">답변 '+i+'</li>').join('');
const css=[...doc.querySelectorAll('link[rel="stylesheet"]')].map(a=>a.getAttribute('href')).filter(a=>a?.startsWith('./assets/css/')).map(a=>fs.readFileSync(a.split('?')[0],'utf8')).join('\n');
const js=fs.readFileSync('assets/js/adaptive-panels.js','utf8');
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const width of [320,390,1280]){
 const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500});
 const side='<aside id="businessSide" class="side mobileOpen" data-mobile-sheet-stage="full" data-detail="false" style="height:690px!important;max-height:690px!important;top:60px!important;position:fixed!important;width:340px!important"><div class="mobileSideHead"><strong>업소 목록</strong><button id="compactFilter">필터·정렬</button><button id="mobileListClose">×</button></div><div class="browseQuickFilters">'+['지역','업종','전체 업소'].map(x=>'<label><select><option>'+x+'</option></select></label>').join('')+'</div><div id="list">'+Array.from({length:80},(_,i)=>'<article style="height:90px;flex:none">업소 '+i+'</article>').join('')+'</div><div id="detail"></div></aside>';
 await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style><body class="cleanMap chatExpanded">'+side+dock.outerHTML+'</body>');
 await page.evaluate(()=>{const d=document.querySelector('#chatDock');d.dataset.mobileSheetStage='middle';d.style.setProperty('height','420px','important');d.style.setProperty('top','auto','important');});
 await page.addScriptTag({content:js});
 const getHeight=s=>page.locator(s).evaluate(e=>e.getBoundingClientRect().height);
 async function gesture(s,top){await page.locator(s).evaluate((n,top)=>{n.dispatchEvent(new WheelEvent('wheel',{deltaY:top-n.scrollTop,bubbles:true}));n.scrollTop=top},top);}
 async function waitState(s,value){await page.waitForFunction(({s,value})=>document.querySelector(s)?.dataset.collapsed===String(value),{s,value});}
 const peopleStart=await getHeight('#chatMessages'),initialInfo=await getHeight('#peoplePanelInfo');
 assert(initialInfo>10&&initialInfo<100,JSON.stringify({width,initialInfo}));
 assert(await getHeight('.chatHead')<=45);
 await gesture('#chatMessages',600);await waitState('#peoplePanelInfo',true);await page.waitForFunction(()=>document.querySelector('#peoplePanelInfo').getBoundingClientRect().height<2);
 assert(await getHeight('#chatMessages')>peopleStart+initialInfo-3);assert(await page.locator('#chatSend').isVisible());assert(await page.locator('#chatFold').isVisible());assert(await page.locator('#chatInfoReveal').isVisible());
 await gesture('#chatMessages',350);await waitState('#peoplePanelInfo',false);await page.waitForFunction(()=>document.querySelector('#peoplePanelInfo').getBoundingClientRect().height>10);
 assert.equal(await page.locator('#chatMessages').evaluate(n=>n.scrollTop),350);
 await gesture('#chatMessages',650);await waitState('#peoplePanelInfo',true);await page.locator('#chatInfoReveal').click();await waitState('#peoplePanelInfo',false);
 await page.evaluate(()=>{document.querySelector('#peopleChat').hidden=true;document.querySelector('#aiChat').hidden=false;});
 const aiStart=await getHeight('#aiMapScroll'),aiInfo=await getHeight('#aiPanelInfo');assert(aiInfo>20&&aiInfo<110);
 await gesture('#aiMapScroll',650);await waitState('#aiPanelInfo',true);await page.waitForFunction(()=>document.querySelector('#aiPanelInfo').getBoundingClientRect().height<2);
 assert(await getHeight('#aiMapScroll')>aiStart+aiInfo-3);assert(await page.locator('#aiMapSend').isVisible());
 await gesture('#aiMapScroll',450);await waitState('#aiPanelInfo',false);await page.waitForFunction(()=>document.querySelector('#aiPanelInfo').getBoundingClientRect().height>20);
 assert(await page.locator('#aiAnswerShareBtn').isVisible());assert(await page.locator('#aiMapClose').isVisible());
 await page.evaluate(()=>{document.body.classList.remove('chatExpanded');document.querySelector('#chatDock').style.setProperty('display','none','important');});
 await gesture('#businessSide',600);await waitState('.browseQuickFilters',true);
 await page.waitForFunction(()=>document.querySelector('.browseQuickFilters').getBoundingClientRect().bottom<=document.querySelector('.mobileSideHead').getBoundingClientRect().bottom+2);
 await gesture('#businessSide',450);await waitState('.browseQuickFilters',false);
 await page.waitForFunction(()=>document.querySelector('.browseQuickFilters').getBoundingClientRect().top>=document.querySelector('.mobileSideHead').getBoundingClientRect().bottom-2);
 assert((await page.locator('#businessSide').evaluate(n=>n.scrollTop))>100);
 await page.close();
 }
 console.log('PASS adaptive chat, AI answer and venue filter panels at 320/390/1280; reverse scroll, manual reveal and essential controls');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
