'use strict';
const $=id=>document.getElementById(id), modal=$('modal'),slot='orbita-tower-v1';
let s=initial(),stack=[],best=0,flash=-1,since=0,stats={};
try{let v=JSON.parse(localStorage.getItem(slot));if(v?.s?.day){s=v.s;stack=v.stack;stats=v.stats||{};best=v.best||0}}catch{}
function saveGame(){try{localStorage.setItem(slot,JSON.stringify({s,stack,best,stats}))}catch{}}
function menu(title,msg,buttons){
 modal.replaceChildren();let h=document.createElement('h2'),p=document.createElement('p');h.textContent=title;p.textContent=msg;modal.append(h,p);
 for(let [label,fn] of buttons){let b=document.createElement('button');b.textContent=label;if(!modal.querySelector('button'))b.className='primary';b.onclick=()=>{modal.close();if(fn)fn()};modal.append(b)}
 if(!modal.open)modal.showModal()
}
function again(hard){s=initial();s.hard=hard;stack=[];flash=-1;render();window.scrollTo(0,0)}
function change(i){
 if(modal.open)return;
 let prev=JSON.parse(JSON.stringify(s));if(act(s,i)){window.orbitTrack?.('week',s.day);stack.push(prev);flash=choices(s)[i][4];since=performance.now();render()}
}
function finish(){
 let won=s.status==='win',k=s.hard?'hard':'normal';
 let title=won?'Катер у причала':s.status==='empty'?'Башня опустела':'Сигнал потерян';
 let msg=won?'Спасено жителей — '+s.p+'. На рассвете катер забрал вашу команду.\n\nРекорд в этом режиме — '+stats[k]+'.':s.status==='silent'?'Катер прошёл мимо. Передано сигналов — '+s.sig+' из 6. В следующей партии выходи на связь чаще.':'В убежище никого не осталось. Сначала наладь питание и обогрев.';
 menu(title,msg,[['Ещё раз',()=>again(s.hard)],[s.hard?'Обычный режим':'Суровый режим',()=>again(!s.hard)],['К играм',()=>location.assign('../games/')]])
}
function endDay(){
 let before=s.day;night(s);window.orbitTrack?.('week',before,['win','live'].includes(s.status)?'pass':'fail',s.status);stack=[];flash=-1;
 if(s.status==='win'){let k=s.hard?'hard':'normal';stats[k]=Math.max(s.p,stats[k]||0);best=Math.max(s.p,best)}
 render();window.scrollTo({top:0,behavior:'smooth'});if(s.status!=='live')finish()
}
function render(){
 $('day').textContent='День '+s.day+' / 7';$('weather').textContent=weather[s.day-1]+(s.hard?' · Суровый':'');
 $('entry').textContent=logbook[s.day-1];$('best').textContent='Прогресс сохраняется на устройстве'+(best?' · Рекорд спасения — '+best:'');
 $('stock').innerHTML=[['Люди',s.p],['Еда',s.food],['Энергия',s.e],['Детали',s.m]].map(([label,v])=>'<div><small>'+label+'</small><strong>'+v+'</strong></div>').join('');
 $('signal').textContent=s.sig+' / 6';$('bars').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<s.sig?'on':'')+'"></i>').join('');
 $('count').textContent='Действия · '+(2-s.used.length)+'/2';$('jobs').replaceChildren();
 choices(s).forEach(([room,name,cost,blocked],i)=>{
  if(i===6&&blocked)return;
  let b=document.createElement('button'),done=s.used.includes(i),built=(i===4&&s.garden)||(i===5&&s.motor);
  b.disabled=done||blocked||s.used.length===2||s.status!=='live';
  if(i===0&&s.sig>=6)cost='Связь установлена';
  if(built)cost='Работает · +1 '+(i===4?'еды':'энергии')+' в сутки';
  b.innerHTML='<i>'+['⌁','♧','ϟ','⚙','♨','✣','♙'][i]+'</i><span><b>'+name+'</b><small>'+cost+'</small></span><em>'+(done||built?'✓':blocked?'−':'+')+'</em>';
  b.title=room;b.onclick=()=>change(i);$('jobs').append(b)
 });
 let n=forecast(s);
 $('undo').disabled=!stack.length||s.status!=='live';$('note').textContent=s.note||'Выбери два разных действия, затем заверши день.';
 $('cost').className='night'+(n.food<0||n.energy<0?' danger':'');
 $('cost').textContent='За ночь −'+n.f+' еды, −'+n.e+' энергии. '+(n.food<0||n.energy<0?'Потеря жителей — '+(Number(n.food<0)+Number(n.energy<0))+'.':'Останется '+n.food+' еды и '+n.energy+' энергии.');
 $('sleep').textContent=s.day===7?'Встретить рассвет →':'Пережить ночь →';saveGame()
}
$('undo').onclick=()=>{if(stack.length){s=stack.pop();flash=-1;render()}};
$('sleep').onclick=()=>{
 if(s.status!=='live')return finish();let n=forecast(s),warn=[];
 if(s.used.length<2)warn.push('Неиспользованные действия сгорят.');
 if(n.food<0||n.energy<0)warn.push('Убежище потеряет жителей из-за нехватки припасов.');
 if(s.sig+7-s.day===5&&!s.used.includes(0)&&s.e>0)warn.push('Времени на шесть сигналов не хватит. Измени план смены или начни заново.');
 if(warn.length)menu('Завершить день?',warn.join(' '),[['Вернуться'],['Завершить',endDay]]);else endDay()
};
$('info').onclick=()=>menu('Семь ночей до спасения','Передай 6 сигналов за 7 дней и сохрани хотя бы одного жителя. Чем больше людей сядет на катер, тем лучше.\n\nВ день есть два разных действия. Ночью двоим нужна одна порция еды, а башне — одна единица энергии, в шторм — три. За каждый вид недостающих запасов уходит один человек.\n\nПолив и ветряк дают по единице запаса перед каждой ночью и усиливают сбор. В дни 3, 4 и 6 можно спасти по человеку. В суровом режиме каждую ночь нужно на одну порцию больше, а в чётные дни ещё и дополнительная энергия.',[['Понятно']]);
$('reset').onclick=()=>menu('Начать заново?','Текущая партия заменится новой. Рекорды сохранятся. В суровом режиме расход припасов выше.',[['Отмена'],['Обычный',()=>again(false)],['Суровый',()=>again(true)]]);
modal.oncancel=e=>{if(s.status!=='live')e.preventDefault()};
render();city($('city'),()=>({...s,weather:weather[s.day-1]==='Шторм'?1:0,people:s.p,flash,since}));if(s.status!=='live')finish()
