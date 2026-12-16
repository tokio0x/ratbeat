/* ---------- promo video (not shipped) ----------
   Built into tools/promo.html by `node build.mjs --promo`, served by tools/serve.mjs.
   Press P on the page: the Xmas title BGM starts and 17 cuts play on the bars (84 BPM waltz, one cut per bar ≈ 2.14 s),
   drawn on one 1280×720 canvas that is recorded with the music and POSTed to /save as promo.webm. */
{
const VW=1280,VH=720,P=document.createElement('canvas');P.width=VW;P.height=VH;
P.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;object-fit:contain;background:#000;z-index:9999';
const X=P.getContext('2d');
const BAR=3*60/84;
const ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3),back=k=>{k=Math.min(1,Math.max(0,k));const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const F=(w,s)=>`${w} ${s}px ${FONT}`;
let SEEDp=5;const rp=()=>(SEEDp=SEEDp*16807%2147483647)/2147483647;
const flakes=[...Array(90)].map(()=>({x:rp(),y:rp(),r:1+rp()*3,v:.03+rp()*.05,w:rp()*6}));
const covers={};SONGS.forEach(s=>{const i=new Image();i.src=art(s);covers[s.id]=i});

/* ---- drawing kit ---- */
function bgRed(t){const g=X.createRadialGradient(VW/2,VH*.45,60,VW/2,VH*.45,VW*.75);g.addColorStop(0,'#e0263a');g.addColorStop(1,'#5a0716');X.fillStyle=g;X.fillRect(0,0,VW,VH);
  X.fillStyle='rgba(255,255,255,.07)';for(let y=0;y<VH;y+=26)for(let x=(y/26%2)*13;x<VW;x+=26){X.beginPath();X.arc(x+(t*8)%26,y,2.2,0,7);X.fill()}}
function bgNavy(t){const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#0b1240');g.addColorStop(1,'#1c2f8a');X.fillStyle=g;X.fillRect(0,0,VW,VH)}
function snow(t){X.fillStyle='rgba(255,255,255,.85)';X.beginPath();for(const f of flakes){const y=((f.y+t*f.v)%1)*VH,x=(f.x+Math.sin(t*.8+f.w)*.012)*VW;X.moveTo(x+f.r,y);X.arc(x,y,f.r,0,7)}X.fill()}
function txt(s,x,y,size,col,k=1,stroke=10,align='center'){if(k<=0)return;const sc=back(k);X.save();X.translate(x,y);X.scale(sc,sc);X.globalAlpha=Math.min(1,k*3);X.font=F(900,size);X.textAlign=align;X.textBaseline='middle';X.lineJoin='round';
  if(stroke){X.lineWidth=stroke;X.strokeStyle='#17213f';X.strokeText(s,0,0)}X.fillStyle=col;X.fillText(s,0,0);X.restore()}
function pill(s,x,y,size,bg,fg,k=1){if(k<=0)return;X.save();X.font=F(900,size);const w=X.measureText(s).width+size*1.4,h=size*1.7,sc=back(k);X.translate(x,y);X.scale(sc,sc);X.globalAlpha=Math.min(1,k*3);
  X.fillStyle='#17213f';X.beginPath();X.roundRect(-w/2,-h/2+5,w,h,h/2);X.fill();X.fillStyle=bg;X.beginPath();X.roundRect(-w/2,-h/2,w,h,h/2);X.fill();X.lineWidth=4;X.strokeStyle='#17213f';X.stroke();
  X.fillStyle=fg;X.textAlign='center';X.textBaseline='middle';X.fillText(s,0,1);X.restore()}
function rat(L,mood,t,x,y,sz,extra){const o=Object.assign(pose(mood,t),L,extra||{});R3.put(X,o,448,x-sz/2,y-sz/2,sz,sz)}
function shadow(x,y,w){X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(x,y,w,w*.18,0,0,7);X.fill()}
const looks=CHARS.map(c=>uni({ch:c.id,fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'},'xmas'));
const pip=k=>uni(Object.assign({ch:'pip',fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'},k||{}),'xmas');

/* ---- gameplay cuts drive the real game on the hidden play canvas, then copy it in ---- */
const GV=$('#cv');
function playCut(id,dif,at,robot){endGame();sel=SONGS.findIndex(s=>s.id==id);diff=dif;auto=1;show('play');startGame();const g=G,B=g.B;
  /* jump into the middle of the song: earlier notes count as already hit */
  g.t0=ac.currentTime-at-g.lat;let c=0;for(const n of g.notes)if(n.t<at){n.j='P';n.done=1;if(n.e)n.tj='P';c++;g.cnt.P++;g.pts++}g.combo=g.max=c;g.gauge=88;
  g.i=g.ev.findIndex(e=>e.t>=at);if(g.i<0)g.i=g.ev.length;if(!robot){g.demo=1;g.ulook=uni(look,'xmas')}}
function blitGame(){X.drawImage(GV,0,0,VW,VH)}

/* five live-rendered rats dancing in a row (sharper than the in-game sprite sheet) */
function danceRow(t){for(let i=0;i<5;i++){const x=VW/2+(i-2)*215,a=t*Math.PI*2/(BAR/3)+i*.9;shadow(x,660,85);rat(looks[i],'happy',t,x,540,330,{T:t*3,Y:.45+.55*Math.sin(a),B:Math.abs(Math.sin(a*2))*.32,A:-.15,E:1})}}
/* rising ticks that follow the eased gauge fill (1.1 s) */
function gaugeSfx(){const b=makeBus('se'),t0=ac.currentTime+.01;for(let i=1;i<=22;i++){const k=i/22,dt=1.1*(1-Math.cbrt(1-k));tone(t0+dt,62+k*26,.05,b.sfx,{w:'square',v:.22,cut:5200,a:.002,s:.4,r:.03})}
  [84,88,91,96].forEach((n,i)=>tone(t0+1.1+i*.05,n,.14,b.sfx,{w:'triangle',v:.4,cut:7000,a:.002,s:.5,r:.12}));killBus(b,3)}
/* fire a sound once per cut when its time t passes s */
const fired=new Set();function at(t,s,fn){if(t>=s&&!fired.has(s)){fired.add(s);fn()}}
/* ---- ending: rays, confetti, fireworks, notes, five rats hopping on the beat ---- */
let RS=0;const SPB=60/174,CC=['#ffd23f','#5fe3ff','#ffffff','#7cff9b','#ff8ad8','#ffa63d'];
const confetti=[...Array(90)].map(()=>({x:rp(),y:rp(),v:.18+rp()*.25,r:rp()*6,w:6+rp()*8,c:CC[Math.floor(rp()*CC.length)],s:rp()*4}));
const FW=[[.16,.3],[.84,.26],[.3,.18],[.7,.36],[.1,.5],[.9,.48],[.5,.12],[.22,.42],[.78,.15]];
function outro(T){const OUT=3*BAR,rt=ac.currentTime-RS,b=Math.max(0,rt/SPB),ph=b%1,pulse=Math.pow(1-ph,3);
  bgRed(T);
  /* rotating rays */
  X.save();X.translate(VW/2,560);X.rotate(T*.35);X.fillStyle=`rgba(255,220,120,${.08+.05*pulse})`;for(let i=0;i<14;i++){X.rotate(Math.PI*2/14);X.beginPath();X.moveTo(0,0);X.lineTo(-90,-1200);X.lineTo(90,-1200);X.fill()}X.restore();
  /* fireworks every two beats */
  for(let n=Math.max(0,Math.floor(b/2)-1);n<=Math.floor(b/2);n++){const age=(b-n*2)*SPB;if(age<0||age>1)continue;const [fx,fy]=FW[n%FW.length],c=CC[n%CC.length],q=ease(age/.6);
    X.globalAlpha=Math.max(0,1-age);X.fillStyle=c;for(let j=0;j<18;j++){const a=j/18*Math.PI*2,r=150*q;X.beginPath();X.arc(fx*VW+Math.cos(a)*r,fy*VH+Math.sin(a)*r+age*age*60,4.5*(1-age*.6),0,7);X.fill()}X.globalAlpha=1}
  /* logo pulses on the beat */
  /* five rats: wave, then big jumps with a spin, then alternating hops, then a final pose */
  const sec=Math.min(2,Math.floor(T/BAR));
  for(let i=0;i<5;i++){const x=VW/2+(i-2)*215,sz=300,base=665;let h=0,Y=.35+.25*Math.sin(T*2+i),end=T>OUT-1.1;
    if(end){const k=ease((T-(OUT-1.1))/.35);h=60*k;Y=0}
    else if(sec==0){const q=b-i*.2;h=Math.abs(Math.sin(Math.PI*q))*70}
    else if(sec==1){const q=(b/2)%1;h=Math.sin(Math.PI*q)*115;Y=q*Math.PI*2+.3}
    else{const q=b+(i%2)*.5;h=Math.abs(Math.sin(Math.PI*q))*95;Y=.35*Math.sin(b*Math.PI)}
    const air=Math.min(1,h/60),sq=h<8?1-(8-h)/8*.14:1;
    X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(x,base,85*(1-air*.35),15*(1-air*.35),0,0,7);X.fill();
    X.save();X.translate(x,base-h);X.scale(2-sq-air*.05,sq+air*.06);rat(looks[i],end?'cheer':'happy',T,0,-sz*.42,sz,{Y,E:1,A:end?-.3:-.15});X.restore();
    /* notes floating up */
    for(let k=0;k<6;k++){const age=T-(i*.23+k*1.05);if(age<0||age>1.4)continue;X.globalAlpha=Math.max(0,1-age/1.4);X.font=F(900,34);X.fillStyle=CC[(i+k)%CC.length];X.textAlign='center';X.fillText(k%2?'♫':'♪',x+40+Math.sin(age*5+i)*18,base-sz*.8-age*120);X.globalAlpha=1}}
  /* logo and lines on top of the rats */
  X.save();X.translate(VW/2,150);const ls=1+.06*pulse;X.scale(ls,ls);txt('RATBEAT',0,0,150,'#ffd23f',Math.min(1,T/.4),18);X.restore();
  txt('69 songs · 5 rats · dress up · 1 file',VW/2,250,32,'#fff',(T-.25)/.3,8);
  pill('Made for the Ratspeak 1MB Game Challenge',VW/2,308,24,'#fff','#17213f',(T-BAR)/.3);
  /* confetti */
  for(const c of confetti){const y=((c.y+T*c.v)%1.1-.05)*VH,x=(c.x+Math.sin(T*1.3+c.s)*.02)*VW;X.save();X.translate(x,y);X.rotate(c.r+T*c.s);X.scale(1,Math.cos(T*4+c.s));X.fillStyle=c.c;X.fillRect(-c.w/2,-4,c.w,8);X.restore()}
  if(T>OUT-.8){X.fillStyle=`rgba(0,0,0,${Math.min(1,(T-(OUT-.8))/.7)})`;X.fillRect(0,0,VW,VH)}}
/* ---- the cuts (one per bar) ---- */
const N=n=>n.toLocaleString('en-US');
const CUTS=[
 /* 0 logo */ {d:(t)=>{bgRed(t);const k=t/BAR;
   [...'RATBEAT'].forEach((ch,i)=>txt(ch,VW/2-270+i*90,170+(t>0?Math.sin(t*6-i*.7)*Math.max(0,1-t)*10:0),132,i%2?'#ffd23f':'#ffffff',1,16));
   at(t,.05,squeak);txt('A rat-radio rhythm game',VW/2,290,34,'#fff',1,8);shadow(VW/2,660,130);rat(pip(),'cheer',t,VW/2,500,520,t<.6?{Y:0,B:0}:{Y:(t-.6)*3.4})}},
 /* 1 meet the rats */ {d:(t)=>{bgRed(t);txt('Meet the rats',VW/2,110,64,'#ffd23f',t/.35,12);
   CHARS.forEach((c,i)=>{const k=(t-.18-i*.2)/.35;if(k<=0)return;at(t,.18+i*.2,squeak);const x=VW/2+(i-2)*235,s=360*back(k);shadow(x,560,90);rat(looks[i],'happy',t+i,x,410,s);pill(c.name,x,610,26,'#fff','#17213f',k)})}},
 /* 2-4 dress up: hats, faces, outfits */
 ...[['hat',[1,4,3,7,6,8],'Dress up!'],['shirt',[1,6,11,9,10,7],'Mix & match']].map(([slot,ids,cap],ci)=>({d:(t)=>{
   bgNavy(t);const step=BAR/ids.length,i=Math.min(ids.length-1,Math.floor(t/step)),v=ids[i],L=slot=='shirt'?{shirt:v,neck:[1,7,11,3,9,10][i],fur:FURS[(i*2+1)%FURS.length][0],hat:0}:slot=='face'?{face:v,hat:0}:{hat:v};
   const list=slot=='hat'?HATS:slot=='face'?FACES:SHIRTS,pop=1-Math.min(1,(t-i*step)/.12);at(t,i*step,()=>ui(i?'pick':'open'));if(slot=='hat')L.face=[0,1,0,4,0,6][i];
   /* item cards on the left, the big rat on the right */
   ids.forEach((id,j)=>{const x=150+(j%2)*190,y=180+Math.floor(j/2)*170,on=j==i;X.save();X.translate(x,y);if(on)X.scale(1.08,1.08);X.fillStyle=on?'#ffd23f':'#fff8ec';X.strokeStyle='#17213f';X.lineWidth=4;X.beginPath();X.roundRect(-80,-70,160,140,22);X.fill();X.stroke();
     X.font='54px serif';X.textAlign='center';X.textBaseline='middle';X.fillText(list[id][1],0,-14);X.font=F(900,18);X.fillStyle='#17213f';X.fillText(list[id][0],0,44);X.restore()});
   shadow(860,650,170);rat(pip(L),'happy',t,860,410,640*(1+pop*.06),{Y:.35+Math.sin(t*2)*.35});
   pill(list[v][0],860,140,34,'#ffd23f','#17213f',1-pop*.5);txt(cap,VW/2,58,46,'#fff',ci?1:t/.3,10)}})),
 /* 5 songs */ {d:(t)=>{bgNavy(t);const S=SONGS;X.save();X.translate(VW/2,VH/2);X.rotate(-.12);
   for(let r=0;r<6;r++)for(let c=0;c<10;c++){const s=S[(r*10+c)%S.length],x=(c-5)*150+((t*90+(r%2)*75)%150),y=(r-3)*150+20;const im=covers[s.id];if(im.complete){X.drawImage(im,x,y,132,132)}}X.restore();
   at(t,0,()=>ui('open'));at(t,.25,()=>ui('ok'));X.fillStyle='rgba(11,18,64,.45)';X.fillRect(0,0,VW,VH);txt('69 songs',VW/2,300,120,'#ffd23f',t/.3,16);txt('7 genres',VW/2,430,72,'#fff',(t-.25)/.3,12);
   GENRES.forEach((g,i)=>pill(g.ic+' '+g.name,VW/2+(i-3)*175,560,22,g.col,'#fff',(t-.5-i*.08)/.3))}},
 /* 6-9 gameplay across genres */
 ...[['joy','hard',14,'🎄 Xmas'],['turkish','hard',12,'🎉 Variety']].map(([id,dif,at,lab],i)=>({play:1,start(){playCut(id,dif,at)},d:(t)=>{blitGame();pill(lab,150,VH-60,26,GN[SONGS[sel].g].col,'#fff',t/.25);
   if(i==0)txt('Feel the beat',VW/2,VH*.3,60,'#fff',(t-.1)/.3,12);else{txt('Tap or D F J K',VW/2,VH*.17,56,'#fff',(t-.1)/.3,12);[...'DFJK'].forEach((c,j)=>{const on=Math.floor(t*6)%4==j;pill(c,VW/2+(j-1.5)*110,VH*.17+72,on?40:34,on?'#ffd23f':'#fff','#17213f',(t-.2-j*.06)/.25)})}}})),
 /* 11 auto play robot */ {play:1,start(){playCut('cancan','hard',10,1)},d:(t)=>{blitGame();txt('Auto play 🤖',VW/2,VH*.3,60,'#5fe3ff',t/.3,12);pill('Watch the robot rat play',VW/2,VH*.3+70,24,'#fff','#17213f',(t-.2)/.3)}},
 /* full combo */ {fc:1,play:1,start(){playCut('korobeiniki','hard',30);G.fin=performance.now();fcStart(G)},d:(t)=>{blitGame()}},
 {fc:1,play:1,d:(t)=>{blitGame()}},
 /* the 1MB challenge */ {start(){endGame();loopSong(RES_B,0,RES_B.len,RES_SONG.inst,.6);RS=PV.t0},d:(t)=>{bgNavy(t);
   ['xmas','classic','stage','folk','kids','japan','meme'].forEach((k,i)=>{const im=img('bg-'+k);if(!im)return;const x=((i*260+t*120)%(7*260))-260;X.globalAlpha=.55;X.drawImage(im,x,470,250,141);X.globalAlpha=1});
   at(t,0,gaugeSfx);at(t,1.1,()=>ui('ok'));const kb=Math.round(437*ease(t/1.1));txt(kb+' KB',VW/2,220,150,'#ffd23f',t/.25,18);txt('the whole game, in one file',VW/2,330,36,'#fff',(t-.3)/.3,8);
   const w=700,x0=VW/2-w/2,k=ease(t/1.1);X.fillStyle='#17213f';X.beginPath();X.roundRect(x0-4,388,w+8,36,18);X.fill();X.fillStyle='#5fe3ff';X.beginPath();X.roundRect(x0,392,Math.max(28,w*.427*k),28,14);X.fill();
   X.font=F(900,18);X.fillStyle='#fff';X.textAlign='right';X.fillText('1 MB',x0+w-12,406);pill('No audio files · all music synthesized live',VW/2,700-24,20,'#fff','#17213f',(t-.6)/.3)}},
 /* outro: three bars, one continuous dance on the result song's beat */
 ...[0,1,2].map(k=>({cont:k,d:(t)=>{if(!k)at(t,0,goSfx);outro(t+k*BAR)}})),
];

/* ---- run: start the BGM, follow its clock, cut on every bar, record ---- */
let T0=0,cur=-1,rec=null,chunks=[],done=null;
function tick(){if(T0==null)return;requestAnimationFrame(tick);const tt=ac.currentTime-T0;if(tt<0){CUTS[0].d(0);snow(0);return}
  const i=Math.floor(tt/BAR);if(i>=CUTS.length){finish();return}
  if(i!=cur){cur=i;fired.clear();const now=ac.currentTime;GRP.bgm.gain.cancelScheduledValues(now);GRP.bgm.gain.setTargetAtTime(CUTS[i].play?0:1,now,.03);CUTS[i].start&&CUTS[i].start()}
  const t=tt-i*BAR;CUTS[i].d(t);if(!CUTS[i].start&&!CUTS[i].fc)snow(tt);
  /* a quick white flash on every cut */
  if(t<.12&&i>0&&!CUTS[i].cont){X.fillStyle=`rgba(255,255,255,${(1-t/.12)*.55})`;X.fillRect(0,0,VW,VH)}}
function finish(){if(T0==null)return;T0=null;X.fillStyle='#000';X.fillRect(0,0,VW,VH);setTimeout(()=>{rec&&rec.state!='inactive'&&rec.stop();stopPreview();endGame()},250)}
async function run(record){
  theme='xmas';TH=PAL.xmas;applyTheme&&applyTheme();toResult=()=>{};
  initAudio();await ac.resume();
  /* BGM + sound effects; game music is cut to hit sounds only in playCut. Nothing goes to the speakers while recording */
  GRP.game.gain.value=1;GRP.se.gain.value=1;GRP.bgm.gain.value=1;se=1;hitv=130;
  document.body.append(P);cur=-1;CUTS[0].d(0);snow(0);
  if(record){const dest=ac.createMediaStreamDestination();master.disconnect();master.connect(dest);
    const st=new MediaStream([...P.captureStream(30).getVideoTracks(),...dest.stream.getAudioTracks()]);
    rec=new MediaRecorder(st,{mimeType:'video/webm;codecs=vp9,opus',videoBitsPerSecond:10e6,audioBitsPerSecond:192e3});chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
    done=new Promise(r=>rec.onstop=async()=>{const b=new Blob(chunks,{type:'video/webm'});const res=await fetch('/save?n=promo.webm',{method:'POST',body:b});r(await res.text())});rec.start(500)}
  stopPreview();loopSong(XTT_B,0,XTT_B.len,XMAS_TTL.inst,.8);T0=PV.t0;requestAnimationFrame(tick);
  return record?done:'playing'}
window.__promo={run,len:()=>CUTS.length*BAR,bars:()=>XTT_B.len/BAR};
addEventListener('keydown',e=>{if(e.key=='p'||e.key=='P'){e.stopImmediatePropagation();run(e.shiftKey)}},true);
}
