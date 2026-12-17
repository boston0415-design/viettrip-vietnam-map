const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('assets/js/map-sharing.js','utf8');
(async()=>{
 let clipboard,copied;
 let holder,writeListener;
 const draw=[];
 const document={
  querySelector:()=>({content:''}),activeElement:{focus(){}},
  addEventListener:(type,fn)=>{if(type==='copy')writeListener=fn;},
  removeEventListener:()=>{writeListener=null;},
  body:{append(node){holder=node;}},
  createElement(tag){
   if(tag==='textarea')return {style:{},select(){},remove(){holder=null;}};
   if(tag==='canvas')return {getContext:()=>({
    fillRect(){},save(){},restore(){},beginPath(){},rect(){},clip(){},drawImage(){draw.push('image');},
    fillText(s){draw.push(s);},measureText(s){return {width:s.length*13};}
   }),toBlob:fn=>fn(new Blob(['png'],{type:'image/png'}))};
  },
  execCommand(){if(!writeListener)return false;const fields={};writeListener({clipboardData:{setData:(mime,value)=>fields[mime]=value},preventDefault(){}});copied=fields;return true;}
 };
 const navigator={clipboard:{write:async items=>{clipboard=items;}}};
 class ClipboardItem{constructor(parts){this.parts=parts;}}
 class Image{constructor(){this.naturalWidth=1280;this.naturalHeight=960;}set src(value){this._src=value;queueMicrotask(()=>this.onload());}}
 const sandbox={window:{},document,navigator,ClipboardItem,Blob,URL,Image,setTimeout,clearTimeout,queueMicrotask,
  stats:()=>({rating:4.5,count:2}),db:()=>({reviews:[]}),catLabel:()=> '식당',state:{}};
 vm.runInNewContext(script,sandbox);
 const sharing=sandbox.window.MapSharing;
 const place={id:'hotel-1',name:'등록 <업소>',area:'호치민',category:'restaurant',subcategory:'한식',description:'간략한 설명 & 특색',photoUrls:['https://example.test/photo.jpg']};
 const card=sharing.clipboardCard(place);
 assert.match(card.html,/<img src="https:\/\/example.test\/photo.jpg"/);
 assert.match(card.html,/등록 &lt;업소&gt;/);
 assert.match(card.html,/회원 평균 ★ 4.5 · 평가 2개/);
 assert.match(card.html,/간략한 설명 &amp; 특색/);
 assert.match(card.html,/href="https:\/\/viettrip-vietnam-map.pages.dev\/share\/place\/hotel-1\?v=3"/);
 assert.match(card.plain,/등록 <업소>\n회원 평균 ★ 4.5 · 평가 2개/);
 assert.match(card.plain,/간략한 설명 & 특색/);
 assert.equal(await sharing.copyCard(place),'rich');
 assert.equal(await clipboard[0].parts['text/html'].text(),card.html);
 assert.equal(await clipboard[0].parts['text/plain'].text(),card.plain);
 navigator.clipboard.write=async()=>{throw Error('blocked')};
 assert.equal(await sharing.copyCard(place),'rich');assert.equal(copied['text/html'],card.html);
 assert.equal(copied['text/plain'],card.plain);assert(!holder);
 document.execCommand=()=>false;navigator.clipboard.writeText=async text=>{copied=text};
 assert.equal(await sharing.copyCard(place),'text');assert.equal(copied,card.plain);
 const noPhoto=sharing.clipboardCard({...place,photoUrls:['javascript:alert(1)']});
 assert.match(noPhoto.html,/vietmap-512.png/);assert(!noPhoto.html.includes('javascript:'));
 const image=await sharing.cardImage(place);assert.equal(image.type,'image/png');assert(draw.includes('image'));
 assert(draw.includes('등록 <업소>'));assert(draw.some(x=>x.includes('★ 4.5')));assert(draw.some(x=>x.includes('간략한 설명')));
 navigator.clipboard.write=async items=>{clipboard=items;await items[0].parts['image/png'];};
 assert.equal(await sharing.copyCardImage(place),'copied');assert.equal((await clipboard[0].parts['image/png']).type,'image/png');
 console.log('PASS rich HTML+plain clipboard, exact photo/rating/summary/link, escaped markup, clipboard fallback, PNG card content');
})().catch(e=>{console.error(e);process.exitCode=1;});