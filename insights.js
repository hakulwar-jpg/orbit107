(()=>{
 'use strict';
 const BASE='https://hakulwar-jpg.github.io/orbit107/',ID=116287150,key='orbit107-ym-choice-v1';
 const path=location.pathname.replace(/index\.html$/,'').slice('/orbit107/'.length);
 const pages=['','games/','tower/','tower/campaign.html','journal/','guide/','press/'];
 if(location.origin!=='https://hakulwar-jpg.github.io'||!location.pathname.startsWith('/orbit107/')||!pages.includes(path)||window.top!==window.self)return;
 const q=new URLSearchParams(location.search);
 if(navigator.webdriver||q.has('qa')||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
 let choice=()=>{try{return localStorage.getItem(key)}catch{return 'no'}};
 const known=['vk','journal','feed','catalog','share','guide','github','press','heapplay'];
 let source=q.get('src'),ref='';
 try{
  const prev=new URL(document.referrer);
  if(prev.protocol==='https:'&&/(^|\.)(yandex\.ru|ya\.ru|google\.com|google\.ru|vk\.com|vk\.ru|mail\.ru|bing\.com|grandgames\.ru|heapplay\.com|github\.com)$/.test(prev.hostname))ref=prev.origin+'/';
 }catch{}
 try{
  if(!known.includes(source)&&ref.includes('heapplay.com/'))source='heapplay';
  if(!known.includes(source)&&ref.includes('github.com/'))source='github';
  if(known.includes(source)){
   const first=sessionStorage.getItem('orbit107-channel');
   if(!first||!['journal','guide','press'].includes(source)||ref)sessionStorage.setItem('orbit107-channel',source);
  }
  else if(ref)sessionStorage.removeItem('orbit107-channel');
  source=sessionStorage.getItem('orbit107-channel')
 }catch{}
 if(source==='other'||!known.includes(source))source=ref.includes('heapplay.com/')?'heapplay':ref.includes('github.com/')?'github':'other';
 const url=BASE+path+(source==='other'?'':'?src='+source);
 let active=false,game='',level=0,ms=0,tickAt=0,touch=0,sent=false,done=false;
 const send=(...args)=>{if(active&&choice()==='yes')try{window.ym(ID,...args)}catch{}};
 function boot(){
  if(active||choice()!=='yes')return;
  active=true;
  window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};
  window.ym.l=Date.now();
  const script=document.createElement('script');
  script.async=true;script.referrerPolicy='origin';
  script.src='https://mc.yandex.ru/metrika/tag.js?id='+ID;
  send('init',{url,referrer:ref,clickmap:false,trackLinks:false,webvisor:false,trackHash:false,disableYtm:true,sendTitle:false,accurateTrackBounce:true,params:{channel:source}});
  document.head.append(script)
 }
 function track(name,extra={}){
  const mode=game==='month'&&q.has('challenge')?'challenge':game;
  send('reachGoal','orbit_'+name,{game:mode,stage:mode+'_'+level,channel:source,...extra})
 }
 function clock(){
  const now=performance.now();
  if(tickAt&&game&&!done)ms+=Math.max(0,Math.min(now,touch+30000)-tickAt);
  tickAt=document.hidden?0:now;
  if(!sent&&ms>=60000){sent=true;track('minute')}
 }
 addEventListener('visibilitychange',clock);
 addEventListener('pagehide',()=>{clock();tickAt=0});
 addEventListener('pageshow',()=>{if(active&&choice()!=='yes')location.reload()});
 addEventListener('storage',e=>{if((e.key===key||!e.key)&&active&&choice()!=='yes'){active=false;location.reload()}});
 setInterval(()=>{if(active&&game&&!done)clock()},3000);
 window.orbitEvent=(g,n,outcome,ending)=>{
  if(!active||!['planet','daily','week','month'].includes(g)||!Number.isInteger(n)||n<1||n>48)return;
  clock();
  let now=performance.now();
  if(game!==g||now-touch>1800000){game=g;level=0;ms=0;sent=false;done=false;level=n;track('start');level=0}
  touch=now;
  if(n!==level||done){level=n;done=false;track('stage')}
  if(outcome==='pass'||outcome==='fail'){
   if(outcome==='pass')track('pass');
   done=true;
   if(g==='planet'&&n===48||g==='daily'&&n===3)ending='complete';
   if(['lost','adrift','boat','sky','win','empty','silent','complete'].includes(ending))track('finish',{ending})
  }
 };
 function panel(){
  const el=document.createElement('div');el.id='orbit-choice';el.setAttribute('role','region');el.setAttribute('aria-label','Выбор аналитики');
  const box=el.attachShadow({mode:'open'});
  box.innerHTML='<style>:host{position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;width:min(470px,94vw);font:14px/1.42 system-ui,sans-serif;color:#eef6ff}section{border:1px solid #608090;background:#102239;padding:15px 18px;border-radius:20px;box-shadow:0 10px 60px #020711aa}p{margin:0 0 11px}a{color:#8df2d6}div{display:flex;gap:10px}button{cursor:pointer;border:1px solid #5b7d93;background:#193651;font:600 14px system-ui;color:#dcfff8;flex:1;padding:9px 5px;border-radius:12px;min-height:42px}button:hover,button:focus-visible{background:#27546e}</style><section><p>Разрешить Яндекс Метрике использовать cookie и собирать данные о посещениях и ходе игры? Без согласия все игры доступны. <a target="_blank" rel="noopener noreferrer" href="'+BASE+'games/privacy.html">Подробнее</a></p><div><button id="no">Отказаться</button><button id="yes">Разрешить</button></div></section>';
  for(const id of ['no','yes'])box.getElementById(id).onclick=()=>{try{localStorage.setItem(key,id)}catch{}el.remove();if(id==='yes')boot()};
  document.body.append(el)
 }
 if(choice()==='yes')boot();else if(choice()!=='no')panel()
})();