// Offline integration test for the actual static files published by Pages.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createHash,webcrypto}=require('node:crypto');
const assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom');
const read=file=>fs.readFileSync(path.join(__dirname,'../dist-pages',file),'utf8');
const html=read('index.html');
const refs=[...html.matchAll(/<(?:script[^>]*?src|link rel="stylesheet" href)="\.\/(assets\/[^"]+)"/g)].map(m=>m[1]);
assert.equal(refs.length,5);
for(const file of refs){
  const hash=createHash('sha256').update(read(file)).digest('hex').slice(0,20);
  assert.ok(file.includes('.'+hash+'.'),file);
}
assert.ok(read('_headers').includes('/assets/packs/*\n  Cache-Control: public, max-age=31536000, immutable'));
assert.match(read('_headers'),/^\/\n  Cache-Control: no-store/);

async function startup(width){
 const log=new VirtualConsole(),errors=[];
 log.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://example.test/',pretendToBeVisual:true,virtualConsole:log});
 const w=dom.window,ctx=dom.getInternalVMContext();
 const run=code=>vm.runInContext(code,ctx);
 const reads=[],finish={};
 try{
   Object.defineProperty(w,'crypto',{value:webcrypto});
   Object.assign(w,{
     innerWidth:width,innerHeight:820,TextEncoder,TextDecoder,Response,Request,Headers,
     matchMedia:query=>({matches:query.includes('max-width')?width<800:query.includes('min-width')&&width>=900,addListener(){},addEventListener(){},removeEventListener(){}}),
     scrollTo(){},ResizeObserver:class{observe(){} disconnect(){} unobserve(){}},
     IntersectionObserver:class{observe(){} disconnect(){} unobserve(){}},
     setInterval:()=>0,setTimeout:()=>0,requestAnimationFrame:()=>0,
     fetch:async url=>{
       const feed=String(url).match(/\/rest\/v1\/(places_public|reviews_public)\?/);
       if(feed){
         reads.push(feed[1]);
         return new Promise(resolve=>{finish[feed[1]]=rows=>resolve(Response.json(rows))});
       }
       return Response.json([]);
     }
   });
   w.HTMLElement.prototype.scrollIntoView=()=>{};
   w.HTMLElement.prototype.scrollTo=()=>{};
   w.WebSocket=class OfflineSocket { constructor(){ this.readyState=0 } addEventListener(){} close(){} send(){} };
   const scripts=[...w.document.querySelectorAll('script[src]')].sort((a,b)=>Number(a.defer)-Number(b.defer));
   for(const el of scripts){
     const file=new URL(el.src).pathname;
     new vm.Script(read(file),{filename:file}).runInContext(ctx);
   }
   assert.deepEqual(reads,['places_public','reviews_public'],'start both feeds before either one resolves');
   assert.equal(run('typeof window.PlaceSearch?.openQuery'),'function');
   assert.equal(run('typeof window.MapUX?.openBusiness'),'function');
   finish.reviews_public([]);
   finish.places_public([{id:'demo',name:'호치민 카페',category:'cafe',lat:10.779,lng:106.701,address:'Ho Chi Minh City'}]);
   await run('sharedBootstrapPromise');
   assert.equal(run('db().places[0].id'),'demo');
   assert.equal(run('state.sharedDbLoading'),false);
   assert.deepEqual(errors,[]);
   console.log('PASS',width,'px, Pages bundles execute in order, parallel reads and offline place cache');
 }finally{w.close()}
}
(async()=>{for(const width of [390,1440])await startup(width)})().catch(e=>{console.error(e);process.exitCode=1});
