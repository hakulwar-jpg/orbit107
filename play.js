'use strict';
const el=id=>document.getElementById(id), modal=el('modal'), sky=el('sky'),field=el('field'),g=field.getContext('2d'),bg=sky.getContext('2d'),tau=2*Math.PI;
let W,H,S,cx,cy,tiles=[],moves=0,historyList=[],lit=0,hint=null,paused=false,ysdk,ac,ad=false,ready=false;
let day=null;
let save={scores:{},level:1,sound:true};
try{Object.assign(save,JSON.parse(localStorage.getItem('orbit107-v1')))}catch{}
const persist=()=>{try{localStorage.setItem('orbit107-v1',JSON.stringify(save))}catch{}};
let level=save.level,stage=0;
const key=()=>stage?'d'+day.date+'-'+stage:'l'+level;
function ping(hz){
 if(!save.sound||paused||document.hidden||ad)return;
 try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();
 let o=ac.createOscillator(),v=ac.createGain();o.type='sine';o.frequency.value=hz;v.gain.value=.08;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.36);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+.38)}catch{}
}
function sound(){el('audio').textContent=save.sound?'Звук вкл':'Звук выкл'}
el('audio').onclick=()=>{save.sound=!save.sound;sound();persist();ping(520)};
let playing=false;function stop(){if(playing)ysdk?.features.GameplayAPI?.stop();playing=false}
function start(){if(ready&&!playing&&!modal.open&&!ad&&!paused&&!document.hidden){ysdk?.features.GameplayAPI?.start();playing=true}}
function pause(){stop();ac?.suspend().catch(()=>{})}
document.addEventListener('visibilitychange',()=>document.hidden?pause():start());
function path(c,pts,color,w=0,close=true){
 c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);if(close)c.closePath();
 if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
function haze(c,x,y,r,color){let a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'transparent');dot(c,x,y,r,a)}
function grad(c,x,y,x2,y2,...colors){let a=c.createLinearGradient(x,y,x2,y2);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function resize(){
 W=innerWidth;H=innerHeight;let d=Math.min(devicePixelRatio,2);
 for(let c of [sky,field]){c.width=W*d;c.height=H*d;c.getContext('2d').scale(d,d)}
 let vertical=W<=H, r=tiles.at(-1)?.r||1;
 cx=vertical?W*.5:W*.675;cy=vertical?H*.557:H*.5;
 let top=el('goal').getBoundingClientRect().bottom;
 let space=H*.75;
 if(vertical){let bottom=el('lit').getBoundingClientRect().top;cy=(top+bottom)/2;space=(bottom-top)*.90}
 S=Math.min(W*(vertical?.91:.565)/(Math.sqrt(3)*(2*r+1)),space/(3*r+2.35));
 for(let t of tiles){t.X=cx+S*1.73205*(t.x+t.y/2);t.Y=cy+S*1.5*t.y}
 bg.fillStyle=grad(bg,0,0,W,H,'#050d23','#111c40','#171333');bg.fillRect(0,0,W,H);
 haze(bg,cx,cy,W*.57,'#1f79968c');haze(bg,W*.97,H*.25,H*.62,'#6846a096');
 let rn=rand(432106);
 for(let i=0;i<Math.min(1700,W*H/1300);i++){
 let x=rn()*W,y=rn()*H,k=rn();bg.globalAlpha=.15+rn()*.72;
 dot(bg,x,y,k*1.25,'#efffff');if(k>.973){haze(bg,x,y,10,'#87dfff9c');bg.fillRect(x-4,y-.4,8,.8);bg.fillRect(x-.4,y-4,.8,8)}
 }bg.globalAlpha=1;
 function planet(x,y,r,a,b){
 bg.save();bg.translate(x,y);bg.rotate(-.43);
 haze(bg,0,0,r*1.45,a);dot(bg,0,0,r,grad(bg,-r,0,r,-r,a,b,'#081125'));bg.clip();
 for(let i=0;i<24;i++){bg.fillStyle=i%2?'#ffffff08':'#0805270f';bg.fillRect(-r,(rn()*2-1)*r,2*r,r*rn()*.16)}
 let shade=bg.createRadialGradient(r*.31,-r*.36,r*.48,r*.31,-r*.36,r*1.46);shade.addColorStop(0,'#080e28ee');shade.addColorStop(.95,'#13123955');shade.addColorStop(1,'#eee8ffcc');dot(bg,0,0,r,shade);bg.restore()
 }
 planet(W*1.015,H*.025,Math.min(W,H)*.27,'#ad80f4','#522f87');
 planet(W*.13,H*1.16,Math.min(W,H)*.245,'#5ee6ff','#225899');
 let rad=(r+.56)*1.75*S;
 for(let i=0;i<3;i++){bg.beginPath();bg.ellipse(cx,cy,rad*(1.15+i*.13),rad*(.87+i*.09),-.51,0,tau);bg.strokeStyle='#7ee1f532';bg.lineWidth=1;bg.stroke()}
 planet(cx-rad*1.05,cy+rad*.40,rad*.067,'#ffd9a1','#b86a68');
 render(performance.now())
}
const hex=Array.from({length:6},(_,i)=>[Math.cos(tau*(i-.5)/6)*.95,Math.sin(tau*(i-.5)/6)*.95]);
function draw(t,time){
 let active=t.on,core=!t.r;
 g.save();g.translate(t.X,t.Y);g.scale(S,S);g.lineJoin=g.lineCap='round';
 let rim=active?'#64eac7':'#637fb2';
 path(g,hex.map(([x,y])=>[x,y+.10]),active?'#0c514f':'#101932');
 path(g,hex,active?grad(g,-.6,-.8,.4,.92,'#54cfa7','#207e79','#124956'):grad(g,0,-1,.3,1,'#3b527b','#273959','#1b294a'));
 path(g,hex,rim,.018);
 path(g,[hex[0],hex[1],[.1,.56],[-.3,.3]],'#ffffff0c');
 path(g,[hex[2],hex[3],[-.24,.07],[.1,.56]],'#00062516');
 if(t===hint||(!stage&&level===1&&!active&&moves===0))path(g,hex,'#ffde88',.05+.014*Math.sin(time/240));
 let ang=-t.turn*Math.max(0,1-(time-t.stamp)/170)**2*tau/6;
 g.save();g.rotate(ang||0);
 for(let i=0;i<6;i++)if(t.m>>i&1){
 let line=[[0,0],[.86,0]];
 path(g,line,active?'#0b5b5f':'#132441',.21,false);
 path(g,line,active?'#74ffdc':'#89a5cf',.113,false);
 if(active){path(g,line,'#deffea',.042,false);dot(g,.84*((time/1300+i*.07)%1),0,.044,'white')}
 g.rotate(tau/6)
 }else g.rotate(tau/6);
 g.restore();
 if(core){
 haze(g,0,0,.81,'#fff479');dot(g,0,0,.36,'#774b29');dot(g,0,0,.31,'#ffbb57');dot(g,-.035,-.04,.24,'#fff4a8');
 dot(g,-.09,-.105,.10,'#fff');g.beginPath();g.arc(0,0,.42+.024*Math.sin(time/440),0,tau);g.strokeStyle='#fff7bc';g.lineWidth=.024;g.stroke()
 }else{
 dot(g,0,0,.173,active?'#10645f':'#142343');dot(g,0,0,.116,active?'#dbffd7':'#94afd3');
 if(active){
 for(let j=0;j<6;j++){
 if((t.m>>j&1)||(j+t.r+t.x+7)%3===0)continue;
 let x=.49*Math.cos(j*tau/6),y=.49*Math.sin(j*tau/6),h=.20+.13*((j+5+t.y)%3);
 dot(g,x,y,.095,'#123b4f77');
 path(g,[[x-.106,y],[x,y-h],[x+.106,y],[x,y+.05]],'#095c58');
 path(g,[[x-.106,y],[x,y-h],[x,y+.05]],'#9bed88');
 path(g,[[x,y-h],[x+.106,y],[x,y+.05]],'#38b779')
 }
 }else{for(let j of [-1,1])dot(g,.45*j,.24,.033,'#819bc166')}
 }
 g.restore()
}
function render(time){g.clearRect(0,0,W,H);for(let t of tiles)draw(t,time)}
let last=0;
function frame(time){if(!paused&&!modal.open&&!ad&&time-last>40){render(time);last=time}requestAnimationFrame(frame)}
function update(){
 lit=flood(tiles);
 el('lit').textContent=lit+' / '+tiles.length;el('steps').textContent=moves;
 el('best').textContent=save.scores[key()]||'—';el('undo').disabled=!historyList.length;
 el('level').textContent=stage?day.title+' · '+stage+'/3':'Орбита '+String(level).padStart(2,'0')+' / 48';
 el('goal').textContent=stage?day.brief:level===1?'Нажми на обе тёмные плитки, чтобы провести свет от ядра.':level===2?'Каждое нажатие поворачивает плитку на 60°. Соедини все дорожки с ядром.':'Поворачивай плитки, пока вся планета не засияет. Золотое ядро неподвижно.';
}
function init(restore=false){
 if(modal.open)modal.close();historyList=[];hint=null;moves=0;
 tiles=stage?board(6+(stage-1)*11,day.seed+stage-1,day.shape):board(level);
 tiles.sort((a,b)=>a.r-b.r);
 if(restore&&save.run?.key!==key())save.run=stage?save.daily:save.campaign;
 if(restore&&save.run?.key===key()&&save.run.m.length===tiles.length){
 tiles.forEach((t,i)=>t.m=save.run.m[i]);moves=save.run.moves
 }
 save.level=level;save.stage=stage;save.date=day.date;update();storeRun();resize();start()
}
function storeRun(){save.run=lit===tiles.length?null:{key:key(),moves,m:tiles.map(t=>t.m)};
 if(stage){save.daily=save.run;save.dailyStage=stage;save.dailyDate=day.date}else save.campaign=save.run;
 persist()}
function show(title,msg,buttons,grid=false){
 stop();modal.replaceChildren();
 function add(tag,txt){let e=document.createElement(tag);e.textContent=txt;modal.append(e);return e}
 add('small','Орбита 107');add('h2',title);if(msg)add('p',msg);
 let list=grid?add('div',''):modal;if(grid)list.className='grid';
 buttons.forEach(([label,fn,cls])=>{let b=document.createElement('button');b.textContent=label;b.className=cls||'';b.onclick=fn;list.append(b)});
 if(grid)add('button','Назад').onclick=closeMenu;
 if(!modal.open)modal.showModal()
}
function closeMenu(){modal.close();start()}
modal.oncancel=e=>{e.preventDefault();if(lit!==tiles.length)closeMenu();else win()};
function next(){
 if(stage){stage=(stage+1)%4;if(!stage){save.dailyStage=1;init(true);return}}else level=level%48+1;
 init()
}
function win(){
 let end=stage===3||(!stage&&level===48);
 show(end?'Маршрут завершён!':'Планета ожила!','Ходы — '+moves+' · Рекорд — '+save.scores[key()],
 [[end?'В кампанию':'Дальше →',()=>{if(ad)return;if(!stage&&level%5===0&&level!==lastAd&&ysdk&&!ad){lastAd=level;ad=true;pause();let done=()=>{if(ad){ad=false;next()}};try{ysdk.adv.showFullscreenAdv({callbacks:{onClose:done,onError:done,onOffline:done}})}catch{done()}}else next()},'primary'],['Повторить',()=>{if(!ad)init()}]])
}
let lastAd=0;
function move(t,turn=1){
 if(!ready||!t?.r||ad||paused||modal.open||lit===tiles.length)return;
 let prev=lit;t.m=rot(t.m,(turn+6)%6);t.stamp=performance.now();t.turn=turn;hint=null;
 if(turn===1){historyList.push(t);moves++}else moves--;
 update();storeRun();ping(lit>prev?540:310);
 if(lit===tiles.length){save.scores[key()]=Math.min(save.scores[key()]||Infinity,moves);persist();update();setTimeout(win,480)}
}
field.onpointerdown=e=>{
 if(e.button)return;
 let t=tiles.find(t=>{let x=Math.abs(t.X-e.clientX)/S,y=Math.abs(t.Y-e.clientY)/S;return x<.866&&1.732*y+x<1.732});
 move(t)
};
el('undo').onclick=()=>{if(lit!==tiles.length&&!paused)move(historyList.pop(),-1)};
el('hint').onclick=()=>{
 hint=tiles.find(t=>!t.on&&t.m!==t.base&&t.nb.some(v=>v?.on))||tiles.find(t=>t.m!==t.base);
 if(hint){let n=1;while(n<6&&rot(hint.m,n)!==hint.base)n++;el('goal').textContent='Нажми на выделенную плитку '+n+' '+(n===1?'раз':n===5?'раз':'раза')+'.'}
};
el('reset').onclick=()=>{if(lit!==tiles.length)init()};
el('levels').onclick=()=>{if(lit!==tiles.length)show('Выбери орбиту','',Array.from({length:48},(_,i)=>[i+1,()=>{level=i+1;stage=0;init(true)},!stage&&level===i+1?'primary':save.scores['l'+(i+1)]?'done':'']),true)};
el('today').onclick=()=>{if(lit!==tiles.length)show(day.title,day.post,[[stage?'В кампанию':'В экспедицию',()=>{stage=stage?0:(save.dailyStage||1);init(true)},'primary'],['Назад',closeMenu]])};
async function boot(){
 if(window.YaGames){try{ysdk=await YaGames.init();
 const lang=ysdk.environment.i18n.lang;
 const locales={ru:{title:'Планета на ладони',daily:'✧ Экспедиция дня',levels:'Уровни',undo:'Отменить',hint:'✧ Подсказка'}};
 const chosen=Object.hasOwn(locales,lang)?lang:'ru';
 document.documentElement.lang=chosen;
 const ui=locales[chosen];document.title=ui.title;
 el('today').textContent=ui.daily;for(const id of ['levels','undo','hint'])el(id).textContent=ui[id];
 ysdk.on('game_api_pause',()=>{paused=true;pause()});ysdk.on('game_api_resume',()=>{paused=false;start()})}catch{}}
 if(!day&&location.protocol!=='file:'){try{day=await (await fetch('daily.json',{cache:'no-cache',signal:AbortSignal.timeout(3000)})).json()}catch{}}
 let date=new Date().toISOString().slice(0,10);
 day??={title:'Море света',shape:'Ветви',post:'Пройди три орбиты за минимальное число ходов.',brief:'Зажги все каналы от ядра.',seed:Math.floor(Date.now()/86400000),date};
 if(save.run?.key?.startsWith('l'))save.campaign=save.run;
 if(save.date===day.date)stage=save.stage||0;
 if(save.dailyDate!==day.date){save.daily=null;save.dailyStage=1}
 if(new URLSearchParams(location.search).has('campaign'))stage=0;
 if(new URLSearchParams(location.search).get('daily')==='1'&&!stage)stage=save.dailyStage||1;
 if(location.search&&location.protocol!=='file:')history.replaceState(null,'',location.pathname);
 sound();init(true);document.body.inert=false;window.onresize=resize;requestAnimationFrame(frame);ysdk?.features.LoadingAPI?.ready();ready=true;start()
}
boot();

