const fs=require('node:fs'), assert=require('node:assert/strict'), {JSDOM}=require('jsdom'), {chromium}=require('playwright');
const doc=new JSDOM(fs.readFileSync('index.html','utf8')).window.document;
const form=doc.querySelector('#aiMapForm');form.querySelector('#aiMapClear').hidden=false;
const panel=doc.querySelector('#aiMapPanel');panel.hidden=false;
panel.querySelector('#aiMapTitle').textContent='호치민 공항 → 붕따우';
panel.querySelector('#aiAnswerShareBtn').hidden=false;
panel.querySelector('#aiMapClose').hidden=false;
panel.querySelector('#aiMapExamples').hidden=true;
panel.querySelector('#aiMapResults').innerHTML=Array.from({length:30},(_,i)=>'<li><div class="aiResult">Answer '+i+'</div></li>').join('');
assert.equal(panel.querySelector('#aiMapScroll').parentElement,panel);
assert.equal(panel.querySelector('.aiPanelHead').parentElement,panel);
const css=[...doc.querySelectorAll('link[rel="stylesheet"]')].map(a=>a.getAttribute('href')).filter(a=>a?.startsWith('./assets/css/')).map(a=>fs.readFileSync(a.split('?')[0],'utf8')).join('\n');
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const width of [320,390,695,1440]){
const page=await browser.newPage({viewport:{width,height:812},hasTouch:width<=900,isMobile:width<=900});
await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style><body class="cleanMap chatExpanded"><section id="chatDock" class="chatDock" style="height:400px!important"><section id="aiChat"><div class="aiMapSearch">'+form.outerHTML+panel.outerHTML+'</div></section></section><nav id="mapBottomNav">'+['지도','업소','미쉐린','여행자료','채팅','AI 질문','더보기'].map((x,i)=>'<button id="'+["cleanExplore","browseShowList","cleanMichelin","cleanTravelMaterials","chatQuickPeople","chatQuickAi","mapMenuButton"][i]+'">'+x+'</button>').join('')+'</nav></body>');
const result=await page.evaluate(()=>{const p=document.querySelector('#aiMapPanel'),s=document.querySelector('#aiMapScroll'),h=p.querySelector('.aiPanelHead');const before=h.getBoundingClientRect();s.scrollTop=250;const after=h.getBoundingClientRect(),sr=s.getBoundingClientRect();return {before:before.top,after:after.top,headBottom:after.bottom,scrollTop:s.scrollTop,scrollHeight:s.scrollHeight,clientHeight:s.clientHeight,rootScroll:p.scrollTop,scrollBoundary:sr.top,headerVisible:!!document.elementFromPoint(after.left+4,after.top+4)?.closest('.aiPanelHead'),columns:getComputedStyle(document.querySelector('#mapBottomNav')).gridTemplateColumns.split(' ').length};});
assert(result.scrollHeight>result.clientHeight && result.scrollTop>0,JSON.stringify(result));
assert.equal(result.before,result.after);assert.equal(result.rootScroll,0);assert(result.scrollBoundary>=result.headBottom-1);assert(result.headerVisible);
if(width<=900)assert.equal(result.columns,7);
const controls=await page.evaluate(()=>['aiAnswerShareBtn','aiMapClose','aiMapSend','aiMapClear'].map(id=>{const e=document.getElementById(id),style=getComputedStyle(e),r=e.getBoundingClientRect();return {id,font:parseFloat(style.fontSize),weight:Number(style.fontWeight),width:r.width,height:r.height,left:r.left,right:r.right}}));
for(const c of controls){assert(c.height>=(width<=900?44:38)-0.5,JSON.stringify(c));assert(c.left>=-1 && c.right<=width+1,JSON.stringify(c));if(c.id!=='aiMapClear'){assert.equal(c.font,12);assert(c.weight<=600);}}
await page.close();
}
console.log('PASS AI header stays fixed while answer scrolls; seven mobile navigation columns');}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
