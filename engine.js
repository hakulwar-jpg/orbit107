'use strict';
const dirs=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
function rand(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function rot(m,n=1){return (m<<n|m>>(6-n))&63}
function flood(b){
 b.forEach(t=>t.on=false);
 let q=[b[0]];b[0].on=true;
 for(let t of q)t.nb.forEach((v,i)=>{if(v&&!v.on&&(t.m>>i&1)&&(v.m>>(i+3)%6&1)){q.push(v);v.on=true}});
 return q.length
}
function board(level,seed=5761*level+428,shape=''){
 let rng=rand(seed),pick=a=>a[Math.floor(rng()*a.length)],b=[],map=new Map;
 let radius=level<=3?1:level<=14?2:level<=32?3:4;
 for(let x=-radius;x<=radius;x++)for(let y=-radius;y<=radius;y++){
 let r=Math.max(Math.abs(x+y),Math.abs(y),Math.abs(x));
 if(r<=radius)b.push({x,y,r,base:0,turn:0})
 }
 b.sort((a,b)=>a.r-b.r); b.forEach(t=>map.set(t.x+','+t.y,t));
 for(let t of b)t.nb=dirs.map(([x,y])=>map.get((t.x+x)+','+(t.y+y)));
 let q=[b[0]];
 while(q.length<b.length){
 let frontier=q.filter(t=>t.nb.some(v=>v&&!v.base));
 let p=shape==='Луч'?frontier.at(-1):shape==='Кольцо'?frontier[0]:pick(frontier);
 let n=pick(p.nb.filter(v=>v&&!v.base)),i=p.nb.indexOf(n);
 p.base|=1<<i;n.base|=1<<((i+3)%6);q.push(n)
 }
 for(let t of b){
 t.m=t.base;
 if(t.r&&rng()<Math.min(.92,.26+level*.066))t.m=rot(t.base,1+Math.floor(rng()*Math.min(5,level)))
 }
 if(level===1){
 b.forEach(t=>t.m=t.base);
 b.filter(t=>(t.base&(t.base-1))===0).slice(-2).forEach(t=>t.m=rot(t.base,5))
 }
 if(flood(b)===b.length){let t=b.find(t=>t.r&&t.base!==63);t.m=rot(t.base);flood(b)}
 return b
}
if(typeof module!=='undefined')module.exports={board,rot,flood};
