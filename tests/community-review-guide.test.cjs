const assert=require('node:assert/strict'),fs=require('node:fs');
const {JSDOM}=require('jsdom');
(async()=>{
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://example.test/?from=guide&panel=reviews',runScripts:'outside-only'}),w=dom.window,d=w.document;
 try{
  await new Promise(resolve=>d.addEventListener('DOMContentLoaded',resolve,{once:true}));
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.state={city:'hcmc',cat:'spa',ratingFilter:'4'};
  const fixture={places:[],reviews:[]};w.db=()=>fixture;
  const before=JSON.stringify({state:w.state,data:fixture});let reads=0;
  w.SUPABASE_URL='https://example.test';w.SUPABASE_HEADERS={};
  w.fetch=async(url,options={})=>{reads++;assert(!options.method||options.method==='GET');assert(new URL(url).pathname.endsWith('/reviews_public'));return {ok:true,json:async()=>[]}};
  w.eval(fs.readFileSync('assets/js/community-reviews.js','utf8'));
  d.dispatchEvent(new w.Event('DOMContentLoaded'));
  assert.equal(d.getElementById('openCommunityReviews'),null,'no obsolete header button required');
  assert.equal(typeof w.CommunityReviews.open,'function');
  w.CommunityReviews.open();await new Promise(resolve=>w.setTimeout(resolve,0));
  assert(d.getElementById('communityReviewsDialog').open);
  assert.match(d.getElementById('communityReviewStatus').textContent,/아직 작성된 회원 후기가 없습니다/);
  assert.equal(reads,1);assert.equal(JSON.stringify({state:w.state,data:fixture}),before,'opening feed preserves filters and data');
 }finally{w.close()}
 console.log('PASS header-independent public review entry, empty feed, GET-only requests and unchanged map/data');
})().catch(error=>{console.error(error);process.exitCode=1});
