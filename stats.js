(()=>{
 const slot='orbit107-local-stats-1',query=new URLSearchParams(location.search);
 if(navigator.webdriver||query.has('qa')||location.protocol==='file:')return;
 let source=query.get('src'),last=0,record,step,db=[];
 try{
  db=JSON.parse(localStorage.getItem(slot)||'[]');
  if(!Array.isArray(db))db=[];
  if(source&&['vk','feed','journal','catalog','share','guide','github','press','heapplay'].includes(source))sessionStorage.setItem('orbit-source',source);
  source=sessionStorage.getItem('orbit-source')||'direct'
 }catch{}
 const save=()=>{try{localStorage.setItem(slot,JSON.stringify(db))}catch{}};
 function tick(){
  if(!record)return;
  let now=Date.now();
  if(last&&now-last<=15000)record.ms+=now-last;
  last=document.hidden?0:now;save()
 }
 addEventListener('pagehide',tick);document.addEventListener('visibilitychange',tick);
 setInterval(()=>{if(!document.hidden&&record&&Date.now()-record.touch<60000)tick()},5000);
 window.orbitTrack=(game,n,outcome,ending)=>{
  window.orbitEvent?.(game,n,outcome,ending);
  let now=Date.now();
  if(!record||record.game!==game||now-record.touch>30*60000){
   try{db=JSON.parse(localStorage.getItem(slot)||'[]')}catch{}
   if(!Array.isArray(db))db=[];
   db=db.filter(v=>v.touch>now-35*86400000).slice(-199);
   record={game,source,day:new Date().toLocaleDateString('sv-SE'),touch:now,ms:0,levels:[]};db.push(record);step=null
  }
  tick();record.touch=now;
  if(!step||step.n!==n||step.outcome){step={n,outcome:null};record.levels.push(step)}
  if(outcome)step.outcome=outcome;
  save()
 };
})();
