/* ---------- synth ---------- */
let ac=null,master=null,NZ=null,REV=null;const GRP={};
const MIX={drum:.85,bass:.5,chord:.15,mel:.3,sfx:.35,hit:.75};
function initAudio(){
  if(ac){if(ac.state!='running')ac.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;ac=new AC();
  const cp=ac.createDynamicsCompressor();cp.threshold.value=-12;cp.knee.value=12;cp.ratio.value=3;cp.attack.value=.003;cp.release.value=.2;
  master=ac.createGain();master.gain.value=.85;master.connect(cp);cp.connect(ac.destination);
  for(const k of['bgm','se','game']){const g=ac.createGain();g.gain.value=k=='bgm'?(bgm?1:0):k=='se'?(se?1:0):1;g.connect(master);GRP[k]=g}
  /* a short room reverb for hit sounds only (music stays dry). REV is the on/off gate */
  {const L=Math.floor(ac.sampleRate*1.3),ir=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){lp+=(Math.random()*2-1-lp)*.4;d[i]=lp*Math.pow(1-i/L,3.2)*(i<ac.sampleRate*.008?i/(ac.sampleRate*.008):1)}}
   const cv=ac.createConvolver();cv.buffer=ir;const tone=ac.createBiquadFilter();tone.type='lowpass';tone.frequency.value=4200;const wet=ac.createGain();wet.gain.value=.9;REV=ac.createGain();REV.gain.value=rev?1:0;REV.connect(cv);cv.connect(tone);tone.connect(wet);wet.connect(GRP.game)}
  setTimeout(()=>{try{renderSmp()}catch(e){}},40);
  NZ=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=NZ.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function makeBus(kind){const root=ac.createGain();root.connect(GRP[kind]);const b={root};for(const k in MIX){const g=ac.createGain();g.gain.value=MIX[k]*(k=='hit'?hitv/100:1);g.connect(root);b[k]=g}
  if(kind=='game'){const s=ac.createGain();s.gain.value=.3;b.hit.connect(s);s.connect(REV);b.rv=s}return b}
function killBus(b,f=.15){if(!b||!ac)return;const t=ac.currentTime;b.root.gain.cancelScheduledValues(t);b.root.gain.setValueAtTime(b.root.gain.value,t);b.root.gain.linearRampToValueAtTime(0,t+f);setTimeout(()=>{try{b.root.disconnect();if(b.rv)b.rv.disconnect()}catch(e){}},f*1000+1500)}
function applyRev(){if(ac)REV.gain.setTargetAtTime(rev?1:0,ac.currentTime,.02)}
const hz=n=>440*Math.pow(2,(n-69)/12);
function nz(t,dur,type,f,q,v,out){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=NZ;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.03)}
function kick(t,out){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);g.gain.setValueAtTime(1,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g);g.connect(out);o.start(t);o.stop(t+.36)}
function snare(t,out,v){nz(t,.17,'bandpass',1900,.8,.75*v,out);const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(150,t+.08);g.gain.setValueAtTime(.4*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(g);g.connect(out);o.start(t);o.stop(t+.12)}
function tone(t,n,d,out,o){
  const os=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain(),f=hz(n),v=o.v||.5,a=o.a||.005,r=o.r||.08;
  os.type=o.w||'square';
  if(o.gl){os.frequency.setValueAtTime(f*Math.pow(2,o.gl/12),t);os.frequency.exponentialRampToValueAtTime(f,t+.07)}else os.frequency.setValueAtTime(f,t);
  if(o.det)os.detune.value=o.det;
  fl.type='lowpass';fl.frequency.value=o.cut||3000;fl.Q.value=.8;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*(o.s==null?.7:o.s),t+a,.08);g.gain.setTargetAtTime(0,t+Math.max(d,a),r/3);
  os.connect(fl);fl.connect(g);g.connect(out);
  if(o.vib&&d>.3){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+.3);l.connect(lg);lg.connect(os.detune);l.start(t);l.stop(t+d+r+.1)}
  os.start(t);os.stop(t+d+r+.15);
}
/* ---------- sampled instruments: piano, music box, e-piano ----------
   Each is built once from a recipe (partials, decays, hammer noise) into short buffers, one every 3 semitones,
   then played back with a small pitch shift. No audio files: just maths at startup. */
const SMP={};let smpOn=0;
const RCP={
 pno:{lo:33,hi:99,dur:n=>2.6-(n-33)*.022,gen(d,f,sr,n){const B=.00032,nk=Math.min(18,Math.floor(sr*.42/f)),br=(n-33)/66,T=d.length;
   for(let k=1;k<=nk;k++){const fk=f*k*Math.sqrt(1+B*k*k),w=2*Math.PI*fk/sr,a=Math.pow(k,-(1.15-br*.3))*(Math.abs(Math.sin(Math.PI*k/7.3))+.15)*(k==1?1:.85),
     t1=(2.9-br*2.1)/(1+.42*(k-1)),r1=Math.exp(-1/(sr*t1*.22)),r2=Math.exp(-1/(sr*t1)),bt=2*Math.PI*(.6+k*.35)/sr,c2=2*Math.cos(w);let y1=0,y2=-Math.sin(w),e1=.62,e2=.38;
     for(let i=0;i<T;i++){const y=c2*y1-y2;y2=y1;y1=y;e1*=r1;e2*=r2;d[i]+=y*a*(e1+e2*(1+.25*Math.cos(bt*i)))}}
   let lp=0;for(let i=0,M=sr*.025|0;i<M;i++){lp+=(Math.random()*2-1-lp)*(.25+br*.4);d[i]+=lp*.35*(1-i/M)}}},
 box:{lo:57,hi:111,dur:()=>1.7,gen(d,f,sr){const R=[[1,1,1.7],[2.756,.42,.55],[5.404,.2,.22],[8.933,.09,.1],[2,.08,.6]],T=d.length;
   for(const[m,a,tau]of R){const fk=f*m;if(fk>sr*.45)continue;const w=2*Math.PI*fk/sr,c2=2*Math.cos(w),r=Math.exp(-1/(sr*tau));let y1=0,y2=-Math.sin(w),e=a;for(let i=0;i<T;i++){const y=c2*y1-y2;y2=y1;y1=y;e*=r;d[i]+=y*e*(1+.04*Math.sin(i*2*Math.PI*5/sr))}}
   for(let i=0,M=sr*.004|0;i<M;i++)d[i]+=(Math.random()*2-1)*.25*(1-i/M)}},
 ep:{lo:33,hi:99,dur:()=>1.8,gen(d,f,sr,n){const T=d.length,w=2*Math.PI*f/sr,tb=2*Math.PI*f*7.1/sr;
   for(let i=0;i<T;i++){const t=i/sr,I=1.6*Math.exp(-t*7)+.25,e=Math.exp(-t*(1.1+(n-33)*.02));d[i]=Math.sin(w*i+I*Math.sin(w*i))*e+Math.sin(tb*i)*.14*Math.exp(-t*30)+Math.sin(2*w*i)*.12*Math.exp(-t*3)}}}};
/* built a few notes at a time between frames, so the title screen never stutters; a part is used once complete */
function renderSmp(){const sr=ac.sampleRate,jobs=[];for(const k in RCP){const R=RCP[k],L=[];for(let n=R.lo;n<=R.hi;n+=3)jobs.push([k,n,L,n+3>R.hi])}
  const step=()=>{for(let c=0;c<4&&jobs.length;c++){const[k,n,L,last]=jobs.shift(),R=RCP[k],b=ac.createBuffer(1,Math.floor(R.dur(n)*sr),sr),d=b.getChannelData(0);R.gen(d,hz(n),sr,n);
    let pk=0;for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]));const g=.9/(pk||1),F=Math.floor(sr*.03);for(let i=0;i<d.length;i++)d[i]*=g*(i>d.length-F?(d.length-i)/F:1);L.push({n,b});if(last)SMP[k]=L}
    if(jobs.length)setTimeout(step,16);else smpOn=1};step()}
function smp(k,t,n,d,out,v,ring){const L=SMP[k];let s=L[0];for(const x of L)if(Math.abs(x.n-n)<Math.abs(s.n-n))s=x;
  const src=ac.createBufferSource(),g=ac.createGain();src.buffer=s.b;src.playbackRate.value=Math.pow(2,(n-s.n)/12);g.gain.value=v;src.connect(g);g.connect(out);src.start(t);
  if(!ring){g.gain.setValueAtTime(v,t+Math.max(d,.05));g.gain.setTargetAtTime(0,t+Math.max(d,.05),.07);src.stop(t+Math.max(d,.05)+.5)}}
const useSmp=k=>instm=='real'&&SMP[k];
function lead(t,n,d,b,inst,gl){if(inst.smp&&useSmp(inst.smp)){smp(inst.smp,t,n,d,b.mel,inst.smp=='box'?.5:.62,inst.smp=='box');return}if(inst.soft){tone(t,n,Math.min(d,.5),b.mel,{w:'triangle',cut:3200,v:.62,a:.003,s:.16,r:.34});tone(t,n+12,.05,b.mel,{w:'sine',v:.2,a:.002,s:.05,r:.16});tone(t,n+24,.03,b.mel,{w:'sine',v:.05,a:.001,s:0,r:.06});return}tone(t,n,d*.92,b.mel,{w:inst.lead,cut:inst.lcut,v:.55,a:.006,s:.75,r:.09,vib:12,gl})}
function ep(t,ns,d,out){if(useSmp('ep')){for(const n of ns)smp('ep',t,n,d,out,.36);return}for(const n of ns){tone(t,n,d,out,{w:'sine',v:.3,a:.004,s:.3,r:.35});tone(t,n+12,.06,out,{w:'triangle',v:.07,a:.002,s:.1,r:.1})}}
function playEv(e,t,b,inst){
  if(e.k=='hit'){hitSound(e.l,t,b);return}
  if(inst.soft)switch(e.k){case'kick':{const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(50,t+.1);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(b.drum);o.start(t);o.stop(t+.25);return}
    case'snare':nz(t,.04,'bandpass',2600,2,.35*e.v,b.drum);return;case'hat':nz(t,.09,'bandpass',8000,1.2,.1*e.v,b.drum);return;case'crash':case'ohat':return;
    case'pad':case'stab':ep(t,e.ns,e.k=='pad'?Math.min(e.d,1):e.d,b.chord);return}
  switch(e.k){
  case'kick':kick(t,b.drum);break;
  case'snare':snare(t,b.drum,e.v);break;
  case'hat':nz(t,.045,'highpass',7500,.5,.32*e.v,b.drum);break;
  case'ohat':nz(t,.24,'highpass',6500,.5,.2,b.drum);break;
  case'crash':nz(t,1.3,'highpass',3800,.3,.24,b.drum);break;
  case'bass':tone(t,e.n,e.d,b.bass,{w:inst.bass,cut:inst.bcut,v:.9,s:.8,r:.05});break;
  case'pad':for(const n of e.ns){tone(t,n,e.d,b.chord,{w:'sawtooth',cut:1500,v:.22,a:.08,s:1,r:.35,det:8});tone(t,n,e.d,b.chord,{w:'sawtooth',cut:1500,v:.22,a:.08,s:1,r:.35,det:-8})}break;
  case'stab':for(const n of e.ns)tone(t,n,e.d,b.chord,{w:'sawtooth',cut:2400,v:.34,a:.003,s:.35,r:.06});break;
  case'arp':tone(t,e.n,e.d,b.chord,{w:'square',cut:2800,v:.3,a:.002,s:.4,r:.04});break;
  case'mel':lead(t,e.n,e.d,b,inst,0);break;
  }
}
function hat(t,o){nz(t,.13,'highpass',7000,.6,.55,o);nz(t,.24,'bandpass',10500,3,.4,o);nz(t+.014,.12,'bandpass',8200,4,.3,o)}
function ring(t,f,d,v,o){const x=ac.createOscillator(),g=ac.createGain();x.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);x.connect(g);g.connect(o);x.start(t);x.stop(t+d+.02)}
function tamb(t,o){
  nz(t,.06,'bandpass',380,1.4,.5,o);
  for(let i=0;i<4;i++){const u=t+i*.011+Math.random()*.004,v=.55*Math.pow(.6,i);nz(u,.3-i*.05,'bandpass',5600,9,v,o);nz(u,.24-i*.04,'bandpass',7600,11,v*.8,o);nz(u,.18-i*.03,'bandpass',9800,12,v*.6,o)}
  [4870,6230,7410,8960].forEach((f,i)=>{ring(t+i*.004,f,.26,.045,o);ring(t+.02+i*.004,f*1.012,.22,.03,o)})
}
function clap(t,o){for(let i=0;i<3;i++)nz(t+i*.011,.02,'bandpass',1300,1.2,.65,o);nz(t+.033,.16,'bandpass',1300,1.2,.55,o)}
function hitSound(L,t,b){if(hitSnd=='tamb')tamb(t,b.hit);else if(hitSnd=='hat')hat(t,b.hit);else if(hitSnd=='clap')clap(t,b.hit);else if(hitSnd=='snare')hitSnare(t,b.hit)}
/* a bright, short snare that cuts through the music */
function hitSnare(t,o){nz(t,.13,'bandpass',2400,.7,.9,o);nz(t,.07,'highpass',5200,.4,.6,o);const x=ac.createOscillator(),g=ac.createGain();x.type='triangle';x.frequency.setValueAtTime(330,t);x.frequency.exponentialRampToValueAtTime(180,t+.05);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);x.connect(g);g.connect(o);x.start(t);x.stop(t+.1)}
function jingle(){const b=makeBus('se'),t=ac.currentTime+.03;[72,76,79,84].forEach((n,i)=>tone(t+i*.07,n,.12,b.sfx,{w:'square',v:.5,gl:-7,cut:4000}));killBus(b,3)}

const UIS={move:[[88,.035]],ok:[[84,.06],[91,.1]],back:[[79,.06],[72,.1]],tog:[[86,.05]],open:[[79,.05],[86,.05],[91,.08]],tab:[[81,.04],[88,.05]],pick:[[91,.04],[96,.08]],pop:[[84,.03],[96,.05]]};
function ui(k){if(!ac||!se||ac.state!='running')return;const b=makeBus('se');let t=ac.currentTime+.005;const x=theme=='xmas';
  for(const[n,d]of UIS[k]){tone(t,n+(x&&k!='back'?5:0),d,b.sfx,{w:k=='move'||x?'triangle':'square',v:k=='move'?.55:x?.5:.4,cut:x?6000:4200,a:.002,s:.4,r:x?.12:.04});t+=d*.8}
  if(x&&(k=='ok'||k=='open'||k=='pick'))nz(ac.currentTime+.01,.18,'bandpass',7600,9,.18,b.sfx);killBus(b,1)}
function squeak(){if(!ac||!se)return;const b=makeBus('se'),t=ac.currentTime+.01,p=Math.random()*3;tone(t,93+p,.06,b.sfx,{w:'square',v:.26,gl:-7,cut:7000,a:.002,s:.6,r:.03});tone(t+.08,97+p,.09,b.sfx,{w:'square',v:.24,gl:-5,cut:7000,a:.002,s:.6,r:.04});killBus(b,1)}
function goSfx(){if(!ac||!se)return;const b=makeBus('se'),t=ac.currentTime+.01;[72,76,79,84,88].forEach((n,i)=>tone(t+i*.045,n,.09,b.sfx,{w:'square',v:.32,cut:6000}));nz(t+.22,.9,'highpass',3800,.3,.22,b.sfx);kick(t+.22,b.sfx);killBus(b,2)}

/* ---------- scheduler ---------- */
let G=null,PV=null,pvT=0;
setInterval(()=>{
  if(!ac)return;const now=ac.currentTime,ah=now+.16;
  if(G&&!G.stop&&!G.paused){while(G.i<G.ev.length&&G.t0+G.ev[G.i].t<ah){const e=G.ev[G.i++],t=G.t0+e.t;if(t>=now-.05)playEv(e,Math.max(t,now),G.bus,G.song.inst)}}
  if(PV&&PV.ev.length){for(let guard=0;guard<400;guard++){const e=PV.ev[PV.i],t=PV.t0+PV.L*PV.len+(e.t-PV.s);if(t>=ah)break;if(t>=now-.05)playEv(e,Math.max(t,now),PV.bus,PV.inst);if(++PV.i>=PV.ev.length){PV.i=0;PV.L++}}}
},25);
const RES_SONG={id:'res',bpm:174,inst:{lead:'square',lcut:4600,bass:'sawtooth',bcut:800},order:'L',sec:{
L:{c:'Fmaj7 G7 Em7 Am7 Dm7 G7 C C',d:'dance',b:'dance',k:'arp',m:'e6 - c6 a5 c6 - d6 e6|d6 - b5 g5 b5 - c6 d6|e6 g6 e6 d6 b5 - g5 b5|c6 - - a5 . c6 e6 -|f6 e6 d6 c6 d6 - a5 -|b5 c6 d6 g6 f6 - d6 -|e6 - d6 c6 g5 - c6 -|c6 - - - g6 e6 c6 g5'}}};
const RES_B=build(RES_SONG);
/* title screen: slow techno; in XMAS the arp becomes the Carol-of-the-Bells ostinato with sleigh hats */
const TITLE_SONG={id:'ttl',bpm:122,inst:{lead:'square',lcut:1900,bass:'sawtooth',bcut:420},order:'A B C B',sec:{
A:{c:'Am Am F G',d:'technoi',b:'techno',k:'pad',m:''},
B:{c:'Am Am F G Am Am F G',d:'techno',b:'techno',k:'arp',m:'a5 . e5 . a5 c6 . b5|. . g5 . e5 . . .|f5 . a5 . c6 . a5 .|g5 - - . b5 . d6 .|a5 . e5 . a5 c6 . b5|. . g5 . e5 . . .|f5 . a5 . c6 . e6 .|d6 - - - b5 - - -'},
C:{c:'F G Am Am',d:'technoi',b:'techno',k:'pad',m:'c6 - - - - - - -|b5 - - - - - - -|a5 - - - - - - -|. . . . . . . .'}}};
/* dress up: an original lazy afternoon tune, 80 BPM with a swing, marimba over electric piano */
const DRESS_SONG={id:'drs',bpm:80,sw:.34,inst:{soft:1,lead:'triangle',bass:'triangle',bcut:700},order:'I A B A2',sec:{
I:{c:'Fmaj7 Dm7',d:'cozyi',b:'cozy',k:'cozy',m:''},
A:{c:'Fmaj7 Dm7 Gm7 C7 Fmaj7 Dm7 Gm7 C7',d:'cozy',b:'cozy',k:'cozy',m:'c5 . f5 . a5 - g5 f5|a5 - - . f5 . d5 .|bb4 . d5 . g5 - f5 d5|e5 - - - . . c5 .|c5 . f5 . a5 - c6 a5|d6 - c6 . a5 . f5 .|g5 . bb5 . a5 . g5 .|e5 - g5 - c6 - . .'},
B:{c:'Bbmaj7 Am7 Gm7 C7 Bbmaj7 Am7 Gm7 C7',d:'cozy',b:'cozy',k:'cozy',m:'d6 - - c6 bb5 - a5 .|c6 - - . a5 . e5 .|bb5 . a5 . g5 . f5 .|g5 - - - e5 - c5 .|d5 . f5 . a5 . d6 .|c6 - - - a5 . g5 .|f5 . g5 . a5 . bb5 .|c6 - - - - - . .'},
A2:{c:'Fmaj7 Dm7 Gm7 C7 Fmaj7 Dm7 Gm7 C7 Fmaj7 Fmaj7',d:'cozy',b:'cozy',k:'cozy',m:'c5 . f5 . a5 - g5 f5|a5 - - . f5 . d5 .|bb4 . d5 . g5 - f5 d5|e5 - - - . . c5 .|c5 . f5 . a5 - c6 a5|d6 - c6 . a5 . f5 .|g5 . a5 . bb5 . e5 .|g5 - - - - - e5 .|f5 - - - - - - -|. . . . . . . .'}}};
/* title in XMAS: We Wish You a Merry Christmas as a lazy jazz waltz, same marimba and electric piano as the dress-up tune */
const XMAS_TTL={id:'xttl',bpm:84,beats:3,tpb:6,steps:12,sw:.3,inst:{soft:1,lead:'triangle',bass:'triangle',bcut:700},order:'I A B A2',sec:{
I:{c:'Cmaj7 Am7 Dm7 G7',d:'cozywi',b:'cozyw',k:'wz',m:'. . . . . .|. . . . . .|. . . . . .|. . . . g4 -'},
A:{c:'Cmaj7 Fmaj7 D7 G7 E7 Am7 G7 Cmaj7',d:'cozyw',b:'cozyw',k:'wz',m:'c5 - c5 d5 c5 b4|a4 - f4 - f4 -|d5 - d5 e5 d5 c5|b4 - g4 - g4 -|e5 - e5 f5 e5 d5|c5 - a4 - g4 g4|a4 - d5 - b4 -|c5 - - - g4 -'},
B:{c:'Cmaj7 Fmaj7 D7 G7 E7 Am7 G7 Cmaj7',d:'cozyw',b:'cozyw',k:'wz',m:'c6 - c6 d6 c6 b5|a5 - f5 - f5 -|d6 - d6 e6 d6 c6|b5 - g5 - g5 -|e6 - e6 f6 e6 d6|c6 - a5 - g5 g5|a5 - d6 - b5 -|c6 - - - g4 -'},
A2:{c:'Cmaj7 Fmaj7 D7 G7 E7 Am7 G7 Cmaj7 Cmaj7',d:'cozyw',b:'cozyw',k:'wz',m:'c5 - c5 d5 c5 b4|a4 - f4 - f4 -|d5 - d5 e5 d5 c5|b4 - g4 - g4 -|e5 - e5 f5 e5 d5|c5 - a4 - g4 g4|a4 - d5 - b4 -|c5 - - - - -|. . . . . .'}}};
const TTL_B=build(TITLE_SONG),DRS_B=build(DRESS_SONG),XTT_B=build(XMAS_TTL);
/* title: slow techno in NORMAL, the jazz-waltz We Wish in XMAS */
function titleBgm(){if(!ac)return;if(theme=='xmas')loopSong(XTT_B,0,XTT_B.len,XMAS_TTL.inst,.7);else loopSong(TTL_B,0,TTL_B.len,TITLE_SONG.inst,.55);PV.title=1}
function dressBgm(){if(!ac)return;loopSong(DRS_B,0,DRS_B.len,DRESS_SONG.inst,.7);PV.dress=1}
function sceneBgm(){if(!ac||ac.state!='running')return;if(scr=='title'&&!(PV&&PV.title))titleBgm();else if(scr=='dress'&&!(PV&&PV.dress))dressBgm()}
function loopSong(B,s,e,inst,vol){
  stopPreview();if(!ac)return;
  const ev=B.ev.filter(x=>x.t>=s&&x.t<e).concat(B.mel.filter(m=>m.t>=s&&m.t<e).map(m=>({t:m.t,k:'mel',n:m.n,d:m.d}))).sort((a,b)=>a.t-b.t);
  const bus=makeBus('bgm');bus.root.gain.setValueAtTime(0,ac.currentTime);bus.root.gain.linearRampToValueAtTime(vol,ac.currentTime+.6);
  PV={ev,s,len:e-s,t0:ac.currentTime+.1,i:0,L:0,bus,inst,spb:B.spb};
}
function stopPreview(){clearTimeout(pvT);if(PV){killBus(PV.bus,.3);PV=null}}
function preview(song){
  stopPreview();if(!ac)return;
  const B=BUILT[song.id],s=B.start[song.preview]*B.bar,e=s+Math.ceil(9/B.bar)*B.bar;
  const ev=B.ev.filter(x=>x.t>=s&&x.t<e).concat(B.mel.filter(m=>m.t>=s&&m.t<e).map(m=>({t:m.t,k:'mel',n:m.n,d:m.d}))).sort((a,b)=>a.t-b.t);
  const bus=makeBus('bgm');bus.root.gain.setValueAtTime(0,ac.currentTime);bus.root.gain.linearRampToValueAtTime(1,ac.currentTime+.6);
  PV={ev,s,len:e-s,t0:ac.currentTime+.1,i:0,L:0,bus,inst:song.inst,spb:60/(song.dbpm||song.bpm)};
}
