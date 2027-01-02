const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  const page=await context.newPage();
   await page.route('https://photos.example/**',route=>route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect width="480" height="360" fill="navy"/></svg>'}));
  const figures=[1,2,3].map(i=>`<figure><a href="https://maps.google.com/?q=Coco" target="_blank"><img src="https://photos.example/${i}.svg" width="480" height="360" alt="Coco Dining ${i}"></a><figcaption>사진: <a href="https://example.com/author${i}">Author ${i}</a></figcaption></figure>`).join('');
  await page.setContent(`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body class="cleanMap"><main id="businessSide" class="mobileOpen" data-mobile-sheet-stage="full" data-mobile-sheet-kind="detail"><section id="detail" class="show externalDetail"><header class="detailHeader"><h2>Coco Dining</h2></header><div class="detailScroll"><div id="detailBody"><p style="height:50px">Google 평점 ★ 4.6</p><section id="externalPhotos"><div class="googlePhotoGrid" data-no-sheet-drag tabindex="0">${figures}</div></section><div style="height:1300px">전화 · 웹사이트</div><div id="externalAttributions">Google 지도 정보</div></div></div><div class="detailQuickActions">길찾기 · 그랩 · 공유</div></section></main></body></html>`);
  for(const name of ['place-photos','place-search','map-ux','panel-comfort','mobile-sheets'])await page.addStyleTag({content:fs.readFileSync('assets/css/'+name+'.css','utf8')});
  await page.addStyleTag({content:'body{margin:0}#businessSide{position:fixed;inset:auto 0 0!important}#detail{position:absolute}#detail .detailHeader{display:flex}#detail .detailQuickActions{height:48px}#externalPhotos{width:100%}.googlePhotoGrid{min-height:200px}'});
  await page.addScriptTag({path:'assets/js/body-sheet-drag.js'});
  await page.addScriptTag({path:'assets/js/map-ux.js'});
  await page.evaluate(()=>{
   window.resizeCount=0;
   const panel=document.querySelector('#businessSide');
   BodySheetDrag.bind(panel,{anywhere:true,scrollElement:()=>document.querySelector('.detailScroll'),bounds(){return {min:100,max:panel.getBoundingClientRect().height}},size(){window.resizeCount++}});
  });
  const rail=page.locator('.googlePhotoGrid'),scroller=page.locator('.detailScroll'),viewer=page.locator('#memberPhotoViewer');
  await rail.locator('img').first().waitFor({state:'visible'});
  const session=await context.newCDPSession(page);
  async function swipe(x,y,toX,toY){
   const points=(x,y)=>[{x:Math.round(x),y:Math.round(y),id:1}];
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points(x,y)});
   for(let i=1;i<=12;i++){
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:points(x+(toX-x)*i/12,y+(toY-y)*i/12)});
    await page.waitForTimeout(22);
   }
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await page.waitForTimeout(650);
  }
  const box=await rail.boundingBox();
  assert(box&&box.width>250&&box.height>120,JSON.stringify(box));
  await swipe(box.x+box.width-28,box.y+78,box.x+35,box.y+78);
  assert(await rail.evaluate(e=>e.scrollLeft)>50,'horizontal touch swipe must move the photo gallery');
  assert.equal(await scroller.evaluate(e=>e.scrollTop),0,'horizontal swipe must not move the detail sheet');
  assert.equal(await viewer.evaluate(e=>e.open),false,'swipe is not an image tap');
  assert.equal(await page.evaluate(()=>window.resizeCount),0,'horizontal photo swipe must not resize the sheet');
  await swipe(box.x+130,box.y+140,box.x+130,box.y+35);
  assert(await scroller.evaluate(e=>e.scrollTop)>20,'vertical swipe on photo must scroll the detail content');
  await scroller.evaluate(e=>{e.scrollTop=0});
  await rail.evaluate(e=>{e.scrollLeft=0});
  await page.waitForTimeout(400);
  await rail.locator('img').first().tap();
  assert.equal(await viewer.evaluate(e=>e.open),true,'tap should open image viewer');
  assert.match(await page.locator('#memberPhotoCount').innerText(),/1 \/ 3/);
  assert.match(await page.locator('#memberPhotoCredit').innerText(),/Author 1/);
  const canvas=await page.locator('.photoViewerCanvas').boundingBox();
  await swipe(canvas.x+canvas.width-35,canvas.y+canvas.height/2,canvas.x+35,canvas.y+canvas.height/2);
  assert.match(await page.locator('#memberPhotoCount').innerText(),/2 \/ 3/,'viewer swipe must advance');
  assert.match(await page.locator('#memberPhotoCredit').innerText(),/Author 2/);
  await page.locator('#memberPhotoPrev').tap();
  assert.match(await page.locator('#memberPhotoCount').innerText(),/1 \/ 3/);
  await page.locator('#memberPhotoClose').tap();
  assert.equal(await viewer.evaluate(e=>e.open),false);
  assert.equal(await rail.evaluate(e=>e.scrollLeft),0,'dismiss restores original photo position');
  console.log('PASS mobile photo gallery: horizontal swipe, vertical scroll, photo tap, viewer swipe, attribution and close');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
