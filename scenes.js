// Sfeerachtergronden (SVG-lagen voor parallax) en deeltjes (canvas)
function pines(y0,n,seed,col,hmin,hmax,w){let s=seed,r=()=>(s=(s*16807)%2147483647)/2147483647,d='';
 for(let i=0;i<n;i++){const x=i*(1600/n)+r()*40-20,h=hmin+r()*(hmax-hmin),bw=w*(0.7+r()*0.6);
  d+=`M${x} ${y0}L${x+bw*.5} ${y0-h*.35}L${x+bw*.25} ${y0-h*.35}L${x+bw*.42} ${y0-h*.62}L${x+bw*.2} ${y0-h*.62}L${x} ${y0-h}L${x-bw*.2} ${y0-h*.62}L${x-bw*.42} ${y0-h*.62}L${x-bw*.25} ${y0-h*.35}L${x-bw*.5} ${y0-h*.35}Z`}
 return `<path d="${d}M0 ${y0}H1600V900H0Z" fill="${col}"/>`}

function castle(){
 // eigen ontwerp: academie op een rots met torens en verlichte ramen
 const T=(x,y,w,h,roof)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/><path d="M${x-6} ${y}L${x+w/2} ${y-roof}L${x+w+6} ${y}Z"/>`;
 let d=`<g fill="#0a1236">`;
 d+=`<path d="M180 900L240 640L330 600L420 560L520 585L640 540L760 575L860 610L930 680L980 900Z" fill="#0a1236"/>`;
 d+=T(300,420,60,200,110)+T(380,360,48,240,120)+T(450,300,70,300,150)+T(540,380,52,220,110)+T(610,440,64,170,90)+T(700,470,44,140,80)+T(760,500,56,120,70);
 d+=`<rect x="300" y="520" width="520" height="90"/><rect x="420" y="470" width="220" height="60"/>`;
 for(let i=0;i<14;i++)d+=`<rect x="${300+i*38}" y="510" width="20" height="14"/>`;
 d+=`</g><g fill="#ffd98a" class="win">`;
 [[316,470],[332,520],[394,420],[400,470],[470,360],[490,400],[476,450],[505,360],[556,440],[560,480],[630,490],[712,520],[778,540],[350,560],[430,560],[520,560],[600,560],[690,560],[760,570]].forEach(([x,y],k)=>d+=`<rect x="${x}" y="${y}" width="7" height="12" rx="3.5" style="animation-delay:${(k*0.7)%5}s"/>`);
 d+=`</g>`;return d}

function ruins(){let d='';const B=[[120,420],[200,520],[260,380],[330,470],[420,330],[480,440],[560,500],[1000,450],[1080,360],[1160,480],[1250,400],[1330,520],[1420,430],[1500,500]];
 B.forEach(([x,y],k)=>{const w=50+(k*37)%50;d+=`<path d="M${x} 900V${y}l${w*.3} ${-(k%3)*14-10}l${w*.25} ${18+(k%2)*10}l${w*.2} -26l${w*.25} 20V900Z"/>`;
  for(let j=0;j<4;j++)for(let i=0;i<3;i++)if((i+j+k)%3)d+=`<rect x="${x+8+i*w/3.6}" y="${y+30+j*40}" width="${w/7}" height="14" fill="#2a0c06"/>`});
 return `<g fill="#1c0906">${d}</g>`}

function sceneSVG(world){
 if(world==='arena')return `<svg class="scn" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
 <linearGradient id="skA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0403"/><stop offset=".45" stop-color="#2c0b06"/><stop offset=".75" stop-color="#7a2a0e"/><stop offset="1" stop-color="#c2561c"/></linearGradient>
 <radialGradient id="snA" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a"/><stop offset=".25" stop-color="#ff7a2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></radialGradient>
 <radialGradient id="smA" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <linearGradient id="fgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a2a" stop-opacity="0"/><stop offset="1" stop-color="#ff4a1a" stop-opacity=".55"/></linearGradient>
 </defs>
 <g class="ly" data-d="0"><rect width="1600" height="900" fill="url(#skA)"/></g>
 <g class="ly" data-d="4"><circle cx="1150" cy="560" r="320" fill="url(#snA)" opacity=".75"/><circle cx="1150" cy="560" r="70" fill="#ffb060" opacity=".85"/></g>
 <g class="ly drift" data-d="8"><ellipse cx="400" cy="300" rx="520" ry="120" fill="url(#smA)"/><ellipse cx="1300" cy="220" rx="480" ry="110" fill="url(#smA)"/></g>
 <g class="ly" data-d="14">${ruins()}</g>
 <g class="ly" data-d="24">${pines(780,26,7,'#120503',160,300,70)}</g>
 <g class="ly" data-d="40">${pines(900,14,3,'#070201',260,420,110)}</g>
 <g class="ly" data-d="10"><rect y="600" width="1600" height="300" fill="url(#fgA)" class="flick"/></g>
 </svg>`;
 return `<svg class="scn" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
 <linearGradient id="skB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02051a"/><stop offset=".55" stop-color="#0b1a4a"/><stop offset=".85" stop-color="#27306e"/><stop offset="1" stop-color="#3b3a7a"/></linearGradient>
 <radialGradient id="mnB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#dfe8ff" stop-opacity=".55"/><stop offset=".3" stop-color="#8fb0ff" stop-opacity=".18"/><stop offset="1" stop-color="#8fb0ff" stop-opacity="0"/></radialGradient>
 <radialGradient id="nbB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5a4ad0" stop-opacity=".35"/><stop offset="1" stop-color="#5a4ad0" stop-opacity="0"/></radialGradient>
 <radialGradient id="nbC" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a8ad0" stop-opacity=".28"/><stop offset="1" stop-color="#2a8ad0" stop-opacity="0"/></radialGradient>
 <linearGradient id="fgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb8ff" stop-opacity="0"/><stop offset="1" stop-color="#9fb8ff" stop-opacity=".22"/></linearGradient>
 </defs>
 <g class="ly" data-d="0"><rect width="1600" height="900" fill="url(#skB)"/><ellipse cx="420" cy="220" rx="520" ry="200" fill="url(#nbB)"/><ellipse cx="1000" cy="320" rx="600" ry="180" fill="url(#nbC)"/></g>
 <g class="ly" data-d="4"><circle cx="1240" cy="200" r="300" fill="url(#mnB)"/><circle cx="1240" cy="200" r="72" fill="#eef3ff"/><circle cx="1218" cy="186" r="12" fill="#d6def4"/><circle cx="1262" cy="222" r="8" fill="#d6def4"/><circle cx="1250" cy="176" r="5" fill="#d6def4"/></g>
 <g class="ly" data-d="10"><path d="M0 700L180 560L330 640L520 520L700 620L880 540L1080 640L1260 560L1440 640L1600 580V900H0Z" fill="#101a46"/></g>
 <g class="ly" data-d="14"><ellipse cx="560" cy="560" rx="560" ry="230" fill="url(#mnB)" opacity=".9"/></g><g class="ly" data-d="18">${castle()}</g>
 <g class="ly birds" data-d="22"><path class="bird" d="M0 0q12-10 24 0q12-10 24 0q-12-4-24 4q-12-8-24-4z" fill="#050818"/><path class="bird b2" d="M0 0q9-8 18 0q9-8 18 0q-9-3-18 3q-9-6-18-3z" fill="#050818"/></g>
 <g class="ly" data-d="30">${pines(820,22,11,'#070c26',150,280,70)}</g>
 <g class="ly" data-d="46">${pines(910,12,5,'#03061a',260,400,110)}</g>
 <g class="ly drift" data-d="12"><rect y="640" width="1600" height="260" fill="url(#fgB)"/></g>
 </svg>`}

// Deeltjes
const FX=(()=>{let cv,cx,W,H,parts=[],world='academie',run=false,burst=[],last=0,dpr=1,shoot=null;
 function init(c){cv=c;try{cx=c.getContext('2d')}catch(e){}if(!cx){run=false;return}resize();addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&run)requestAnimationFrame(loop)})}
 function resize(){dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);seed()}
 function inA(x,y){return W>H?x<W*.5+(H-y)*.16-H*.08:y<H*.5+(W*.5-x)*.16}
 function seed(){parts=[];const small=W<700,hub=world==='hub';
  if(world==='arena'||hub){for(let i=0;i<(small?45:80)*(hub?.6:1);i++)parts.push(ember(true))}
  if(world!=='arena'){for(let i=0;i<(small?90:160)*(hub?.6:1);i++){const p={t:'s',x:Math.random()*W,y:Math.random()*H*(hub?1:.75),r:Math.random()*1.3+.3,p:Math.random()*6.28,v:.5+Math.random()*1.5};if(!hub||inA(p.x,p.y))parts.push(p)}
   for(let i=0;i<(small?18:34);i++)parts.push(mote(true))}}
 function ember(init){let x,y,k=0;do{x=Math.random()*W;y=init?Math.random()*H:H+10;k++}while(world==='hub'&&inA(x,Math.min(y,H-1))&&k<40);
  return {t:'e',x,y,r:Math.random()*2.2+.6,vy:-(.35+Math.random()*1.1),ph:Math.random()*6.28,life:1,hue:15+Math.random()*30}}
 function mote(init){let x,y,k=0;do{x=Math.random()*W;y=init?Math.random()*H:H+10;k++}while(world==='hub'&&!inA(x,Math.min(y,H-1))&&k<40);
  if(world==='hub'&&!init&&W<=H)y=H*.5;
  return {t:'m',x,y,r:Math.random()*2+.8,vy:-(.12+Math.random()*.35),ph:Math.random()*6.28,c:Math.random()<.5?'190,210,255':'230,200,150'}}
 function setWorld(w){world=w;if(cx)seed()}
 function start(){if(run||!cx)return;run=true;requestAnimationFrame(loop)}
 function boom(x,y,n,kind){if(!cx)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*(kind==='big'?7:3.5);
  burst.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(world==='arena'?1:0),r:Math.random()*2.4+1,life:1,d:.012+Math.random()*.02})}}
 function loop(t){if(!run||document.hidden)return;const dt=Math.min(3,(t-last)/16.7||1);last=t;cx.clearRect(0,0,W,H);
  const A=world==='arena';cx.globalCompositeOperation='lighter';
  for(let i=0;i<parts.length;i++){const p=parts[i];
   if(p.t==='s'){p.p+=.02*p.v*dt;const a=.35+.65*Math.abs(Math.sin(p.p));cx.fillStyle=`rgba(220,230,255,${a})`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.28);cx.fill()}
   else if(p.t==='m'){p.y+=p.vy*dt;p.ph+=.01*dt;p.x+=Math.sin(p.ph)*.3;if(p.y<-10||(world==='hub'&&!inA(p.x,p.y)))parts[i]=mote();
    const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,`rgba(${p.c},.75)`);g.addColorStop(1,`rgba(${p.c},0)`);cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r*5,0,6.28);cx.fill()}
   else{p.y+=p.vy*dt;p.ph+=.04*dt;p.x+=Math.sin(p.ph)*.6+.25;const fl=.55+.45*Math.sin(p.ph*3);if(p.y<-10||p.x>W+10||(world==='hub'&&inA(p.x,p.y)))parts[i]=ember();
    const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`hsla(${p.hue},100%,70%,${.9*fl})`);g.addColorStop(1,`hsla(${p.hue},100%,50%,0)`);cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r*4,0,6.28);cx.fill()}}
  if(!A){if(!shoot&&Math.random()<.003*dt)shoot={x:Math.random()*W*.7+W*.2,y:Math.random()*H*.3,l:1};
   if(shoot){shoot.x-=9*dt;shoot.y+=4*dt;shoot.l-=.02*dt;const g=cx.createLinearGradient(shoot.x,shoot.y,shoot.x+120,shoot.y-54);g.addColorStop(0,`rgba(255,255,255,${shoot.l})`);g.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=g;cx.lineWidth=2;cx.beginPath();cx.moveTo(shoot.x,shoot.y);cx.lineTo(shoot.x+120,shoot.y-54);cx.stroke();if(shoot.l<=0)shoot=null}}
  for(let i=burst.length-1;i>=0;i--){const b=burst[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(A?-.02:.05)*dt;b.vx*=.985;b.life-=b.d*dt;if(b.life<=0){burst.splice(i,1);continue}
   cx.fillStyle=A?`rgba(255,${120+Math.random()*100|0},40,${b.life})`:`rgba(${200+Math.random()*55|0},220,255,${b.life})`;
   if(A){cx.beginPath();cx.arc(b.x,b.y,b.r,0,6.28);cx.fill()}else{star(b.x,b.y,b.r*2)}}
  cx.globalCompositeOperation='source-over';requestAnimationFrame(loop)}
 function star(x,y,r){cx.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?r*.35:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill()}
 return {init,setWorld,start,boom,stop(){run=false}}})();
