/* Compact card actions preserve the established review, local-save and hide handlers. */
(()=>{
 'use strict';
 const list=document.getElementById('list');if(!list)return;
 const dialog=document.createElement('dialog');dialog.id='venueActionsDialog';dialog.setAttribute('aria-labelledby','venueActionsTitle');dialog.setAttribute('data-no-sheet-resize','');
 dialog.innerHTML='<div class="venueActionsHead"><h2 id="venueActionsTitle">업소 메뉴</h2><button type="button" data-venue-dismiss aria-label="업소 메뉴 닫기">×</button></div><button type="button" data-venue-choice="favorite">저장하기</button><button type="button" data-venue-choice="recommend">강추·후기 남기기</button><button type="button" data-venue-choice="hide">내 목록에서 숨기기</button>';
 document.body.append(dialog);
 let currentId='';
 function find(){return [...list.querySelectorAll('.venueListCard')].find(card=>card.dataset.id===currentId);}
 list.addEventListener('click',event=>{
   const button=event.target.closest('[data-card-more]');if(!button)return;
   event.preventDefault();event.stopPropagation();currentId=button.dataset.cardMore;
   const card=find();if(!card)return;
   dialog.querySelector('h2').textContent=card.querySelector('.name')?.textContent||'업소 메뉴';
   const saved=Boolean(window.PersonalPlaces?.isFavorite(currentId));
   const save=dialog.querySelector('[data-venue-choice="favorite"]');
   save.textContent=saved?'저장 해제':'저장하기';
   save.setAttribute('aria-pressed',String(saved));
   dialog.querySelector('[data-venue-choice="hide"]').textContent=window.PersonalPlaces?.isHidden(currentId)?'숨기기 해제':'내 목록에서 숨기기';
   dialog.showModal();
 });
 dialog.addEventListener('click',event=>{
   if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();return;}
   if(event.target.closest('[data-venue-dismiss]')){dialog.close();return;}
   const choice=event.target.closest('[data-venue-choice]');if(!choice)return;
   const action=find()?.querySelector('[data-personal-action="'+choice.dataset.venueChoice+'"]');dialog.close();action?.click();
 });
})();