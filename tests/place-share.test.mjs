import fs from 'node:fs';
import assert from 'node:assert/strict';
const {onRequest,photo}=await import('data:text/javascript;base64,'+fs.readFileSync('functions/share/place/[id].js').toString('base64'));
const request=new Request('https://example.test/share/place/test');
let calls=0;
globalThis.fetch=async url=>{
 calls++;const u=new URL(url);
 if(u.pathname.endsWith('/reviews_public')){assert.equal(u.searchParams.get('select'),'rating,photo_urls');return Response.json([]);}
 assert(u.pathname.endsWith('/places_public'));
 assert.equal(u.searchParams.get('select'),'id,name,address,area,category,subcategory,description,initial_rating,photo_urls');
 return Response.json([{name:'<script>bad</script>',address:'A "quoted" address',photo_urls:['javascript:bad','https://example.test/photo.jpg']}]);
};
let r=await onRequest({request,params:{id:'test'}}),html=await r.text();assert.equal(r.status,200);assert(html.includes('og:image" content="https://example.test/photo.jpg'));assert(html.includes('A &quot;quoted&quot; address'));assert(!html.includes('<script>bad'));assert(html.includes('/?place=test'));assert(!html.includes('navigate=1'));assert(!html.includes('http-equiv="refresh"'));assert(html.includes('share-open.js'));assert(!html.includes('<img class="hero'));
// Browser entry goes straight to the selected detail without reading previews.
const before=calls;
r=await onRequest({request:new Request(request.url,{headers:{'Sec-Fetch-Mode':'navigate'}}),params:{id:'test'}});
assert.equal(r.status,302);assert.equal(r.headers.get('location'),'https://viettrip-vietnam-map.pages.dev/?place=test');assert.equal(calls,before);
r=await onRequest({request,params:{id:'bad&or=1'}});assert.equal(r.status,400);assert.equal(calls,2);
assert.equal(photo({photo_urls:[]}), '');
globalThis.fetch=async()=>Response.json([]);assert.equal((await onRequest({request,params:{id:'missing'}})).status,404);
globalThis.fetch=async()=>{throw Error('offline')};assert.equal((await onRequest({request,params:{id:'test'}})).status,503);
console.log('PASS crawler metadata, escaping, selected deep link, invalid IDs, missing photo/place, upstream failure');
