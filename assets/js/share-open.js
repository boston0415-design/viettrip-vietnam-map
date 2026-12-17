// Do not use a meta refresh or 3xx response: unfurlers need the original OG document.
// The preview query leaves the accessible fallback card visible for inspection.
(() => {
 'use strict';
 if(new URLSearchParams(location.search).get('preview')==='1')return;
 const link=document.getElementById('openSharedBusiness');
 if(link&&link.href)location.replace(link.href);
})();
