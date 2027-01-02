const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('assets/js/device-location.js','utf8');
function fixture({watch=true,secure=true,syncFix=null}={}){
 let now=100000,timerId=0;const timers=new Map(),calls=[],cleared=[],results=[],updates=[];
 const geo={getCurrentPosition:(ok,fail,options)=>{calls.push({ok,fail,options});if(syncFix)ok(syncFix(now));}};
 if(watch)geo.watchPosition=(ok,fail,options)=>{const id=calls.length;calls.push({ok,fail,options});if(syncFix)ok(syncFix(now));return id;};
 geo.clearWatch=id=>cleared.push(id);
 // Isolate explicit reads from the foreground UI's city-preview timers.
 const scope={window:{isSecureContext:secure},document:{hidden:true,readyState:'loading',getElementById:()=>null,addEventListener(){},dispatchEvent(){}},Event,navigator:{geolocation:geo},Date:{now:()=>now},setTimeout:(fn,ms)=>{timers.set(++timerId,{fn,ms});return timerId;},clearTimeout:id=>timers.delete(id),Promise};
 vm.runInNewContext(source,scope);
 const api=scope.window.DeviceLocation;
 const start=(opts={})=>api.start({onDone:r=>results.push(r),onUpdate:r=>updates.push(r),...opts});
 const fix=(lat,lng,accuracy,t=now)=>({coords:{latitude:lat,longitude:lng,accuracy},timestamp:t});
 const send=(lat,lng,acc,t=now)=>calls.at(-1).ok(fix(lat,lng,acc,t));
 const fire=ms=>{const item=[...timers].find(([,x])=>x.ms===ms);assert(item,'missing timer '+ms);timers.delete(item[0]);item[1].fn();};
 const advance=ms=>{now+=ms;};
 return {api,start,send,fire,advance,results,updates,calls,cleared,timers,fix};
}
(async()=>{
 const a=fixture();a.start();assert.equal(a.calls[0].options.maximumAge,0);assert(a.calls[0].options.enableHighAccuracy);
 a.send(37,127,1000);a.send(10.77,106.7,5000);a.send(21,105,5,70000);
 assert.equal(a.results.length,0);a.send(10.77,106.7,20);a.fire(1200);assert.equal(a.results[0].kind,'precise');assert.equal(a.results[0].fix.lat,10.77);assert.deepEqual(a.cleared,[0]);assert.equal(a.timers.size,0);
 a.send(21,105,5);assert.equal(a.results.length,1,'late watches must be ignored');
 const b=fixture();b.start();b.send(10.77,106.7,150);b.fire(12000);assert.equal(b.results[0].kind,'approximate');assert.equal(b.results[0].fix.accuracy,150);
 const c=fixture();c.start();c.send(37,127,2);c.fire(12000);assert.equal(c.results[0].kind,'outside');
 const outsideConflict=fixture();outsideConflict.start();outsideConflict.send(37,127,10);outsideConflict.advance(10);outsideConflict.send(10.77,106.7,10);outsideConflict.fire(12000);assert.equal(outsideConflict.results[0].kind,'conflict');
 const d=fixture();d.start();d.send(10.77,106.7,12);d.advance(250);d.send(21,105,12);d.fire(12000);assert.equal(d.results[0].kind,'conflict');
 const e=fixture();e.start();e.send(21,105,10);e.advance(100);e.send(10.77,106.7,15);e.advance(100);e.send(10.77001,106.7,12);assert.equal(e.results[0].kind,'precise');assert.equal(e.results[0].fix.lat,10.77001);
 const f=fixture();const h=f.start();f.send(10.77,106.7,null);f.send(10.77,106.7,-1);f.send(null,106.7,10);f.send(181,106.7,10);h.cancel();assert.equal(f.results[0].kind,'aborted');assert.deepEqual(f.cleared,[0]);assert.equal(f.timers.size,0);
 const g=fixture();g.start();g.calls[0].fail({code:1});assert.equal(g.results[0].kind,'denied');assert.equal(g.timers.size,0);
 const i=fixture({watch:false});const pending=i.api.acquire();i.send(10.77,106.7,25);assert.equal((await pending).kind,'precise');
 const j=fixture({watch:false});j.start();j.send(10.77,106.7,150);assert.equal(j.results[0].kind,'approximate');
 const k=fixture({secure:false});k.start();assert.equal(k.results[0].kind,'unsupported');assert.equal(k.calls.length,0);
 const l=fixture({syncFix:t=>({coords:{latitude:10.77,longitude:106.7,accuracy:22},timestamp:t})});l.start();l.fire(1200);assert.deepEqual(l.cleared,[0]);
 const m=fixture();const ac=new AbortController();const promise=m.api.acquire({signal:ac.signal});ac.abort();assert.equal((await promise).kind,'aborted');assert.deepEqual(m.cleared,[0]);
 const n=fixture();n.start();n.fire(12000);assert.equal(n.results[0].kind,'unavailable');
 // Regression: queued layout refresh must read the newest center, never replay the old one.
 const cameraSource=fs.readFileSync('assets/js/08-search-audit.js','utf8');
 const cameraFn=cameraSource.slice(cameraSource.indexOf('let mapResizeFrame='),cameraSource.indexOf('\nfunction mapFilterSummary(){'));
 let center={lat:21,lng:105},frames=[],resizes=0;
 const map={getCenter:()=>center,setCenter:p=>center=p};
 const context={state:{map},$:()=>({getBoundingClientRect:()=>({width:390,height:700})}),requestAnimationFrame:fn=>frames.push(fn),google:{maps:{event:{trigger:()=>resizes++}}}};
 vm.runInNewContext(cameraFn+'\nrefreshMapAfterMobileLayout();',context);center={lat:10.77,lng:106.7};frames.shift()();assert.equal(center.lat,10.77);assert.equal(center.lng,106.7);assert.equal(resizes,1);
 console.log('PASS fresh unified device location: no cache/network-first or silent approximate; invalid/outside/conflict; corroboration, abort, denial, watch zero, strict freshness and one-shot fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
