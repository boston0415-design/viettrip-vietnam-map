const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
const fixture=JSON.parse(fs.readFileSync('assets/data/michelin-vietnam-2026.json','utf8'));
const css=[...fs.readFileSync('index.html','utf8').matchAll(/href="\.\/(assets\/css\/[^"?]+)\?[^"]+/g)].map(m=>fs.readFileSync(m[1],'utf8')).join('\n');
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500});
  await page.route('**/*',r=>r.request().url()==='https://fixture.test/'?r.fulfill({status:200,contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body class="cleanMap"><div id="mapQuickFilters"></div></body>'}):r.abort());
  await page.goto('https://fixture.test/');
  await page.addStyleTag({content:css});
  await page.evaluate(data=>{window.fetch=async()=>({ok:true,json:async()=>data});window.esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')},fixture);
  await page.addScriptTag({content:fs.readFileSync('assets/js/booking-links.js','utf8')});await page.addScriptTag({content:fs.readFileSync('assets/js/michelin-directory.js','utf8')});
  await page.evaluate(()=>window.MichelinDirectory.open());
  assert.equal(await page.locator('.micCard').count(),fixture.restaurants.length);
  const initial=await page.evaluate(()=>{let c=document.querySelector('.micContent'),h=document.querySelector('.micHeader'),t=document.querySelector('.micToolbar');return {contentTop:c.getBoundingClientRect().top,headerTop:h.getBoundingClientRect().top,headerHeight:h.getBoundingClientRect().height,toolbarTop:t.getBoundingClientRect().top,toolbarHeight:t.getBoundingClientRect().height,fonts:[...h.querySelectorAll('select,input')].map(e=>parseFloat(getComputedStyle(e).fontSize)),footerInScroll:c.contains(document.querySelector('.micFooter'))};});
  assert(initial.headerHeight<=190,JSON.stringify(initial));assert(initial.toolbarHeight<=56,JSON.stringify(initial));assert(initial.fonts.every(f=>f<=13));assert(initial.footerInScroll);
  const c=page.locator('.micContent'),toggle=page.locator('.micFilterToggle');
  await c.evaluate(n=>n.scrollTop=850);
  await page.waitForFunction(()=>{const h=document.querySelector('.micHeader'),c=document.querySelector('.micContent');return h.dataset.collapsed==='true'&&h.getBoundingClientRect().bottom<=c.getBoundingClientRect().top+2;});
  assert(await toggle.isVisible());assert(await page.locator('.micClose').isVisible());
  assert.equal(await page.locator('.micToolbar').evaluate(n=>n.getBoundingClientRect().top),initial.toolbarTop);
  await c.evaluate(n=>n.scrollTop=710);
  await page.waitForFunction(()=>{const h=document.querySelector('.micHeader'),c=document.querySelector('.micContent');return h.dataset.collapsed==='false'&&Math.abs(h.getBoundingClientRect().top-c.getBoundingClientRect().top)<2;});
  assert(!await toggle.isVisible());assert((await c.evaluate(n=>n.scrollTop))>500,'reverse scroll reveals filters without returning to the top');
  await c.evaluate(n=>n.scrollTop=1000);await toggle.waitFor({state:'visible'});await toggle.click();
  await page.waitForFunction(()=>document.querySelector('.micHeader').dataset.collapsed==='false');
  await page.locator('select[aria-label="미쉐린 선정 등급"]').selectOption('star');
  assert.equal(await page.locator('.micCard').count(),fixture.restaurants.filter(p=>p.tier==='star').length);
  assert.equal(await c.evaluate(n=>n.scrollTop),0);
  assert(await page.locator('.micCard .bookingButton').first().isVisible());
  await page.locator('.micClose').click();assert(!await page.locator('#michelinDirectory').isVisible());await page.close();
 }
 console.log('PASS compact Michelin filter typography, directional list scrolling, fixed close, filter reveal, booking and result reset at 320/390/1280');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
