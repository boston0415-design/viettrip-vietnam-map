const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  await page.route('**/*',route=>route.abort());
  await page.setContent('<meta name="viewport" content="width=device-width,initial-scale=1"><body class="cleanMap"><header class="top"></header><main class="content"><div class="mapwrap"></div><aside id="businessSide" class="mobileOpen"><div class="mobileSideHead"><strong>업소 목록</strong><span id="blank"></span><button id="filter">필터</button></div><div id="list">'+Array.from({length:30},(_,i)=>'<button class="card">업소 '+i+'</button>').join('')+'</div></aside></main><nav id="mapBottomNav"></nav></body>');
  await page.addStyleTag({content:'*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%}.top,#mapBottomNav{height:60px}.content{position:relative;height:calc(100% - 120px)}.mapwrap{position:absolute;inset:0;background:#eef2f5}#businessSide{position:absolute;background:#fff;display:block}.mobileSideHead{position:sticky;display:flex;align-items:center;height:52px;padding:6px 12px;background:white;gap:8px}#blank{flex:1;align-self:stretch}#filter{height:36px;width:50px}.card{height:74px;width:100%;display:block;touch-action:pan-y}'});
  await page.addStyleTag({content:fs.readFileSync(path.join(root,'assets/css/mobile-sheets.css'),'utf8')});
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'assets/js/mobile-sheets.js'),'utf8')});
  await page.evaluate(()=>{MobileSheets.syncBusiness('list','',true);window.filterClicks=0;document.querySelector('#filter').onclick=()=>window.filterClicks++;});
  const stage=()=>page.locator('#businessSide').getAttribute('data-mobile-sheet-stage');
  const point=async selector=>{const r=await page.locator(selector).boundingBox();assert.ok(r,selector+' visible');return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}};
  const cdp=await page.context().newCDPSession(page);
  const swipe=async({x,y},dy)=>{
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
   for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:Math.round(y+dy*i/8)}]});await page.waitForTimeout(25);}
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await page.waitForTimeout(100);
  };
  assert.equal(await stage(),'middle');
  assert.equal(await page.locator('.mobileSideHead').evaluate(e=>getComputedStyle(e).touchAction),'none');
  let p=await point('#blank');await page.touchscreen.tap(p.x,p.y);assert.equal(await stage(),'full','blank area tap expands');
  await swipe(await point('#blank'),170);assert.equal(await stage(),'middle','finger drag from blank area lowers one step');
  await swipe(await point('#blank'),150);assert.equal(await stage(),'compact','second finger drag lowers to compact');
  p=await point('#blank');await page.touchscreen.tap(p.x,p.y);assert.equal(await stage(),'middle','blank area tap reopens');
  p=await point('#filter');await page.touchscreen.tap(p.x,p.y);assert.equal(await page.evaluate(()=>window.filterClicks),1);assert.equal(await stage(),'middle','filter tap stays independent');
  const box=await page.locator('#businessSide').boundingBox();await swipe({x:180,y:Math.round(box.y+box.height-50)},-150);
  assert.equal(await stage(),'full','body swipe at the top expands');
  const card=await page.locator('.card').nth(3).boundingBox();await swipe({x:180,y:Math.round(card.y+card.height/2)},-150);
  assert.equal(await stage(),'full','native scrolling at full height does not resize');
  assert.ok(await page.locator('#businessSide').evaluate(e=>e.scrollTop>0),'finger swipe actually scrolls the list');
  console.log('PASS actual Chromium mobile touch: blank header tap, swipe, independent filters, body expansion and native list scroll');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
