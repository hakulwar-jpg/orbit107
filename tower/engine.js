'use strict';
const weather=['Штиль','Шторм','Туман','Ясно','Шторм','Ясно','Шторм'];
const logbook=['Вода добралась до десятого этажа. На крыше уцелела антенна. Чтобы нас нашли, передай шесть сигналов за семь дней.','Ветер раскачивает мачту. На обогрев ночью уйдут ещё две единицы энергии.','Из тумана доносятся голоса. У причала можно принять ещё одного человека.','Солнце вышло из-за облаков. Генератор даёт на две единицы больше. На причале ждёт человек с пайком.','Заливает машинный зал. Проверь запасы до темноты.','Вдали появился прожектор. На причале ждут люди. Возможно, это последний шанс взять их с собой.','Спасательный катер пройдёт на рассвете. Переживи эту ночь и проверь силу сигнала.'];
function initial(){return {day:1,p:4,food:6,e:6,m:3,sig:0,garden:false,motor:false,used:[],status:'live',note:'',hard:false}}
function forecast(s){
 let f=Math.ceil(s.p/2)+(s.hard?1:0),e=(weather[s.day-1]==='Шторм'?3:1)+(s.hard&&s.day%2===0?1:0);
 return {f,e,food:s.food+Number(s.garden)-f,energy:s.e+Number(s.motor)-e}
}
function choices(s){
 let plant=(s.garden?5:4),fuel=(s.motor?5:4)+([4,6].includes(s.day)?2:0);
 return [
 ['Радиорубка','Передать сигнал','−1 энергия · +1 сигнал',s.e<1||s.sig>=6,0],
 ['Теплица','Собрать урожай','+'+plant+' еды',false,1],
 ['Машинный зал','Запустить генератор','+'+fuel+' энергии',false,2],
 ['Причал','Разобрать обломки','+3 детали',false,3],
 ['Теплица','Собрать полив','−3 детали · +1 еды в сутки',s.m<3||s.garden,1],
 ['Машинный зал','Собрать ветряк','−3 детали · +1 энергии в сутки',s.m<3||s.motor,2],
 ['Причал','Спасти человека',s.day===4?'+1 житель · с собой 3 еды':'+1 житель · нужны припасы',![3,4,6].includes(s.day),3]
 ]}
function act(s,i){
 if(s.status!=='live'||s.used.length>=2||s.used.includes(i)||choices(s)[i][3])return false;
 s.used.push(i);let a=choices(s)[i];s.note=a[0]+' · '+a[2];
 switch(i){
 case 0:s.e--;s.sig++;break;
 case 1:s.food+=s.garden?5:4;break;
 case 2:s.e+=(s.motor?5:4)+([4,6].includes(s.day)?2:0);break;
 case 3:s.m+=3;break;
 case 4:s.m-=3;s.garden=true;break;
 case 5:s.m-=3;s.motor=true;break;
 case 6:s.p++;if(s.day===4)s.food+=3;break;
 }return true
}
function night(s){
 if(s.status!=='live')return;
 let n=forecast(s),lost=Number(n.food<0)+Number(n.energy<0);
 s.food=Math.max(0,n.food);s.e=Math.max(0,n.energy);s.p=Math.max(0,s.p-lost);
 s.note=lost?'Не хватило припасов. Потеряно жителей — '+lost+'.':'Ночь прошла без потерь.';
 if(!s.p)s.status='empty';
 else if(s.day===7)s.status=s.sig>=6?'win':'silent';
 else{s.day++;s.used=[]}
}
if(typeof module!=='undefined')module.exports={choices,initial,act,night,forecast};

