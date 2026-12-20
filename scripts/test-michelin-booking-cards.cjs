const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [320,390,1280]){
   const page=await browser.newPage({viewport:{width,height:850},isMobile:width<500,hasTouch:width<500});
   await page.route('https://fixture.test/**',r=>r.fulfill({status:200,contentType:'application/json',body:fs.readFileSync('assets/data/michelin-vietnam-2026.json','utf8')}));
   await page.goto('https://fixture.test/');
   await page.setContent('<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body class="cleanMap"><div id="mapQuickFilters"></div></body></html>');
   await page.evaluate(()=>{window.esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');window.fetch=async()=>({ok:true,json:async()=>window.fixture});});
   await page.evaluate(data=>window.fixture=data,JSON.parse(fs.readFileSync('assets/data/michelin-vietnam-2026.json','utf8')));
   for(const name of ['booking-links','michelin-directory'])await page.addStyleTag({path:'assets/css/'+name+'.css'});
   await page.addScriptTag({path:'assets/js/booking-links.js'});await page.addScriptTag({path:'assets/js/michelin-directory.js'});
   await page.evaluate(()=>window.MichelinDirectory.open());
   assert.equal(await page.locator('#michelinDirectory .micActions .bookingButton').count(),189);
   const coco=page.locator('.micCard').filter({has:page.getByRole('button',{name:'Coco Dining 상세 보기',exact:true})});
   const book=coco.locator('.bookingButton'),map=coco.locator('.micMap');
   await book.scrollIntoViewIfNeeded();assert.equal(await book.getAttribute('href'),'https://cocosgn.com/reservation/');
   assert(await book.isVisible());assert(await map.isVisible());
   const [b,m]=await Promise.all([book.boundingBox(),map.boundingBox()]);
   assert(b&&m&&b.width>=95&&b.height>=44&&m.height>=44,`booking and map controls have adequate touch area at ${width}: ${JSON.stringify({b,m})}`);
   assert(Math.abs(b.y-m.y)<2&&Math.abs(b.width-m.width)<2,'primary actions must share one aligned row');
   assert(b.x+b.width<=width+1&&m.x>=0,'no mobile clipping');
   await page.close();
  }
  console.log('PASS Michelin card reservation buttons: 189 visible actions, 320/390/1280 responsive layout and direct CoCo URL');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
