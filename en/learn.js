(function(){
'use strict';
const root=document.querySelector('main[data-topic]'); if(!root)return;
const topic=root.dataset.topic;
root.querySelectorAll('.card[data-zh]').forEach(card=>{
 const word={zh:card.dataset.zh,pinyin:card.dataset.pinyin,en:card.dataset.en};
 const detail=card.querySelector('details');
 detail.addEventListener('toggle',()=>{if(detail.open)HSKAnalytics.view(word,topic);});
 const btn=card.querySelector('.audio');
 if(!window.speechSynthesis || !window.SpeechSynthesisUtterance){btn.disabled=true;btn.textContent='Audio not supported';return;}
 btn.addEventListener('click',()=>{
   speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(word.zh);u.lang='zh-CN';u.rate=.8;
   u.addEventListener('start',()=>HSKAnalytics.audio(word,topic),{once:true}); speechSynthesis.speak(u);
 });
});
})();