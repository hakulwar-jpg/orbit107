'use strict';
const crew=[
 ['Нина · агроном','Семена я сберегла. Теперь бы найти землю.','+1 еда при сборе'],
 ['Лев · механик','Пока стучит мотор, у нас есть время.','+1 энергия при зарядке'],
 ['Ася · водолаз','У меня внизу целый город. Только выбирай.','+1 деталь при разборе']
];
const floors=['Оранжерея','Турбина','Площадка'];
const endings={lost:'Вода поднялась. Последние жильцы покинули башню.',adrift:'На плоту. Туман скрыл город, но у вас остался компас.',boat:'Катер нашёл ваш сигнал. Экипаж поднимает людей на борт.',sky:'Воздушный мост. С крыши взлетает последний вертолёт. Вся команда спасена.'};
function begin(seed,rules){
 return {seed,rules,day:1,p:6,food:8,e:6,m:2,sig:0,floor:0,used:[],status:'live',note:'Подготовь запасы и передай 15 сигналов за 30 дней.'}
}
function dawn(s){
 let r=(Math.imul(s.seed^Math.imul(s.day,0x45d9f3b),2654435761)>>>0);r=(r^(r>>>16))>>>0;
 let storm=s.day>1&&(r%5===0||s.day%7===0),i=(r>>>8)%3;
 return {storm,i,event:s.rules[(r>>>12)%s.rules.length],food:Math.ceil(s.p/2)-(s.floor>=1?1:0),e:2+(storm?2:0)-(s.floor>=2?1:0)}
}
function actions(s){
 const {i,event:v}=dawn(s),cost=5+s.floor*2;
 return [
 ['Передать сигнал',{e:-2,sig:1},s.sig>=15],
 ['Собрать урожай',{food:4+(i===0?1:0)}],
 ['Зарядить батареи',{e:4+(i===1?1:0)}],
 ['Достать детали',{m:3+(i===2?1:0)}],
 [floors[s.floor]||'Все этажи готовы',{m:-cost,floor:1},s.floor>=3],
 [v.title,{[v.cost]:-v.price,[v.gain]:v.amount}],
 ['Поиск людей',{food:-2,e:-1,p:1},s.p>=6||s.day%3!==0]
 ].map(([label,delta,lock],j)=>({label,delta,ok:s.status==='live'&&!lock&&s.used.length<2&&!s.used.includes(j)&&Object.entries(delta).every(([k,n])=>s[k]+n>=0)}))
}
function take(s,j){
 const a=actions(s)[j];if(!a?.ok)return false;
 for(const [k,n] of Object.entries(a.delta))s[k]+=n;
 s.used.push(j);s.note=a.label+' · готово';return true
}
function rest(s){
 if(s.status!=='live')return;
 const d=dawn(s);let n=0;
 for(const k of ['food','e']){s[k]-=d[k];if(s[k]<0){s[k]=0;n++}}
 s.p=Math.max(0,s.p-n);s.used=[];
 s.note=n?'Ушли из башни за ночь — '+n:'Ночь прошла без потерь.';
 if(!s.p)s.status='lost';
 else if(s.day===30)s.status=s.sig<15?'adrift':s.floor===3&&s.p===6?'sky':'boat';
 else s.day++;
}
if(typeof module!=='undefined')module.exports={begin,dawn,actions,take,rest,endings};
