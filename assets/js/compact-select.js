/* Keep native select values and existing filter handlers, but replace oversized system popups. */
(()=>{
 'use strict';
 const selector='select';
 const titleFor=s=>s.getAttribute('aria-label')||s.closest('label')?.querySelector('small')?.textContent||s.closest('label')?.firstChild?.textContent?.trim()||'항목 선택';
 const dialog=document.createElement('dialog');dialog.id='compactSelectDialog';dialog.setAttribute('aria-labelledby','compactSelectTitle');dialog.setAttribute('data-no-sheet-resize','');
 dialog.innerHTML='<header><h2 id="compactSelectTitle"></h2><button type="button" class="compactSelectClose" aria-label="선택창 닫기">×</button></header><div class="compactSelectBody" role="group" aria-label="선택 항목"></div>';
 document.body.append(dialog);
 const body=dialog.querySelector('.compactSelectBody'),title=dialog.querySelector('h2');
 let active=null,start=null,lastTouch=0,openedAt=0;
 function eligible(s){return s instanceof HTMLSelectElement&&!s.disabled&&!s.multiple&&s.size<=1&&s.options.length>1;}
 function open(s){
  if(!eligible(s)||dialog.open)return;
  active=s;title.textContent=titleFor(s).replace(/ 바로 선택$/,'').replace(/ 선택$/,'');body.replaceChildren();
  const standalone=[];
  function group(label,options){
   const section=document.createElement('section');section.className='compactSelectGroup';
   if(label){const head=document.createElement('h3');head.textContent=label;section.append(head);}
   const grid=document.createElement('div');grid.className='compactSelectGrid';if(options.length===1)grid.classList.add('single');else if(options.length===2)grid.classList.add('pair');
   for(const option of options){
    const b=document.createElement('button');b.type='button';b.textContent=option.label||option.textContent;
    if(option.dataset.count!=null){
     const count=document.createElement('small');count.className='optionCount';count.textContent=option.dataset.count+'곳';
     count.setAttribute('aria-hidden','true');b.setAttribute('aria-description',count.textContent);b.append(count);
    }
    b.disabled=option.disabled||option.parentElement.disabled===true;
    b.className='compactSelectOption'+(option.selected?' isSelected':'');b.setAttribute('aria-pressed',String(option.selected));
    b.onclick=()=>{
     const original=active;if(!original||!option.isConnected||option.disabled||option.parentElement.disabled===true){dialog.close();return;}
     const changed=original.value!==option.value;original.value=option.value;dialog.close();
     if(changed){original.dispatchEvent(new Event('input',{bubbles:true}));original.dispatchEvent(new Event('change',{bubbles:true}));}
    };grid.append(b);
   }
   section.append(grid);body.append(section);
  }
  for(const child of s.children){if(child.tagName==='OPTGROUP'){if(standalone.length)group('',standalone.splice(0));if(child.children.length)group(child.label,Array.from(child.children));}else if(child.tagName==='OPTION')standalone.push(child);}
  if(standalone.length)group('',standalone);
  dialog.showModal();openedAt=Date.now();body.scrollTop=0;
 }
 const target=e=>e.target?.closest?.(selector);
 // Cancel the native activation before the Android picker can take over.
 document.addEventListener('pointerdown',e=>{const s=target(e);if(!eligible(s)||e.button>0)return;start={s,x:e.clientX,y:e.clientY,id:e.pointerId};e.preventDefault();},true);
 document.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;const t=start;start=null;if(t.s===target(e)&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<12){e.preventDefault();lastTouch=Date.now();open(t.s);}},true);
 document.addEventListener('pointercancel',()=>{start=null;},true);
 document.addEventListener('mousedown',e=>{if(eligible(target(e)))e.preventDefault();},true);
 document.addEventListener('click',e=>{const s=target(e);if(!eligible(s))return;e.preventDefault();e.stopPropagation();if(Date.now()-lastTouch>350)open(s);},true);
 document.addEventListener('keydown',e=>{const s=target(e);if(eligible(s)&&(e.key==='Enter'||e.key===' '||e.key==='F4'||(e.altKey&&e.key==='ArrowDown'))){e.preventDefault();e.stopPropagation();open(s);}},true);
 dialog.querySelector('.compactSelectClose').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog&&Date.now()-openedAt>170){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{active=null;start=null;});
})();