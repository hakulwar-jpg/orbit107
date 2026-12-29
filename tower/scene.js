// Original cutaway illustration, rendered on a low resolution canvas.
function city(canvas,read){
const g=canvas.getContext('2d');canvas.width=640;canvas.height=510;
function paint(time){
let seed=674,rnd=()=>((seed=seed*16807%2147483647)/2147483647);
let s=read(),t=time*.001,storm=s.weather===1,day=s.day||1,lit=s.e>0,finished=s.status==='win'
let col='#101b31',gold='#ffd590',ink='#111e31',cyan='#93ede3';
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function grad(top,end,colors){let a=g.createLinearGradient(0,top,0,end);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function line(x,y,a,b,c,l=1){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
function light(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');disk(x,y,r,a)}
let sky=storm?['#16243f','#576382','#92b6b9']:day%2?['#112543','#775282','#fb9676','#fbc78a']:['#102544','#344c87','#9b86ba','#e79a89'];
rect(0,0,640,365,grad(0,352,sky));
for(let i=0;i<120;i++)rect(640*rnd(),155*rnd(),1.4,1.4,'#ffeaca88');
light(469,121,158,'#ffc5869c');disk(469,121,57,grad(64,178,storm?['#e1e9fa','#d3cddd']:['#fff8cc','#ffba7d']));
for(let i=0;i<40;i++){let x=rnd()*810-123,y=40+rnd()*170;rect(x,y,rnd()*90+15,rnd()*4+1,'#e6b3be30');rect(x+15,y+4,rnd()*140,1,'#ffd7bc46')}
for(let layer=0;layer<3;layer++){
let base=['#78567a','#4e4767','#263950'][layer];for(let x=-15;x<655;){
 let w=15+Math.floor(rnd()*48),h=47+Math.floor(rnd()*134)-18*layer,y=365-h;
 rect(x,y,w,h,base);rect(x,y,4,h,'#ffc49624');rect(x+5,y-7,w*.44,8,base);if(rnd()<.42)rect(x+11,y-35,2,37,base);
 for(let yy=y+10;yy<365;yy+=10)for(let xx=x+6;xx<x+w-4;xx+=8){let v=rnd();if(v>.2)rect(xx,yy,4,5,v>.945?'#ffcd89a6':'#0a1c372f')}
 x+=w+3+rnd()*25}
 rect(0,246,640,120,grad(246,366,['#938ab000','#97749045']))
}
for(let j of [84,544]){
 rect(j,173,4,151,'#242b48');line(j-15,240,j+1,174,col,2);line(j+1,174,j+15,240,col,2);
 for(let i=0;i<3;i++){rect(j-22,193+17*i,46,3,col);rect(j+18,195+i*17,2,5,col)}
}
for(let n=0;n<3;n++){g.strokeStyle='#201f38';g.lineWidth=1.6;g.beginPath();g.moveTo(-50,123+n*8);g.quadraticCurveTo(45,241+n*16,100,196+n*17);g.quadraticCurveTo(154,260+n*10,232,155+n*4);g.stroke()}
let water=432-day*3;
rect(0,water-35,640,556-water,grad(water-35,510,['#966b80','#385275','#102c46','#0a1e35']));
for(let i=0;i<380;i++){let x=rnd()*640,y=water-34+rnd()*174;rect(x+4*Math.sin(t*1.6+i),y,rnd()*44+3,rnd()*2,Math.abs(x-462)<60?'#ffbf8888':'#8cb5c146')}
for(let i=0;i<6;i++){let x=(i*22+47+t*5)%680-30,y=108+Math.sin(i*12+t*.9)*16+i*4,k=Math.cos(t*4+i)*3;line(x-6,y-2+k,x,y+1,col,1.7);line(x,y+1,x+6,y-2+k,col,1.7)}
// Roof, antenna and parapet
rect(179,144,270,water-144,ink);rect(436,144,36,water-144,'#16263d');
for(let h=160;h<water-8;h+=22){rect(451,h,12,15,'#0a182e');rect(452,h+2,9,3,'#33435c')}
rect(179,137,295,9,col);rect(173,134,303,4,'#995665');rect(197,110,66,25,'#263650');rect(194,106,72,5,'#13223c');rect(209,116,29,18,ink);
for(let i=0;i<3;i++)rect(213,118+i*5,17,2,'#445166')
rect(409,105,19,29,ink);rect(407,101,23,5,'#47516b');
for(let i=0;i<6;i++)disk(418+Math.sin(i*.65+t)*i*3,98-i*8-((t*4)%7),4+i*1.5,'#26344a39');
for(let i=0;i<=7;i++){rect(275+i*17,119,2,16,ink)}rect(275,118,121,2,ink);
for(let x=282;x<380;x+=30){line(x,133,x+14,114,col,2);rect(x+11,113,24,7,'#17324d');rect(x+11,113,24,2,'#68abbb')}
let m=322;line(m,30,m-20,133,ink,3);line(m,30,m+20,133,ink,3);rect(m-1,18,3,111,ink);
for(let i=0;i<7;i++){let y=35+i*14,a=i*2.7+1;line(m-a,y,m+a+2,y+14,col,2);line(m+a,y,m-a-2,y+14,col,2)}
rect(301,49,43,3,col);rect(307,60,31,2,col);
let wave=t%2;
for(let side of [-1,1])for(let i=1;i<=1+Math.min(s.sig,5);i++){g.beginPath();let a=side>0?0:Math.PI;g.arc(m,25,11+10*(i+wave),a-.66,a+.66);g.strokeStyle='rgba(167,255,235,'+Math.max(0,.82-i*.08-wave*.28)+')';g.lineWidth=2;g.stroke()}
light(m,22,18,'#ff4536');disk(m,22,3,Math.sin(t*5)>0?'#fffad3':'#fa5c4d');
function person(x,y,c,face=1){
 let bob=Math.round(Math.sin(x+t*2));x=Math.round(x);rect(x-5,y-12,4,12,ink);rect(x+2,y-12,4,12,ink);rect(x-6,y-25+bob,13,16,c);rect(x-8,y-22+bob,4,11,'#253855');rect(x+5,y-22+bob,4,10,ink);rect(x-5,y-34+bob,11,10,'#ffc79d');rect(x-6,y-36+bob,13,5,ink);rect(x-2+face*5,y-30+bob,2,2,ink);rect(x-6,y-25+bob,13,2,gold)
}
let levels=['Радиорубка','Теплица','Машинный зал','Жилая палуба'];
for(let i=0;i<4;i++){
 let y=148+i*66,b=y+56,ok=i===0?s.sig>0:i===1?s.garden:i===2?s.motor:true;
 let hue=['#5eabc1','#8fb476','#f7a056','#ffbc76'][i];
 rect(188,y,252,60,grad(y,b,[ink,lit?hue:'#46536a']));rect(191,y+3,245,4,'#314055');
 for(let xx=197;xx<436;xx+=48){rect(xx,y+9,36,35,'#253449');rect(xx+3,y+11,30,30,grad(y+11,y+42,['#284563','#bb7882']));rect(xx+17,y+10,2,32,ink);rect(xx,y+25,35,3,ink)}
 rect(188,b,252,6,'#09162c');rect(189,b,251,2,hue);
 rect(299,y+4,2,9,ink);rect(290,y+13,20,3,col);if(lit){rect(293,y+16,14,2,'#fff4af');light(300,y+22,50,'#ffde9588')}
 if(i===0){
 for(let j=0;j<3;j++){rect(200+j*20,b-33,19,17,ink);rect(202+j*20,b-31,15,12,'#276679');for(let k=0;k<4;k++)rect(204+j*20+k*3,b-23-k,2,k+1,cyan)}
 rect(197,b-16,70,4,col);rect(201,b-12,4,12,col);rect(259,b-12,4,12,col);
 rect(359,b-35,39,35,'#192841');for(let j=0;j<4;j++){rect(364,b-31+j*7,29,4,'#495470');rect(367,b-30+j*7,4,2,j<s.sig?cyan:'#f57558')}
 }
 if(i===1){for(let j=0;j<8;j++){let x=j<4?204+j*19:269+j*18;rect(x,b-10,15,10,'#863e32');for(let k=-1;k<=1;k++){line(x+7,b-9,x+7+k*5,b-21-j%3*3,'#234134',2);disk(x+7+k*5,b-21-j%3*3,ok?7:4,k===0?'#b6d665':'#347552')}}}
 if(i===2){for(let j of [206,357]){rect(j,b-29,48,29,col);rect(j+3,b-26,42,18,'#784738');disk(j+15,b-16,10,ink);disk(j+15,b-16,6,ok?cyan:'#ffa45d');line(j+15,b-16,j+15+5*Math.sin(t*5),b-16+5*Math.cos(t*5),ink,2);for(let n=0;n<4;n++)rect(j+30+n*3,b-24,2,14,col);rect(j+4,b-43,6,14,col)}}
 if(i===3){for(let j of [198,361]){rect(j,b-36,4,36,col);rect(j+52,b-36,4,36,col);for(let k of [0,19]){rect(j,b-8-k,54,4,col);rect(j+3,b-14-k,47,6,'#b35948');rect(j+4,b-17-k,12,6,'#ffdfa8')}}}
 person(300+19*Math.sin(t*.65+i*4),b,['#e2af45','#246457','#bd553a','#784654'][i]);if(s.people>=5+i)person(332,b,'#486772',-1)
 if(s.flash===i&&time-s.since<800){g.strokeStyle=cyan;g.lineWidth=3;g.strokeRect(187,y,254,60)}
}
for(let x of [180,439]){rect(x,140,6,water-140,ink);rect(x,142,2,water-142,'#495264')}
rect(149,water-8,342,10,col);for(let i=0;i<110;i++){let x=160+rnd()*305,y=water+rnd()*50;rect(x+Math.cos(i+t)*6,y,rnd()*36,1.8,i%3?'#5496ab77':'#fdb99166')}
let bx=finished?117:510,by=water+13+Math.sin(t*1.8)*3;
rect(bx,by,66,8,'#121f38');rect(bx+9,by+7,49,5,col);rect(bx+17,by-14,24,14,'#984737');rect(bx+20,by-12,17,6,'#ffe2ac');rect(bx+29,by-29,2,16,ink);disk(bx+30,by-28,2.4,'#ff8667');
for(let i=0;i<(storm?340:60);i++){let a=rnd(),x=(rnd()*640+1280-t*(storm?57:19))%640,y=(rnd()*510+t*(storm?240:58))%510;line(x,y,x-1,y+(storm?8:3),'#d0efff44')}
rect(0,425,640,85,grad(425,510,['#08162c00','#091529d0']))
}
let prev=-100;function loop(t){if(!document.hidden&&t-prev>66){paint(t);prev=t}requestAnimationFrame(loop)}loop(0)
}
