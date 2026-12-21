// Schaduwzaak filmmuziek: een klein orkest volledig in code (Web Audio), geen geluidsbestanden.
// Alle melodieën zijn eigen composities, geïnspireerd op klassieke en filmmuziek.
const AC=(()=>{let ac=null;return()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return ac}})();
const MUS=(()=>{
 let master=null,bus=null,verb=null,dly=null,vib=null,on=false,world=null,timer=null,next=0,step=0,vol=.85,noiseBuf=null;
 const mtof=m=>440*Math.pow(2,(m-69)/12);
 function setup(){const a=AC();if(!a||master)return a;
  master=a.createGain();master.gain.value=0;
  const comp=a.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.3;
  master.connect(comp).connect(a.destination);
  // concertzaal-galm: zelfgemaakte impulsrespons met vroege reflecties
  verb=a.createConvolver();const len=a.sampleRate*3.6,buf=a.createBuffer(2,len,a.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++){const x=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-x,3)*(i<a.sampleRate*.02?.3:1)}}
  verb.buffer=buf;const vlp=a.createBiquadFilter();vlp.type='lowpass';vlp.frequency.value=5200;const vg=a.createGain();vg.gain.value=.62;verb.connect(vlp).connect(vg).connect(master);
  dly=a.createDelay(1.5);dly.delayTime.value=.55;const fb=a.createGain();fb.gain.value=.3;const dl=a.createBiquadFilter();dl.type='lowpass';dl.frequency.value=2600;
  dly.connect(dl).connect(fb).connect(dly);dl.connect(master);dl.connect(verb);
  bus=a.createGain();bus.gain.value=1;bus.connect(master);const send=a.createGain();send.gain.value=.85;bus.connect(send).connect(verb);
  // gedeelde vibrato voor strijkers en koor
  vib=a.createOscillator();vib.frequency.value=5.2;const vd=a.createGain();vd.gain.value=7;vib.connect(vd);vib.start();vib.out=vd;
  noiseBuf=a.createBuffer(1,a.sampleRate*1.5,a.sampleRate);const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)a.suspend();else if(on)a.resume()});
  return a}
 const osc=(a,type,f,t,end,det)=>{const o=a.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;o.start(t);o.stop(end);return o};
 const gain=(a,v)=>{const g=a.createGain();g.gain.value=v;return g};
 const filt=(a,type,f,q)=>{const b=a.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b};
 function noise(a,t,dur){const n=a.createBufferSource();n.buffer=noiseBuf;n.start(t,Math.random()*.5,dur+.05);return n}
 function adsr(g,t,att,peak,hold,rel){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+att+hold);g.gain.exponentialRampToValueAtTime(.0001,t+att+hold+rel)}
 const pan=(a,p)=>{if(!a.createStereoPanner)return gain(a,1);const s=a.createStereoPanner();s.pan.value=p;return s};
 // ---------- instrumenten
 function strings(a,t,ms,dur,v,att,p){const g=gain(a,0),lp=filt(a,'lowpass',1500,.5),pn=pan(a,p||0);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(att||.6));g.gain.setValueAtTime(v,t+Math.max(dur-.3,att||.6));g.gain.linearRampToValueAtTime(0,t+dur+.9);
  lp.frequency.setValueAtTime(900,t);lp.frequency.linearRampToValueAtTime(2200,t+dur*.5);lp.frequency.linearRampToValueAtTime(1100,t+dur);
  lp.connect(g).connect(pn).connect(bus);
  ms.forEach(m=>[-11,0,10].forEach(dt=>{const o=osc(a,'sawtooth',mtof(m),t,t+dur+1,dt+(Math.random()*6-3));vib.out.connect(o.detune);o.connect(gain(a,.16/ms.length)).connect(lp)}))}
 function lead(a,t,m,dur,v,p){const g=gain(a,0),lp=filt(a,'lowpass',2400,.8),pn=pan(a,p||0);adsr(g,t,.09,v,Math.max(dur-.15,.05),.5);
  lp.connect(g).connect(pn).connect(bus);[-7,6].forEach(dt=>{const o=osc(a,'sawtooth',mtof(m),t,t+dur+.7,dt);vib.out.connect(o.detune);o.connect(gain(a,.5)).connect(lp)})}
 function celesta(a,t,m,v,echo,p){const f=mtof(m),g=gain(a,0),pn=pan(a,p||0);adsr(g,t,.003,v,.02,1.4);
  [[1,1],[4,.25],[2,.12],[8.1,.04]].forEach(([r,am])=>osc(a,'sine',f*r,t,t+1.8).connect(gain(a,am)).connect(g));
  g.connect(pn).connect(bus);if(echo){g.connect(gain(a,.3)).connect(dly)}}
 function harp(a,t,m,v,p){const f=mtof(m),g=gain(a,0),lp=filt(a,'lowpass',3200),pn=pan(a,p||0);adsr(g,t,.002,v,.01,1.8);
  lp.frequency.setValueAtTime(3600,t);lp.frequency.exponentialRampToValueAtTime(900,t+1.2);
  osc(a,'triangle',f,t,t+2).connect(lp);osc(a,'sine',f*2,t,t+2).connect(gain(a,.25)).connect(lp);lp.connect(g).connect(pn).connect(bus)}
 function choir(a,t,ms,dur,v){const g=gain(a,0);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur+1);
  const f1=filt(a,'bandpass',720,5),f2=filt(a,'bandpass',1150,6),f3=filt(a,'bandpass',2600,7),mix=gain(a,1);
  [f1,f2,f3].forEach((f,i)=>f.connect(gain(a,[1,.7,.25][i])).connect(mix));mix.connect(g).connect(bus);
  ms.forEach(m=>[-14,-4,5,13].forEach(dt=>{const o=osc(a,'sawtooth',mtof(m),t,t+dur+1.2,dt);vib.out.connect(o.detune);const og=gain(a,.22/ms.length);o.connect(og);og.connect(f1);og.connect(f2);og.connect(f3)}))}
 function brass(a,t,ms,dur,v){const g=gain(a,0),lp=filt(a,'lowpass',500,1.2);adsr(g,t,.18,v,Math.max(dur-.2,.1),.6);
  lp.frequency.setValueAtTime(350,t);lp.frequency.linearRampToValueAtTime(1700,t+Math.min(dur*.6,1.2));lp.frequency.linearRampToValueAtTime(800,t+dur+.4);
  lp.connect(g).connect(bus);ms.forEach(m=>[-5,5].forEach(dt=>osc(a,'sawtooth',mtof(m),t,t+dur+.8,dt).connect(gain(a,.3/ms.length)).connect(lp)))}
 function flute(a,t,m,dur,v,echo){const f=mtof(m),g=gain(a,0);adsr(g,t,.07,v,Math.max(dur-.1,.05),.35);
  const o=osc(a,'sine',f,t,t+dur+.6);const l=osc(a,'sine',5,t,t+dur+.6),ld=gain(a,0);ld.gain.setValueAtTime(0,t);ld.gain.linearRampToValueAtTime(9,t+dur*.6);l.connect(ld).connect(o.detune);
  o.connect(g);osc(a,'triangle',f*2,t,t+dur+.6).connect(gain(a,.08)).connect(g);
  const n=noise(a,t,dur+.4),bp=filt(a,'bandpass',f,8);n.connect(bp).connect(gain(a,.5)).connect(g);
  g.connect(bus);if(echo)g.connect(gain(a,.45)).connect(dly)}
 function timp(a,t,m,v){const f=mtof(m),g=gain(a,0);adsr(g,t,.004,v,.02,1.6);const o=osc(a,'sine',f*1.04,t,t+2);o.frequency.exponentialRampToValueAtTime(f,t+.25);o.connect(g);
  osc(a,'sine',f*1.5,t,t+1).connect(gain(a,.25)).connect(g);
  const n=noise(a,t,.3),lp=filt(a,'lowpass',500),ng=gain(a,0);adsr(ng,t,.002,v*.6,.01,.25);n.connect(lp).connect(ng).connect(bus);g.connect(bus)}
 function roll(a,t,m,dur,v){const n=Math.floor(dur/.06);for(let i=0;i<n;i++)timp(a,t+i*.06,m,v*(.25+.75*i/n))}
 function snare(a,t,v){const n=noise(a,t,.25),hp=filt(a,'bandpass',2400,.8),g=gain(a,0);adsr(g,t,.001,v,.01,.16);n.connect(hp).connect(g).connect(bus);
  const o=osc(a,'triangle',190,t,t+.15),og=gain(a,0);adsr(og,t,.001,v*.5,.005,.07);o.connect(og).connect(bus)}
 function taiko(a,t,v){const o=osc(a,'sine',85,t,t+1.2),g=gain(a,0);o.frequency.exponentialRampToValueAtTime(42,t+.5);adsr(g,t,.003,v,.02,.8);o.connect(g).connect(master);g.connect(gain(a,.3)).connect(verb);
  const n=noise(a,t,.2),lp=filt(a,'lowpass',260),ng=gain(a,0);adsr(ng,t,.002,v*.7,.01,.15);n.connect(lp).connect(ng).connect(bus)}
 function spic(a,t,m,v){const g=gain(a,0),lp=filt(a,'lowpass',1100,1);adsr(g,t,.004,v,.03,.14);[-8,8].forEach(dt=>osc(a,'sawtooth',mtof(m),t,t+.3,dt).connect(lp));lp.connect(g).connect(bus)}
 function cbass(a,t,m,dur,v){const g=gain(a,0),lp=filt(a,'lowpass',420);adsr(g,t,.08,v,Math.max(dur-.1,.05),.6);[-6,6].forEach(dt=>osc(a,'sawtooth',mtof(m),t,t+dur+.8,dt).connect(lp));lp.connect(g).connect(master);g.connect(gain(a,.25)).connect(verb)}
 // ---------- partituren (eigen composities). Melodie: [noot, duur in stappen]; null = rust.
 const parse=bars=>bars.map(b=>{let s=0;return b.map(([m,d])=>{const e={s,m,d};s+=d;return e}).filter(e=>e.m!=null)});
 // Academie: d-klein, wals in 3/4 (6 achtsten per maat), 76 bpm
 const AC_CH=[[38,[62,65,69]],[36,[62,65,69]],[34,[62,65,70]],[33,[61,64,67]],[31,[62,67,70]],[38,[62,65,69]],[39,[63,67,70]],[33,[61,64,67]],
              [38,[62,65,69]],[41,[60,65,69]],[36,[60,64,67]],[33,[61,64,69]],[34,[62,65,70]],[31,[62,67,70]],[33,[62,64,69]],[33,[61,64,67]]];
 const AC_MEL=parse([
  [[74,1],[77,1],[81,2],[80,1],[81,1]],[[82,2],[81,1],[77,1],[74,2]],[[77,1],[79,1],[77,1],[74,1],[70,2]],[[73,2],[76,1],[81,1],[79,2]],
  [[82,3],[81,1],[79,1],[77,1]],[[77,2],[76,1],[74,1],[69,2]],[[79,2],[82,1],[87,2],[86,1]],[[85,3],[null,1],[81,2]],
  [[81,3],[86,1],[84,1],[81,1]],[[84,2],[81,1],[77,1],[72,2]],[[76,1],[79,1],[84,2],[82,1],[79,1]],[[85,4],[76,2]],
  [[86,2],[77,1],[82,2],[81,1]],[[79,2],[82,1],[86,2],[85,1]],[[86,3],[88,1],[86,1],[85,1]],[[81,6]]]);
 // tegenmelodie voor strijkers in het tweede deel
 const AC_CTR=parse([[[62,6]],[[60,6]],[[58,6]],[[61,6]],[[58,6]],[[57,6]],[[58,3],[55,3]],[[57,6]],
  [[57,3],[62,3]],[[60,6]],[[64,3],[67,3]],[[64,6]],[[65,3],[62,3]],[[67,3],[70,3]],[[69,6]],[[67,3],[64,3]]]);
 // Arena: e-klein, 4/4 (16 zestiende noten per maat), 100 bpm
 const AR_CH=[[40,[64,67,71]],[40,[64,67,71]],[36,[64,67,72]],[38,[62,66,69]],[40,[64,67,71]],[40,[64,67,71]],[33,[64,69,72]],[35,[63,66,71]]];
 const AR_OST=[0,0,12,0,0,12,0,7,0,0,12,0,7,0,12,10];
 const AR_SN=[1,0,0,.4,1,0,.4,0,1,0,0,.4,1,.4,1,.4];
 const AR_HORN=parse([[[64,6],[67,2],[66,4],[62,4]],[[64,12],[null,4]],[[67,6],[72,2],[71,4],[67,4]],[[69,12],[66,4]],
  [[71,6],[74,2],[72,4],[71,4]],[[67,8],[64,8]],[[69,6],[72,2],[71,4],[69,4]],[[71,16]]]);
 const AR_WHISTLE=[[71,2],[76,2],[74,2],[71,6]];// signaal: kwart omhoog, stapje terug, terts omlaag
 // Hoofdmenu: rustig, a-klein, harp + strijkers + celesta, 60 bpm achtsten
 const HB_CH=[[45,[60,64,69]],[41,[60,65,69]],[38,[62,65,69]],[40,[59,64,68]],[45,[60,64,69]],[43,[59,62,67]],[41,[57,60,65]],[40,[59,64,68]]];
 const HB_MEL=parse([[[76,3],[74,1],[72,2],[71,2]],[[72,4],[69,4]],[[74,3],[72,1],[71,2],[69,2]],[[68,6],[null,2]],
  [[76,3],[79,1],[81,2],[79,2]],[[79,4],[74,4]],[[77,3],[76,1],[74,2],[72,2]],[[71,8]]]);
 let pass=0;
 function schedule(a,t){
  if(world==='academie'){const st=60/76/2,bar=Math.floor(step/6)%16,s=step%6,[b,ch]=AC_CH[bar];
   if(step%96===0)pass++;const P=pass%4;// 0 rustig, 1 vol, 2 heel vol met koor, 3 mysterieus
   if(s===0){strings(a,t,ch.map(m=>m-12),st*6,P===3?.045:.075,.5,-.25);cbass(a,t,b,st*5.5,P===3?.08:.13);
    if(P>=1&&bar>=8)choir(a,t,ch,st*6,P===2?.11:.06);
    if(P===2&&bar%4===3)brass(a,t,ch.map(m=>m-12),st*6,.07);
    if(bar===7||bar===15){roll(a,t+st*3,b+12,st*3,P===3?.1:.22)}else if(s===0&&bar%4===0&&P!==3)timp(a,t,b+12,.25)}
   // harp-arpeggio's in elke maat
   const arp=[0,1,2,3,2,1],notes=[b+12,ch[0],ch[1],ch[2]];harp(a,t,notes[arp[s]%4]+(s===3?12:0),P===3?.05:.08,.3);
   // melodie: celesta in deel 1, strijkers in deel 2 (op volle passes)
   const ev=AC_MEL[bar].find(e=>e.s===s);
   if(ev){if(bar<8||P===0||P===3)celesta(a,t,ev.m,P===3?.07:.11,ev.d>=3,.15);else lead(a,t,ev.m-12,ev.d*st,.07,0)}
   if(P>=1&&bar>=8){const c=AC_CTR[bar].find(e=>e.s===s);if(c)celesta(a,t,c.m+12,.04,true,-.3)}
   if(P===3&&s===5&&Math.random()<.4)celesta(a,t+st*.5,ch[2]+24,.03,true,.5);
   step++;return st}
  if(world==='arena'){const st=60/100/4,bar=Math.floor(step/16)%8,s=step%16,[b,ch]=AR_CH[bar];
   if(step%128===0)pass++;const P=pass%4;// 0 sluipend, 1 opbouw, 2 volle mars, 3 stilte voor de storm
   // ostinato in lage strijkers
   if(P!==3||s%4===0)spic(a,t,b+12+AR_OST[s],(s%4===0?.11:.07)*(P===0?.75:1));
   if(s===0){cbass(a,t,b,st*15,.12);strings(a,t,ch.map(m=>m-12),st*16,P===3?.05:.04,1.2,.2);
    if(P>=1)taiko(a,t,P===2?.5:.35)}
   if(P>=1&&(s===6||s===10))taiko(a,t,.22);
   // marstrommel
   if(P>=1){const v=AR_SN[s];if(v)snare(a,t,v*(P===2?.16:.1));if(bar%4===3&&s>=12){snare(a,t+st/2,.06)}}
   else if(s===12&&bar%2===1)snare(a,t,.07);
   // koper: thema op volle mars, akkoorden bij opbouw
   if(P===2){const ev=AR_HORN[bar].find(e=>e.s===s);if(ev)brass(a,t,[ev.m-12,ev.m-24],ev.d*st,.1)}
   else if(P===1&&s===0&&bar%2===1)brass(a,t,ch.map(m=>m-12),st*14,.07);
   if(P===2&&s===0&&bar>=4)choir(a,t,ch.map(m=>m-12),st*16,.07);
   if(bar===7&&s===8&&P!==3)roll(a,t,b+12,st*8,.18);
   // fluitsignaal in de stille delen
   if((P===0||P===3)&&bar%4===1&&s===0){let o=0;AR_WHISTLE.forEach(([m,d])=>{flute(a,t+o*st,m+12,d*st,.07,true);o+=d})}
   step++;return st}
  // hoofdmenu
  const st=60/62/2,bar=Math.floor(step/8)%8,s=step%8,[b,ch]=HB_CH[bar];
  if(step%64===0)pass++;const P=pass%2;
  if(s===0){strings(a,t,ch.map(m=>m-12),st*8,.09,1.2,0);cbass(a,t,b,st*8,.12);if(P===1&&bar>=4)choir(a,t,ch,st*8,.05)}
  harp(a,t,[b+12,ch[0],ch[1],ch[2],ch[1]+12,ch[2],ch[1],ch[0]][s],.08,-.2);
  const ev=HB_MEL[bar].find(e=>e.s===s);if(ev)(P===0?celesta(a,t,ev.m,.12,ev.d>=4,.2):lead(a,t,ev.m-12,ev.d*st,.08,0));
  step++;return st}
 function loop(){const a=AC();if(!a||!on)return;while(next<a.currentTime+.4){const d=schedule(a,next);next+=d}}
 function fade(to,sec){const a=AC();if(!a||!master)return;const t=a.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(to,t+sec)}
 function start(){const a=setup();if(!a)return;if(a.state==='suspended')a.resume();if(timer)return;next=a.currentTime+.15;timer=setInterval(loop,100);fade(vol*.5,2.5)}
 function stop(){if(!timer)return;fade(0,.8);const t=timer;timer=null;clearInterval(t)}
 return {
  unlock(){const a=setup();if(a&&a.state==='suspended')a.resume()},
  set(o,w){on=o;if(w&&w!==world){const was=world;world=w;step=0;pass=0;if(on&&was){fade(0,.5);setTimeout(()=>{const a=AC();if(a)next=a.currentTime+.1;fade(vol*.5,1.5)},550)}}
   if(on)start();else stop()},
  duck(d){fade(d?vol*.18:vol*.5,.4)},
  hush(d){fade(d?0:vol*.5,.5)},
  // alleen voor testen: plan een stuk vooruit
  _fill(sec){const a=AC();while(next<sec){next+=schedule(a,next)}}
 }})();
