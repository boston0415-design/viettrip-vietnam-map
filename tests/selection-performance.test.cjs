const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
(async()=>{
 for(const mobile of [false,true]){
  const dom=new JSDOM(read('index.html'),{url:'https://example.test/',runScripts:'outside-only'});
  const w=dom.window,run=code=>vm.runInContext(code,dom.getInternalVMContext());
  try{
   w.matchMedia=()=>({matches:mobile});
   w.setTimeout=()=>0;w.setInterval=()=>0;w.requestAnimationFrame=()=>0;
   for(const f of fs.readdirSync(path.join(root,'assets/js')).filter(f=>/^0[1-8]-/.test(f)).sort())run(read('assets/js/'+f));
   run(read('assets/js/map-ux.js'));
   run(`
    const places=Array.from({length:100},(_,i)=>({id:'v'+i,name:'업체 '+String(i).padStart(3,'0'),category:'cafe',subcategory:'카페',lat:10.77+i/10000,lng:106.7,initialRating:5}));
    const reviews=places.flatMap(p=>[1,2,3].map(r=>({id:p.id+'-'+r,placeId:p.id,rating:r,nickname:'회원',text:r===3?'후기':'',recommended:r===1})));
    let reads=0;
    const get=safeStorageGet;
    safeStorageGet=key=>{if(key===DBKEY)reads++;return get(key)};
    localStorage.setItem(DBKEY,JSON.stringify({places,reviews}));
    state.city='all';state.sharedDbLoading=false;
    isOwnerPlace=()=>false;refreshMapAfterMobileLayout=()=>{};closeSystemInfo=()=>{};
    renderList();
   `);
   const list=w.document.getElementById('list');
   assert.equal(list.querySelectorAll('.venueListCard').length,100);
   assert.match(list.textContent,/회원 강추 1명/);
   assert.equal(run("items()[0].rating"),2.75);
   assert.equal(run("items()[0].reviews.length"),1);
   run('reads=0');
   const firstCard=list.firstElementChild;
   const t=performance.now();
   await run("MapUX.openBusiness('v4')");
   console.log((mobile?'mobile':'desktop')+' 100 places/300 reviews: '+run('reads')+' DB reads, '+Math.round(performance.now()-t)+' ms');
   assert.equal(firstCard===list.firstElementChild,true,'selection should not rebuild unchanged cards');
   assert.ok(run('reads')<=1,'detail navigation must not reparse the DB per row');
   assert.equal(list.querySelector('.active').dataset.id,'v4');
   assert.ok(w.document.querySelector('[data-browse-next]'));
   // Application writes announce invalidation; a raw same-tab storage write
   // does not emit the browser's cross-tab storage event.
   run("saveDb({places,reviews:reviews.filter(r=>r.placeId!=='v5')});reads=0");
   w.document.querySelector('[data-browse-next]').click();
   assert.equal(run('state.selected'),'v5');
   assert.ok(run('reads')<=2);
   assert.equal(list.querySelector('.active .rating').textContent,'5.0','fresh selection sees changed ratings');
   run('MapUX.closeDetail({restore:false})');
   assert.equal(list.querySelector('.active'),null);
   assert.equal(run('mapReadSnapshot'),null);
  }finally{w.close()}
 }
})().catch(error=>{console.error(error);process.exitCode=1});
