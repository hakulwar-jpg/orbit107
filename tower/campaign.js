'use strict';
const $=id=>document.getElementById(id),challenge=new URLSearchParams(location.search).has('challenge'),key=challenge?'orbit107-daily-month':'orbit107-month-v2',modal=$('modal');
const units={food:'еды',e:'эн.',m:'дет.',sig:'сигнал',floor:'этаж',p:'житель'};
let seed,s,stack=[],rules,flash=-1,since=0;
function menu(title,msg,choices){
 modal.replaceChildren();let h=document.createElement('h2'),p=document.createElement('p');h.textContent=title;p.textContent=msg;modal.append(h,p);
 for(const [text,fn] of choices){let b=document.createElement('button');b.textContent=text;b.onclick=()=>{modal.close();fn?.()};modal.append(b)}
 modal.showModal()
}
function again(){s=begin(seed??crypto.getRandomValues(new Uint32Array(1))[0],rules);stack=[];render();window.scrollTo(0,0)}
function finish(){menu({lost:'Пустая башня',adrift:'По течению',boat:'На большую землю',sky:'Над облаками'}[s.status],endings[s.status]+'\n\nЖители — '+s.p+' из 6. Сигналы — '+s.sig+' из 15. Этажи — '+s.floor+' из 3.',[['Новая кампания',again],['К играм',()=>location.assign('../games/')]])}
function night(){
 const d=s.day;rest(s);stack=[];flash=-1;window.orbitTrack?.('month',d,s.status==='lost'?'fail':'pass');render();
 if(s.status!=='live')finish();else window.scrollTo(0,0)
}
function render(){
 let d=dawn(s),risk=s.food<d.food||s.e<d.e;
 $('day').textContent='День '+s.day+' / 30';$('weather').textContent=d.storm?'Шторм':'Штиль';
 $('stock').innerHTML=[['Люди',s.p],['Еда',s.food],['Энергия',s.e],['Детали',s.m]].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('');
 $('signal').textContent=s.sig+' / 15';$('bars').innerHTML=Array.from({length:15},(_,j)=>'<i class="'+(j<s.sig?'on':'')+'"></i>').join('');
 $('entry').textContent=d.event.title+'. '+d.event.story;
 let [name,line,buff]=crew[d.i];$('best').textContent=name+' · '+buff+'\n«'+line+'»';
 $('floors').textContent=floors.map((name,i)=>(s.floor>i?'✓ ':'○ ')+name).join('   ');
 $('count').textContent='Осталось действий — '+(2-s.used.length);
 $('jobs').replaceChildren();actions(s).forEach(({label,delta,ok},j)=>{
  if(j===6&&(s.p===6||s.day%3))return;
  let b=document.createElement('button');b.disabled=!ok;b.dataset.job=j;
  let desc=Object.entries(delta).map(([k,n])=>(n>0?'+':'')+n+' '+units[k]).join(' · ');
  if(j===4)desc=['−5 дет. · экономит 1 еды за ночь','−7 дет. · экономит 1 эн. за ночь','−9 дет. · для вертолёта','Крыша готова'][s.floor];
  if(j===0&&s.sig===15)desc='Связь установлена';
  b.innerHTML='<i>'+['⌁','♧','ϟ','⚙','⇧','⚑','♙'][j]+'</i><span><b></b><small></small></span><em>'+(s.used.includes(j)?'✓':ok?'+':'−')+'</em>';
  b.querySelector('b').textContent=label;b.querySelector('small').textContent=desc;
  b.onclick=()=>{let before=structuredClone(s);if(take(s,j)){window.orbitTrack?.('month',s.day);stack.push(before);flash=[0,1,2,3,1,3,3][j];since=performance.now();render()}};
  $('jobs').append(b)
 });
 $('cost').className='night'+(risk?' danger':'');
 $('cost').textContent='За ночь −'+d.food+' еды, −'+d.e+' энергии.'+(risk?' Уйдут люди!':'');
 $('note').textContent=s.note;$('undo').disabled=!stack.length||s.status!=='live';
 $('sleep').onclick=()=>s.status!=='live'?finish():risk||s.used.length<2?menu('Закончить смену?',(risk?'Не хватает припасов. Уйдут люди. ':'')+(s.used.length<2?'Оставшиеся действия сгорят.':''),[['Вернуться'],['Завершить',night]]):night();
 try{localStorage.setItem(key,JSON.stringify({s,stack}))}catch{$('note').textContent='Браузер не сохраняет игру'}
}
$('undo').onclick=()=>{if(stack.length){s=stack.pop();render()}};
$('reset').onclick=()=>menu('Начать заново?','Сохранение на 30 дней будет заменено.',[['Отмена'],['Начать',again]]);
$('info').onclick=()=>menu('Тридцать дней','Два разных дела за смену. Выбери сбор припасов, строительство, передачу сигнала или вылазку дня. Дежурный усиливает одно действие. Ночью за каждый недостающий вид припасов уходит один человек. Каждые три дня можно вернуть одного.\n\nСобери 15 сигналов к концу месяца, чтобы вызвать катер. Для идеального финала построй все три этажа и сохрани шесть человек. Без связи останется плот. Прогресс сохраняется в этом браузере.',[['Понятно']]);
(async()=>{
 try{({s,stack}=JSON.parse(localStorage.getItem(key)))}catch{}
 if(challenge){try{let d=await (await fetch('challenge.json',{cache:'no-cache'})).json();seed=d.seed;rules=d.rules;if(s?.seed!==seed)s=null;document.querySelector('h1').textContent='Башня дня'}catch{}}
 try{rules??=await (await fetch('missions.json',{cache:'no-cache',signal:AbortSignal.timeout(5000)})).json()}catch{rules=s?.rules}
 if(!rules?.length){$('entry').textContent='Не удалось загрузить вылазки. Обнови страницу.';return}
 if(!s)again();else render();
 city($('city'),()=>({...s,people:s.p,day:Math.ceil(s.day/5),sig:Math.ceil(s.sig/3),weather:+dawn(s).storm,garden:s.floor>0,motor:s.floor>1,flash,since,status:s.status==='sky'?'win':s.status}));
 if(s.status!=='live')finish()
})();

