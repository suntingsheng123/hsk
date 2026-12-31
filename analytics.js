(function () {
  'use strict';
  const production=location.protocol==='https:' && location.hostname==='suntingsheng123.github.io'
    && (location.pathname==='/hsk/' || location.pathname==='/hsk' || location.pathname.startsWith('/hsk/'));
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  if(production){
    const script=document.createElement('script');
    script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id=G-QPQ8DQ9YK5';
    document.head.appendChild(script);
    gtag('js',new Date()); gtag('config','G-QPQ8DQ9YK5');
  }
  const scope='hsk-learning-v1';
  const memory={seen:[],started:false,milestone:false};
  function read(){try{return {...memory,...JSON.parse(sessionStorage.getItem(scope)||'{}')};}catch(e){return memory;}}
  function save(s){Object.assign(memory,s);try{sessionStorage.setItem(scope,JSON.stringify(s));}catch(e){}}
  function event(name,params){gtag('event',name,params||{});}
  function key(word){return [word.zh,word.pinyin,word.en].map(v=>String(v||'').normalize('NFC').trim().toLowerCase()).join('|');}
  function start(topic){const s=read();if(!s.started){s.started=true;save(s);event('start_learning',{topic});}}
  function view(word,topic){start(topic);event('view_word',{topic,word:word.zh});const s=read(), k=key(word);
    if(!s.seen.includes(k)){s.seen.push(k);if(s.seen.length>=5&&!s.milestone){s.milestone=true;event('learning_milestone',{distinct_words:5});}save(s);}}
  function audio(word,topic){start(topic);event('play_audio',{topic,word:word.zh});}
  window.HSKAnalytics={view,audio,event};
})();
