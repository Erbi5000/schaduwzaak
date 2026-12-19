// Schaduwzaak sfeermuziek: volledig in code (Web Audio), geen geluidsbestanden nodig.
const AC=(()=>{let ac=null;return()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return ac}})();
const MUS=(()=>{
 let master=null,bus=null,verb=null,dly=null,on=false,world=null,timer=null,next=0,step=0,vol=.55;
 const mtof=m=>440*Math.pow(2,(m-69)/12);
 function setup(){const a=AC();if(!a||master)return a;
  master=a.createGain();master.gain.value=0;master.connect(a.destination);
  // galm: zelfgemaakte impulsrespons
  verb=a.createConvolver();const len=a.sampleRate*3,buf=a.createBuffer(2,len,a.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  verb.buffer=buf;const vg=a.createGain();vg.gain.value=.55;verb.connect(vg).connect(master);
  dly=a.createDelay(1);dly.delayTime.value=.42;const fb=a.createGain();fb.gain.value=.32;const dl=a.createBiquadFilter();dl.type='lowpass';dl.frequency.value=2200;
  dly.connect(dl).connect(fb).connect(dly);dl.connect(master);dl.connect(verb);
  bus=a.createGain();bus.gain.value=1;bus.connect(master);bus.connect(verb);
  document.addEventListener('visibilitychange',()=>{if(!a)return;if(document.hidden)a.suspend();else if(on)a.resume()});
  return a}
 function env(g,t,a,peak,rel){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+rel)}
 function bell(a,t,m,v,echo){const f=mtof(m);const g=a.createGain();env(g,t,.005,v,2.2);
  [[1,1],[2.01,.35],[3.0,.18],[4.2,.08]].forEach(([r,amp])=>{const o=a.createOscillator();o.type='sine';o.frequency.value=f*r;const og=a.createGain();og.gain.value=amp;o.connect(og).connect(g);o.start(t);o.stop(t+2.6)});
  g.connect(bus);if(echo){const e=a.createGain();e.gain.value=.35;g.connect(e).connect(dly)}}
 function pad(a,t,ms,dur,v,type){const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.35);g.gain.linearRampToValueAtTime(v*.8,t+dur*.8);g.gain.linearRampToValueAtTime(0,t+dur+.6);
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(1400,t+dur*.5);lp.frequency.linearRampToValueAtTime(600,t+dur);lp.Q.value=.7;lp.connect(g);g.connect(bus);
  ms.forEach(m=>[-6,6].forEach(dt=>{const o=a.createOscillator();o.type=type||'sawtooth';o.frequency.value=mtof(m);o.detune.value=dt;const og=a.createGain();og.gain.value=.22/ms.length;o.connect(og).connect(lp);o.start(t);o.stop(t+dur+.8)}))}
 function bass(a,t,m,d,v,type){const o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();o.type=type||'triangle';o.frequency.value=mtof(m);lp.type='lowpass';lp.frequency.value=380;
  env(g,t,.02,v,d);o.connect(lp).connect(g).connect(master);o.start(t);o.stop(t+d+.1)}
 function drum(a,t,v,low){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(low?95:150,t);o.frequency.exponentialRampToValueAtTime(low?38:60,t+.35);env(g,t,.003,v,.45);o.connect(g).connect(master);o.start(t);o.stop(t+.6);
  const n=a.createBufferSource(),nb=a.createBuffer(1,a.sampleRate*.2,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,4);
  n.buffer=nb;const ng=a.createGain(),bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=low?300:1800;ng.gain.value=v*.35;n.connect(bp).connect(ng).connect(bus);n.start(t)}
 function tick(a,t,v){const n=a.createBufferSource(),nb=a.createBuffer(1,a.sampleRate*.05,a.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,6);
  n.buffer=nb;const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=6000;const g=a.createGain();g.gain.value=v;n.connect(hp).connect(g).connect(master);n.start(t)}
 // Academie: d-klein, driekwartsmaat, speeldoos boven warme strijkers
 const A_CH=[[50,[62,65,69]],[46,[62,65,70]],[43,[62,67,70]],[45,[61,64,69]],[50,[62,65,69]],[48,[60,64,67]],[46,[62,65,70]],[45,[61,64,67,69]]];
 const A_ARP=[0,1,2,1,2,3];
 // Arena: e-klein, spanning, trommels
 const B_CH=[[40,[64,67,71]],[36,[64,67,72]],[38,[62,66,69]],[35,[63,66,71]]];
 const B_RIFF=[0,null,2,1,null,0,3,null];
 // Hoofdmenu: rustige pads
 const H_CH=[[50,[62,65,69,72]],[46,[62,65,70,74]],[43,[62,67,70,74]],[45,[61,64,69,73]]];
 function schedule(a,t){
  if(world==='academie'){const bt=60/66/2;const bar=Math.floor(step/6)%A_CH.length,s=step%6;const [b,ch]=A_CH[bar];
   if(s===0){pad(a,t,ch.map(m=>m-12),bt*6,.09,'sawtooth');bass(a,t,b-12,bt*5.5,.16)}
   const n=ch.concat(ch[0]+12);const m=n[A_ARP[s]%n.length]+12;bell(a,t,m,s===0?.06:.04,s===3);
   if(s===5&&Math.random()<.35)bell(a,t+bt*.5,ch[2]+24,.02,true);
   step++;return bt}
  if(world==='arena'){const bt=60/92/2;const bar=Math.floor(step/8)%B_CH.length,s=step%8;const [b,ch]=B_CH[bar];
   if(s===0){pad(a,t,ch.map(m=>m-12),bt*8,.06,'sawtooth');drum(a,t,.5,true)}
   if(s===4)drum(a,t,.3,false);if(s===6&&bar%2)drum(a,t,.25,true);
   bass(a,t,b+(s%4===3?7:0),bt*.9,.13,'sawtooth');
   const r=B_RIFF[s];if(r!=null&&bar%2===1){const o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();o.type='square';o.frequency.value=mtof(ch[r%3]+12);lp.type='lowpass';lp.frequency.value=1400;env(g,t,.01,.035,.35);o.connect(lp).connect(g).connect(bus);const e=a.createGain();e.gain.value=.3;g.connect(e).connect(dly);o.start(t);o.stop(t+.5)}
   tick(a,t,s%2?.03:.05);step++;return bt}
  const bt=60/60;const bar=Math.floor(step/4)%H_CH.length,s=step%4;const [b,ch]=H_CH[bar];
  if(s===0){pad(a,t,ch.map(m=>m-12),bt*4,.07,'triangle');bass(a,t,b-12,bt*4,.1)}
  if(Math.random()<.5)bell(a,t+bt*.25,ch[Math.floor(Math.random()*ch.length)]+12,.03,true);
  step++;return bt}
 function loop(){const a=AC();if(!a||!on)return;while(next<a.currentTime+.35){const d=schedule(a,next);next+=d}}
 function fade(to,sec){const a=AC();if(!a||!master)return;const t=a.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(to,t+sec)}
 function start(){const a=setup();if(!a)return;if(a.state==='suspended')a.resume();if(timer)return;next=a.currentTime+.1;timer=setInterval(loop,90);fade(vol*.5,2.5)}
 function stop(){if(!timer)return;fade(0,.8);const t=timer;timer=null;setTimeout(()=>{if(!timer)clearInterval(t)},900);clearInterval(t)}
 return {
  unlock(){const a=setup();if(a&&a.state==='suspended')a.resume()},
  set(o,w){on=o;if(w&&w!==world){const was=world;world=w;step=0;if(on&&was){fade(0,.5);setTimeout(()=>{const a=AC();if(a)next=a.currentTime+.1;fade(vol*.5,1.5)},550)}}
   if(on)start();else stop()},
  duck(d){fade(d?vol*.18:vol*.5,.4)}
 }})();
