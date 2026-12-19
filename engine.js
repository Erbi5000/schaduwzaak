const ENG=(()=>{
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function shuf(a,R){for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const LV={
 makkelijk:{N:4,rooms:[4,5],types:{row:3,col:3,room:4,on:3,next:2,nroom:1}},
 gemiddeld:{N:5,rooms:[5,6],types:{room:3,on:3,next:3,nroom:3,left:2,above:2,col:1,row:1,same:0}},
 moeilijk:{N:6,rooms:[6,7],types:{room:1,on:2,next:4,nroom:4,left:3,above:3,diag:4}}
};
function makeRooms(N,K,R){
 for(let t=0;t<200;t++){
  const room=new Array(N*N).fill(-1);const seeds=shuf([...Array(N*N).keys()],R).slice(0,K);
  seeds.forEach((s,k)=>room[s]=k);let left=N*N-K,guard=0;
  while(left>0&&guard++<10000){const i=Math.floor(R()*N*N);if(room[i]>=0)continue;const r=Math.floor(i/N),c=i%N;
   const nb=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&room[a*N+b]>=0);
   if(nb.length){const [a,b]=nb[Math.floor(R()*nb.length)];room[i]=room[a*N+b];left--}}
  const sz=new Array(K).fill(0);room.forEach(x=>sz[x]++);
  if(sz.every(x=>x>=2&&x<=N+2))return room}
 return null}
function nbrs(N,i){const r=Math.floor(i/N),c=i%N;return [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>a*N+b)}
function unaryOk(cl,i,P){const N=P.N,r=Math.floor(i/N),c=i%N;
 switch(cl.t){case'row':return r===cl.v;case'col':return c===cl.v;case'room':return P.room[i]===cl.v;case'nroom':return P.room[i]!==cl.v;
 case'on':return P.feat[i]===cl.f;case'next':return nbrs(N,i).some(j=>P.feat[j]===cl.f)}return true}
function binOk(cl,a,b,P){const N=P.N,ra=Math.floor(a/N),ca=a%N,rb=Math.floor(b/N),cb=b%N;
 switch(cl.t){case'left':return ca<cb;case'above':return ra<rb;case'same':return P.room[a]===P.room[b];case'diag':return Math.abs(ra-rb)===1&&Math.abs(ca-cb)===1}return true}
const UN=['row','col','room','nroom','on','next'];
function solve(P,clues,limit=2,murder=true){
 const N=P.N,np=N;const cand=[];
 for(let p=0;p<np;p++){cand[p]=[];for(let i=0;i<N*N;i++){if(P.block[i])continue;if(clues.every(cl=>cl.p!==p||!UN.includes(cl.t)||unaryOk(cl,i,P)))cand[p].push(i)}}
 const order=[...Array(np).keys()].sort((a,b)=>cand[a].length-cand[b].length);
 const bins=clues.filter(cl=>!UN.includes(cl.t));const pos=new Array(np).fill(-1);const ur=new Array(N).fill(0),uc=new Array(N).fill(0);const rm=new Array(P.K||N*N).fill(0);
 let count=0,first=null;const V=np-1;
 function rec(k){if(count>=limit)return;
  if(k===np){
   if(murder){const vr=P.room[pos[V]];let n=0;for(let p=0;p<np-1;p++)if(P.room[pos[p]]===vr)n++;
   if(n!==1)return}count++;if(!first)first=pos.slice();return}
  const p=order[k];
  for(const i of cand[p]){const r=Math.floor(i/N),c=i%N;if(ur[r]||uc[c])continue;const sus=p!==V;if(murder&&sus&&rm[P.room[i]])continue;
   pos[p]=i;let ok=true;
   for(const cl of bins){const a=pos[cl.p],b=pos[cl.q];if(a>=0&&b>=0&&(cl.p===p||cl.q===p)&&!binOk(cl,a,b,P)){ok=false;break}}
   if(ok){ur[r]=uc[c]=1;if(sus)rm[P.room[i]]++;rec(k+1);if(sus)rm[P.room[i]]--;ur[r]=uc[c]=0}pos[p]=-1;if(count>=limit)return}}
 rec(0);return {count,first}}

// Menselijke oplossing: alleen logische stappen, geen gokken. Geeft true als iedereen zo een vaste plek krijgt.
function deduce(P,clues,target){
 const N=P.N,np=N,V=np-1;const D=[];
 for(let p=0;p<np;p++){D[p]=[];for(let i=0;i<N*N;i++){if(P.block[i])continue;if(clues.every(cl=>cl.p!==p||!UN.includes(cl.t)||unaryOk(cl,i,P)))D[p].push(i)}}
 const bins=clues.filter(cl=>!UN.includes(cl.t));const R_=i=>Math.floor(i/N),C_=i=>i%N;
 let changed=true,guard=0;
 while(changed&&guard++<200){changed=false;
  if(D.some(d=>!d.length))return false;
  const set=(p,nd)=>{if(nd.length!==D[p].length){D[p]=nd;changed=true}};
  for(let p=0;p<np;p++)if(D[p].length===1){const i=D[p][0];
   for(let q=0;q<np;q++)if(q!==p)set(q,D[q].filter(j=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&!(p!==V&&q!==V&&P.room[j]===P.room[i])))}
  for(let r=0;r<N;r++){const who=[];for(let p=0;p<np;p++)if(D[p].some(i=>R_(i)===r))who.push(p);if(who.length===1)set(who[0],D[who[0]].filter(i=>R_(i)===r))}
  for(let c=0;c<N;c++){const who=[];for(let p=0;p<np;p++)if(D[p].some(i=>C_(i)===c))who.push(p);if(who.length===1)set(who[0],D[who[0]].filter(i=>C_(i)===c))}
  for(const cl of bins){const a=cl.p,b=cl.q;
   set(a,D[a].filter(i=>D[b].some(j=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&binOk(cl,i,j,P))));
   set(b,D[b].filter(j=>D[a].some(i=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&binOk(cl,i,j,P))))}
 }
 if(!D.every(d=>d.length===1))return false;
 return !target||D.every((d,p)=>d[0]===target[p])}

// Volgende logische stap voor een hint: wie krijgt als eerste een vaste plek, gegeven wat (goed) op het bord staat.
function explain(P,clues,fixed){
 const N=P.N,np=N,V=np-1;const D=[];const R_=i=>Math.floor(i/N),C_=i=>i%N;
 for(let p=0;p<np;p++){if(fixed[p]>=0){D[p]=[fixed[p]];continue}D[p]=[];for(let i=0;i<N*N;i++){if(P.block[i])continue;if(clues.every(cl=>cl.p!==p||!UN.includes(cl.t)||unaryOk(cl,i,P)))D[p].push(i)}}
 // eenvoudig: wat valt direct af door geplaatste personen
 const simple=D.map((d,p)=>fixed[p]>=0?d:d.filter(i=>fixed.every((f,q)=>f<0||q===p||(R_(f)!==R_(i)&&C_(f)!==C_(i)&&!(p!==V&&q!==V&&P.room[f]===P.room[i])))));
 const at=D.map((d,p)=>fixed[p]>=0?-1:null);
 const bins=clues.filter(cl=>!UN.includes(cl.t));let changed=true,it=0;
 while(changed&&it<200){changed=false;it++;
  const set=(p,nd)=>{if(nd.length!==D[p].length){D[p]=nd;changed=true}};
  for(let p=0;p<np;p++)if(D[p].length===1){const i=D[p][0];
   for(let q=0;q<np;q++)if(q!==p)set(q,D[q].filter(j=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&!(p!==V&&q!==V&&P.room[j]===P.room[i])))}
  for(let r=0;r<N;r++){const who=[];for(let p=0;p<np;p++)if(D[p].some(i=>R_(i)===r))who.push(p);if(who.length===1)set(who[0],D[who[0]].filter(i=>R_(i)===r))}
  for(let c=0;c<N;c++){const who=[];for(let p=0;p<np;p++)if(D[p].some(i=>C_(i)===c))who.push(p);if(who.length===1)set(who[0],D[who[0]].filter(i=>C_(i)===c))}
  for(const cl of bins){const a=cl.p,b=cl.q;
   set(a,D[a].filter(i=>D[b].some(j=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&binOk(cl,i,j,P))));
   set(b,D[b].filter(j=>D[a].some(i=>R_(j)!==R_(i)&&C_(j)!==C_(i)&&binOk(cl,i,j,P))))}
  for(let p=0;p<np;p++)if(at[p]==null&&D[p].length===1)at[p]=it}
 let best=-1;for(let p=0;p<np;p++){if(at[p]==null||at[p]<0)continue;if(best<0||at[p]<at[best]||(at[p]===at[best]&&simple[p].length<simple[best].length))best=p}
 if(best<0)return null;
 return {p:best,cell:D[best][0],cand:simple[best]}}
function generate(level,theme,seed){
 const L=LV[level],N=L.N,R=rng(seed);const F=theme.feats;const fk=Object.keys(F);
 const stand=fk.filter(k=>!F[k].block),blk=fk.filter(k=>F[k].block);
 for(let attempt=0;attempt<300;attempt++){
  const K=L.rooms[0]+Math.floor(R()*(L.rooms[1]-L.rooms[0]+1));const room=makeRooms(N,K,R);if(!room)continue;
  const cols=shuf([...Array(N).keys()],R);const cells=cols.map((c,r)=>r*N+c);shuf(cells,R);
  const pos=cells;const V=N-1;
  const vr=room[pos[V]];const same=pos.slice(0,V).filter(i=>room[i]===vr);if(same.length!==1)continue;
  if(new Set(pos.slice(0,V).map(i=>room[i])).size!==V)continue;
  const feat=new Array(N*N).fill(null),block=new Array(N*N).fill(false);
  for(let i=0;i<N*N;i++){const isP=pos.includes(i);
   if(isP){if(R()<.55)feat[i]=stand[Math.floor(R()*stand.length)]}
   else if(R()<.5){const b=R()<.55;const k=b?blk[Math.floor(R()*blk.length)]:stand[Math.floor(R()*stand.length)];feat[i]=k;block[i]=!!F[k].block}}
  const P={N,room,feat,block,K};
  // clue pool
  const pool=[];const W=L.types;
  for(let p=0;p<N;p++){const i=pos[p],r=Math.floor(i/N),c=i%N;
   if(W.row)pool.push({t:'row',p,v:r});if(W.col)pool.push({t:'col',p,v:c});if(W.room)pool.push({t:'room',p,v:room[i]});
   if(W.on&&feat[i])pool.push({t:'on',p,f:feat[i]});
   if(W.next){const fs=new Set(nbrs(N,i).map(j=>feat[j]).filter(Boolean));fs.forEach(f=>pool.push({t:'next',p,f}))}
   if(W.nroom)for(let k=0;k<K;k++)if(k!==room[i])pool.push({t:'nroom',p,v:k});
   for(let q=0;q<N;q++){if(q===p)continue;const j=pos[q],rq=Math.floor(j/N),cq=j%N;
    if(W.left&&c<cq)pool.push({t:'left',p,q});if(W.above&&r<rq)pool.push({t:'above',p,q});
    if(W.same&&p<q&&room[i]===room[j]&&(p!==V&&q!==V))pool.push({t:'same',p,q});
    if(W.diag&&p<q&&Math.abs(r-rq)===1&&Math.abs(c-cq)===1)pool.push({t:'diag',p,q})}}
  const wpool=pool.map(cl=>({cl,k:-Math.log(R())/(W[cl.t]||.1)})).sort((a,b)=>a.k-b.k).map(x=>x.cl);
  let clues=[];let ok=false;
  for(const cl of wpool){clues.push(cl);if(clues.length>=N-1&&deduce(P,clues,pos)){ok=true;break}}
  if(!ok)continue;
  for(const cl of shuf(clues.slice(),R)){const t=clues.filter(x=>x!==cl);if(deduce(P,t,pos))clues=t}
  // each suspect at least one clue
  for(let p=0;p<V;p++)if(!clues.some(cl=>cl.p===p||cl.q===p)){const opts=pool.filter(cl=>cl.p===p&&['room','next','on','nroom'].includes(cl.t));if(opts.length)clues.push(opts[Math.floor(R()*opts.length)]);else clues.push({t:'room',p,v:room[pos[p]]})}
  const chk=solve(P,clues);if(!deduce(P,clues,pos)||chk.count!==1||chk.first.join()!==pos.join())continue;
  return {N,room,feat,block,K,pos,clues,murderer:same.length?pos.indexOf(same[0]):-1,seed,level,v:4}}
 return null}
return {generate,solve,deduce,explain,LV}})();
if(typeof module!=='undefined')module.exports=ENG;
