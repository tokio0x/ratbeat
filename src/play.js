/* ---------- play: a 3D highway, notes fly in from the horizon ---------- */
const PAL={normal:{sky1:'#040a24',sky2:'#0c2c86',floor:'#030818',road:'#0a1744',road2:'#0e2160',edge:'#5fe3ff',sep:'rgba(95,227,255,.28)',n1:'#5fe3ff',n2:'#ffffff',x:'#ffd23f',hold:'rgba(95,227,255,.45)',cube:'#2f6bff',acc:'#0052ff'},
 xmas:{sky1:'#10020a',sky2:'#6a0f20',floor:'#07140d',road:'#0e2a1b',road2:'#143a25',edge:'#ffd23f',sep:'rgba(255,210,63,.26)',n1:'#ff4f5e',n2:'#ffffff',x:'#ffd23f',hold:'rgba(255,90,100,.45)',cube:'#2fbf6b',acc:'#e0263a'}};
let TH=PAL[theme]||PAL.normal;
const cv=$('#cv'),cx=cv.getContext('2d');let W=0,H=0;
function fit(){const d=Math.min(1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',()=>{if(scr=='play')fit()});
const WIN=[.045,.09,.14],JC={P:'#ffd23f',Gr:'#5fe3ff',Gd:'#ff7aa2',M:'#8090b8'},JT={P:'PERFECT',Gr:'GREAT',Gd:'GOOD',M:'MISS'};
const FONT='RM,"Avenir Next","Hiragino Sans","Arial Rounded MT Bold",system-ui,sans-serif';
const touch=matchMedia('(pointer:coarse)').matches;
const latency=()=>off/1000+(ac.outputLatency||ac.baseLatency||0);
const BUBS=['Nice!','Keep going!','Squeak!','So good!','On fire!','Wow!'];
function geo(){const land=W>=H*1.1,jy=land?H-Math.max(H*.17,72):H*.8,hy=H*(land?.2:.26),fw=Math.min(land?Math.min(W*.58,H*1.25):W-16,780);return{land,jy,hy,fw,cx:W/2,K:3.4}}
function prj(g,X,z){const s=1/(1+g.K*z),s1=1/(1+g.K);return[g.cx+X*g.fw/2*s,g.jy-(g.jy-g.hy)*(1-s)/(1-s1),s]}
function quad(g,x0,x1,z0,z1){const a=prj(g,x0,z0),b=prj(g,x1,z0),c=prj(g,x1,z1),d=prj(g,x0,z1);cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.lineTo(c[0],c[1]);cx.lineTo(d[0],d[1]);cx.closePath()}
const LX=L=>-1+L*.5;
/* painted genre backdrops and the five-rat dance sheet (8 frames × 5 rats, 112px cells) */
const IMG={};function img(k){const s=ASSET[k];if(!s)return null;if(!IMG[k]){const i=new Image();i.src=s;IMG[k]=i}const i=IMG[k];return i.complete&&i.naturalWidth?i:null}
const DF=8,DS=96;function dance(x,X,Y,sz,t,row){const d=img('dance');if(!d)return;const f=Math.floor(t/110)%DF;x.drawImage(d,f*DS,row*DS,DS,DS,X,Y,sz,sz)}
const spr=s=>{const c=document.createElement('canvas');c.width=c.height=s;return c},SPR={me:spr(200),fr:spr(96)};
/* gradients depend only on size, theme and song colour: build them once */
function grads(g,gm){const k=W+'x'+H+theme+g.song.hue;if(g.gk==k)return g.GR;g.gk=k;const hue=g.song.hue,R={};
  R.sky=cx.createLinearGradient(0,0,0,gm.hy);R.sky.addColorStop(0,TH.sky1);R.sky.addColorStop(1,TH.sky2);
  R.glow=cx.createRadialGradient(gm.cx,gm.hy,0,gm.cx,gm.hy,W*.5);R.glow.addColorStop(0,hue+'aa');R.glow.addColorStop(1,hue+'00');
  R.road=cx.createLinearGradient(0,gm.hy,0,H);R.road.addColorStop(0,TH.road2);R.road.addColorStop(1,TH.road);
  R.flash=cx.createLinearGradient(0,gm.jy,0,gm.hy);R.flash.addColorStop(0,'rgba(255,255,255,.3)');R.flash.addColorStop(1,'rgba(255,255,255,0)');
  R.shade=cx.createLinearGradient(0,gm.hy,0,H);R.shade.addColorStop(0,'rgba(4,6,20,.2)');R.shade.addColorStop(1,'rgba(4,6,20,.74)');
  R.top=cx.createLinearGradient(0,0,0,110);R.top.addColorStop(0,'rgba(4,6,20,.55)');R.top.addColorStop(1,'rgba(4,6,20,0)');
  R.prog=cx.createLinearGradient(70,0,W-46,0);R.prog.addColorStop(0,TH.acc);R.prog.addColorStop(1,hue);return g.GR=R}
/* a cheap glow: a wide faint stroke under the line instead of shadowBlur */
function glowLine(a,c,col,w,gw){cx.strokeStyle=col;cx.globalAlpha=.22;cx.lineWidth=w+gw;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(c[0],c[1]);cx.stroke();cx.globalAlpha=1;cx.lineWidth=w;cx.stroke()}
function startGame(){
  initAudio();fit();$('#pause').hidden=true;img('bg-'+SONGS[sel].g);img('dance');
  const song=SONGS[sel],B=BUILT[song.id],notes=chart(B,diff).map(n=>Object.assign({j:0},n)),ids=new Set(notes.map(n=>n.id)),ev=B.ev.slice();
  B.mel.forEach((m,i)=>{if(auto||!ids.has(i))ev.push({t:m.t,k:'mel',n:m.n,d:m.d})});
  for(let q=0;q<4;q++)ev.push({t:-4*B.spb+q*B.spb,k:'hat',v:q?.7:1});
  if(auto)notes.forEach(n=>ev.push({t:n.t,k:'hit',l:n.l}));
  ev.sort((a,b)=>a.t-b.t);
  let r=7;const R=()=>(r=r*16807%2147483647)/2147483647;
  G={song,B,notes,ev,i:0,bus:makeBus('game'),t0:ac.currentTime+.5+4*B.spb,diff,auto,speed,lat:latency(),
    p:0,cnt:{P:0,Gr:0,Gd:0,M:0},fast:0,slow:0,combo:0,max:0,pts:0,gauge:40,fx:[],flash:[0,0,0,0],dn:[0,0,0,0],mf:[0,0,0,0],ct:0,ms:null,lj:null,fin:0,N:notes.length+notes.filter(n=>n.e).length,hold:[null,null,null,null],
    cubes:[...Array(18)].map(()=>({x:(R()<.5?-1:1)*(1.35+R()*2.2),z:R(),h:.15+R()*.5,c:R()})),flakes:[...Array(60)].map(()=>({x:R(),y:R(),r:1+R()*2.4,v:.04+R()*.06})),paused:0,cd:0,flook:friendLook()};G.ulook=auto?robo(uni(look,theme)):uni(look,theme);G.flu=uni(G.flook,theme);
  requestAnimationFrame(frame);
}
function endGame(){if(!G)return;G.stop=true;if(ac.state!='running')ac.resume();killBus(G.bus,.2);G=null;$('#pause').hidden=true}
/* while paused the song clock stands still at the pause point (audio keeps running, so setting previews can sound) */
const nowT=()=>(G.paused?G.pa:ac.currentTime)-G.t0-G.lat;
function mark(n,gr,dt,tail){
  const g=G;if(tail){n.tj=gr;n.done=1}else{n.j=gr;if(!n.e)n.done=1}g.cnt[gr]++;
  if(gr=='M'){g.combo=0;g.gauge=Math.max(0,g.gauge-6);g.mf[n.l]=performance.now()}
  else{g.combo++;g.ct=performance.now();if(g.combo%10==0)g.bub={t:g.ct,n:g.combo,s:g.auto?'Beep boop!':g.combo%50==0?'Amazing! 🎉':BUBS[(g.combo/10)%BUBS.length]};if(g.combo%50==0){g.ms={t:g.ct,n:g.combo};if(ac)[0,.07,.14].forEach((s,i)=>tone(ac.currentTime+s,88+[0,4,7][i],.18,g.bus.sfx,{w:'square',v:.09,cut:7000}))}g.max=Math.max(g.max,g.combo);g.pts+=gr=='P'?1:gr=='Gr'?.7:.3;g.gauge=Math.min(100,g.gauge+(gr=='P'?2:gr=='Gr'?1.4:.4));if(gr!='P')dt<0?g.fast++:g.slow++;g.fx.push({t:performance.now(),l:n.l,c:JC[gr]})}
  g.lj={g:gr,t:performance.now(),fs:gr=='P'||gr=='M'?'':dt<0?'FAST':'SLOW'};
}
function press(L){
  if(!G||G.fin||G.paused||G.auto)return;G.dn[L]=1;G.flash[L]=performance.now();hitSound(L,ac.currentTime,G.bus);
  const tj=nowT();let hit=null;
  for(let i=G.p;i<G.notes.length;i++){const n=G.notes[i];if(n.t-tj>WIN[2])break;if(n.j||n.l!=L)continue;if(Math.abs(tj-n.t)<=WIN[2]){hit=n;break}}
  if(!hit)return;G.hopT=performance.now();
  const dt=tj-hit.t,a=Math.abs(dt);mark(hit,a<=WIN[0]?'P':a<=WIN[1]?'Gr':'Gd',dt);
  if(hit.e){const hg=ac.createGain();hg.connect(G.bus.mel);hit.hg=hg;hit.h=1;G.hold[L]=hit;lead(ac.currentTime,hit.n,hit.e-tj+.15,{mel:hg},G.song.inst,0)}
  else if(!hit.x)lead(ac.currentTime,hit.n,Math.max(.12,hit.d),G.bus,G.song.inst,0);
}
function endHold(n,ok){const g=G;n.h=0;if(g.hold[n.l]==n)g.hold[n.l]=null;if(!ok&&n.hg)n.hg.gain.setTargetAtTime(0,ac.currentTime,.04);mark(n,ok?'P':'M',0,1);if(ok)g.hopT=performance.now()}
function release(L){if(G)G.dn[L]=0;if(!G||G.paused||G.auto)return;const n=G.hold[L];if(!n||!n.h)return;endHold(n,nowT()>=n.e-.15)}
const PTR={};
cv.addEventListener('pointerdown',e=>{if(!G||G.paused)return;e.preventDefault();const g=geo(),r=cv.getBoundingClientRect();const L=Math.max(0,Math.min(3,Math.floor((e.clientX-r.left-(g.cx-g.fw/2))/(g.fw/4))));PTR[e.pointerId]=L;try{cv.setPointerCapture(e.pointerId)}catch(_){}press(L)});
const up=e=>{if(e.pointerId in PTR){const L=PTR[e.pointerId];delete PTR[e.pointerId];release(L)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

/* ---------- pause ---------- */
function pauseGame(){const g=G;if(!g||g.paused||g.fin)return;g.pa=ac.currentTime;g.paused=1;g.cd=0;killBus(g.bus,.04);
  for(const n of g.hold)if(n&&n.h)endHold(n,1);for(const k in PTR)delete PTR[k];
  syncSettings();$('#pause').hidden=false;$('#pResume').focus()}
function resumeGame(){const g=G;if(!g||!g.paused||g.cd)return;$('#pause').hidden=true;g.cd=performance.now();initAudio();
  setTimeout(()=>{if(G!=g)return;/* replay from the pause point: rewind the event cursor, shift the clock, fresh bus */
    let i=g.ev.findIndex(e=>g.t0+e.t>=g.pa-.001);g.i=i<0?g.ev.length:i;g.t0+=ac.currentTime-g.pa+.05;g.bus=makeBus('game');g.paused=0;g.cd=0},1500)}
$('#pzBtn').onclick=e=>{e.stopPropagation();if(G&&G.paused)resumeGame();else pauseGame()};
$('#pResume').onclick=resumeGame;
$('#pRetry').onclick=()=>{endGame();ac.resume();startPlay()};
$('#pMenu').onclick=()=>{endGame();ac.resume();goSelect()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scr=='play')pauseGame()});

function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function frame(){
  if(!G)return;requestAnimationFrame(frame);
  const g=G,tj=nowT(),pn=performance.now(),gm=geo(),zps=.12+g.speed*.2,u=Math.min(W,H)/600,ph=((tj/g.B.dspb)%1+1)%1,beat=tj>0?Math.pow(1-ph,3):0,hue=g.song.hue;
  if(!g.paused){for(let i=g.p;i<g.notes.length;i++){const n=g.notes[i];if(n.t>tj)break;if(!n.j){if(g.auto){g.flash[n.l]=pn;g.hopT=pn;mark(n,'P',0);if(n.e){n.h=1;g.hold[n.l]=n}}else if(tj-n.t>WIN[2]){mark(n,'M',0);if(n.e)mark(n,'M',0,1)}}else if(n.h){if(tj>=n.e)endHold(n,1);else g.flash[n.l]=pn}}
    while(g.p<g.notes.length&&g.notes[g.p].done)g.p++}
  /* sky, horizon glow, floor */
  const GR=grads(g,gm),bi=img('bg-'+g.song.g);
  if(bi){const hz=.34,iw=bi.width,ih=bi.height,s=Math.max(W/iw,gm.hy/(hz*ih));cx.fillStyle=TH.floor;cx.fillRect(0,gm.hy,W,H-gm.hy);cx.drawImage(bi,(W-iw*s)/2,gm.hy-hz*ih*s,iw*s,ih*s);
    cx.fillStyle=GR.shade;cx.fillRect(0,gm.hy,W,H-gm.hy);cx.fillStyle=GR.top;cx.fillRect(0,0,W,110);cx.globalAlpha=.45;cx.fillStyle=GR.glow;cx.fillRect(0,0,W,gm.jy);cx.globalAlpha=1}
  else{cx.fillStyle=GR.sky;cx.fillRect(0,0,W,gm.hy+1);cx.fillStyle=TH.floor;cx.fillRect(0,gm.hy,W,H-gm.hy);cx.fillStyle=GR.glow;cx.fillRect(0,0,W,gm.jy)}
  /* beat lines run toward you across the whole floor */
  const b0=Math.floor(tj/g.B.dspb);
  for(let b=b0;b<b0+12;b++){const z=(b*g.B.dspb-tj)*zps;if(z<-.05||z>1)continue;const a=prj(gm,-6,z),c=prj(gm,6,z);cx.strokeStyle=hue;cx.globalAlpha=(1-z)*.35*(b%4==0?1.6:1);cx.lineWidth=1+2*a[2];cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(c[0],c[1]);cx.stroke()}
  cx.globalAlpha=1;
  /* floating cubes (presents in XMAS) beside the road */
  for(const c of bi?g.cubes.slice(0,8):g.cubes){if(!g.paused){c.z-=zps/60;if(c.z<-.1){c.z=1;c.c=Math.random()}}if(c.z>1)continue;const p=prj(gm,c.x,c.z),s=p[2]*gm.fw*.09*(1+beat*.15),y=p[1]-s*(1.2+c.h*3)-beat*8*p[2];
    cx.globalAlpha=Math.min(1,(1-c.z)*1.6);cx.fillStyle=theme=='xmas'?(c.c<.5?'#e0263a':'#2fbf6b'):c.c<.5?TH.cube:hue;cx.fillRect(p[0]-s/2,y,s,s);
    if(theme=='xmas'){cx.fillStyle='#ffd23f';cx.fillRect(p[0]-s*.08,y,s*.16,s);cx.fillRect(p[0]-s/2,y+s*.42,s,s*.16)}else{cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(p[0]-s/2,y,s,s*.18)}}
  cx.globalAlpha=1;
  /* the road */
  quad(gm,-1.04,1.04,-.2,1);cx.fillStyle=GR.road;cx.fill();
  for(let L=0;L<4;L++){const f=Math.max(g.dn[L]?.5:0,1-(pn-g.flash[L])/200),mf=g.mf[L]?Math.max(0,1-(pn-g.mf[L])/280):0;if(f>0){quad(gm,LX(L),LX(L)+.5,0,.7);cx.globalAlpha=f;cx.fillStyle=GR.flash;cx.fill();cx.globalAlpha=1}
    if(mf>0){quad(gm,LX(L)+.02,LX(L)+.48,-.03,.14);cx.globalAlpha=mf*.5;cx.fillStyle='#ff3355';cx.fill();cx.globalAlpha=1}}
  for(let L=1;L<4;L++){const a=prj(gm,LX(L),-.2),c=prj(gm,LX(L),1);cx.strokeStyle=TH.sep;cx.lineWidth=2;cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(c[0],c[1]);cx.stroke()}
  for(const X of[-1.04,1.04]){const a=prj(gm,X,-.2),c=prj(gm,X,1);glowLine(a,c,TH.edge,3+beat*3,12)}
  /* notes */
  for(let i=g.p;i<g.notes.length;i++){
    const n=g.notes[i],z=(n.t-tj)*zps;if(z>1.02)break;if(n.done)continue;
    const fade=z>.8?Math.max(0,(1.02-z)/.22):1,col=n.x?TH.x:n.l==1||n.l==2?TH.n2:TH.n1,x0=LX(n.l)+.035,x1=LX(n.l)+.465;cx.globalAlpha=fade;
    if(n.e){const zt=Math.min(1.02,(n.e-tj)*zps),zh=n.h?0:z;if(zt>zh){quad(gm,x0+.09,x1-.09,Math.max(zh,-.012),zt);cx.fillStyle=n.h?col:TH.hold;cx.globalAlpha=fade*(n.h?.55+.25*Math.sin(pn/60):1);cx.fill();cx.globalAlpha=fade;if(zt<1){quad(gm,x0+.04,x1-.04,zt-.012,zt+.012);cx.fillStyle=col;cx.fill()}}if(n.h)continue}
    if(z<-.03)continue;
    quad(gm,x0,x1,z-.02,z+.02);cx.fillStyle=col;cx.fill();cx.strokeStyle='#17213f';cx.lineWidth=2;cx.stroke();
    quad(gm,x0+.06,x1-.06,z-.004,z+.006);cx.fillStyle=n.l==1||n.l==2?'rgba(0,0,0,.25)':'rgba(255,255,255,.6)';cx.fill();
  }
  cx.globalAlpha=1;
  /* judge line and rat-ear receptors */
  {const a=prj(gm,-1.04,0),c=prj(gm,1.04,0);glowLine(a,c,TH.edge,9,14+beat*16);cx.strokeStyle='#fff';cx.lineWidth=5;cx.stroke()}
  const rad=Math.min(gm.fw/8*.62,34);
  for(let L=0;L<4;L++){const[x,y]=prj(gm,LX(L)+.25,0),f=Math.max(0,1-(pn-g.flash[L])/160),dn=g.dn[L]||f>.45,yy=y+rad*.95+(dn?rad*.12:0);
    if(f>0||g.dn[L]){cx.globalAlpha=Math.max(f,.45)*.55;cx.fillStyle=TH.edge;cx.beginPath();cx.ellipse(x,yy,rad*1.4,rad*1.12,0,0,7);cx.fill();cx.globalAlpha=1}
    cx.fillStyle='#b9a89a';cx.strokeStyle='#17213f';cx.lineWidth=3;for(const s of[-1,1]){cx.beginPath();cx.arc(x+s*rad*.72,yy-rad*.78,rad*.42,0,7);cx.fill();cx.stroke()}
    cx.fillStyle='#ff9ab5';for(const s of[-1,1]){cx.beginPath();cx.arc(x+s*rad*.72,yy-rad*.78,rad*.22,0,7);cx.fill()}
    cx.fillStyle=f>0?TH.acc:'#1b2550';cx.beginPath();cx.ellipse(x,yy,rad*(dn?.95:1),rad*(dn?.72:.82),0,0,7);cx.fill();cx.stroke();
    cx.fillStyle='#fff';cx.font=`900 ${Math.round(rad*.62)}px ${FONT}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(touch?'♪':'DFJK'[L],x,yy+1)}
  g.fx=g.fx.filter(e=>pn-e.t<380);
  cx.globalCompositeOperation='lighter';for(const e of g.fx){const p=(pn-e.t)/380;quad(gm,LX(e.l)+.05+p*.08,LX(e.l)+.45-p*.08,0,.55-p*.25);cx.globalAlpha=(1-p)*(1-p)*.38;cx.fillStyle=e.c;cx.fill()}cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  for(const e of g.fx){const p=(pn-e.t)/380,[x,y]=prj(gm,LX(e.l)+.25,0);cx.strokeStyle=e.c;cx.globalAlpha=1-p;cx.lineWidth=5*(1-p)+1;cx.beginPath();cx.ellipse(x,y,20+p*gm.fw*.12,(20+p*gm.fw*.12)*.45,0,0,7);cx.stroke();
    cx.fillStyle=e.c;for(let k=0;k<8;k++){const an=k*.785+e.t,d=p*gm.fw*(k%2?.07:.11),s=k%2?4:6;cx.fillRect(x+Math.cos(an)*d-s/2,y-Math.abs(Math.sin(an))*d*1.4-s/2-p*p*10,s,s)}cx.globalAlpha=1}
  /* snow in XMAS */
  if(theme=='xmas'){cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();for(const f of g.flakes){if(!g.paused){f.y+=f.v/60;if(f.y>1){f.y=0;f.x=Math.random()}}const X=f.x*W,Y=f.y*H;cx.moveTo(X+f.r,Y);cx.arc(X,Y,f.r,0,7)}cx.fill()}
  /* your rat dances beside the road */
  const side=gm.land?(W-gm.fw)/2:0;
  if(R3){if(!(pn-g.rT<33)){g.rT=pn;const mood=g.lj&&g.lj.g=='M'&&pn-g.lj.t<700?'sad':g.combo>=10?'happy':'idle',hop=g.hopT?Math.max(0,1-(pn-g.hopT)/220):0,o=Object.assign(pose(mood,pn/1000),g.ulook);o.B=(tj>0?(1-ph)*(1-ph)*.12:0)+hop*.3;o.A=.3-.3*beat;
      const sx=SPR.me.getContext('2d');sx.clearRect(0,0,200,200);R3.put(sx,o,200,0,0)}
    if(gm.land&&side>110){const sz=Math.min(side*.92,H*.38),x=side/2-sz/2,y=gm.hy+(gm.jy-gm.hy)*.56-sz/2;cx.drawImage(SPR.me,x,y,sz,sz);g.av={x,y,sz,l:1}}
    else{const sz=Math.min(W*.24,110);cx.drawImage(SPR.me,W-sz-4,88,sz,sz);g.av={x:W-sz-4,y:88,sz,l:0}}}
  /* HUD: title, score, a big progress track with a friend running to the cheese */
  const sc=Math.round(g.pts/g.N*1e6),p=Math.max(0,Math.min(1,tj/g.B.len));
  cx.textBaseline='top';cx.textAlign='left';cx.fillStyle='#fff';cx.font=`900 ${Math.max(15,19*u)}px ${FONT}`;cx.fillText(g.song.title,66,12);
  cx.fillStyle=DCOL[g.diff];cx.font=`900 13px ${FONT}`;cx.fillText(cap(g.diff)+' '+LV[g.song.id][g.diff],66,14+Math.max(18,22*u));
  cx.textAlign='right';cx.fillStyle='#fff';cx.font=`900 ${Math.max(22,30*u)}px ${FONT}`;if(g.auto&&!g.demo){cx.fillStyle=TH.edge;cx.fillText('🤖 AUTO',W-14,10)}else cx.fillText(String(sc).padStart(7,'0'),W-14,10);
  {const x0=70,x1=W-46,by=H<480?72:gm.land?68:64,bh=14,px=x0+(x1-x0)*p;
    rr(x0,by,x1-x0,bh,7);cx.fillStyle='rgba(255,255,255,.14)';cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2.5;cx.stroke();
    for(const k in g.B.start){const t=g.B.start[k]*g.B.bar/g.B.len;if(t>0&&t<1){cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(x0+(x1-x0)*t-1,by+3,2,bh-6)}}
    if(p>0){rr(x0+2,by+2,Math.max(8,(x1-x0-4)*p),bh-4,5);cx.fillStyle=GR.prog;cx.fill()}
    cx.font=`${bh*2}px serif`;cx.textAlign='left';cx.textBaseline='middle';cx.fillText('🧀',x1+4,by+bh/2+1);
    cx.font=`800 11px ${FONT}`;cx.fillStyle='rgba(255,255,255,.8)';cx.textAlign='right';cx.textBaseline='top';cx.fillText(mmss(Math.max(0,tj))+' / '+mmss(g.B.len),x1,by+bh+4);
    if(R3){if(!(pn-g.fT<50)){g.fT=pn;const fm=g.fin?'cheer':tj<0||g.paused?'idle':'run',o=Object.assign(pose(fm,pn/1000),g.flu);const sx=SPR.fr.getContext('2d');sx.clearRect(0,0,96,96);R3.put(sx,o,96,0,0)}
      const fs=gm.land?Math.min(62,H*.12):52;cx.drawImage(SPR.fr,px-fs*.55,by-fs*.78,fs,fs)}}
  /* gauge */
  {const gw=Math.min(gm.fw*.8,420),gx=gm.cx-gw/2,gy=H<480?H-9:H-16,gv=g.gauge/100;rr(gx,gy,gw,9,4.5);cx.fillStyle='rgba(255,255,255,.15)';cx.fill();rr(gx,gy,Math.max(9,gw*gv),9,4.5);cx.fillStyle=g.gauge>=70?TH.edge:'#ff7aa2';cx.fill();
    if(H>=480){cx.fillStyle='rgba(255,255,255,.75)';cx.font=`800 11px ${FONT}`;cx.textAlign='left';cx.textBaseline='bottom';cx.fillText('Mesh signal '+Math.round(g.gauge)+'%',gx,gy-2)}}
  cx.textAlign='center';cx.textBaseline='middle';
  /* landscape: combo above your rat, judgement below it (left column); portrait: the band above the road. Never on the notes */
  const av=g.av||{x:0,y:gm.jy,sz:0,l:0},hs=gm.land&&av.l,hx=hs?side/2:gm.cx-W*.22,jx=hs?hx:gm.cx+W*.1,cu=hs?Math.min(u,side/230):Math.min(u,(gm.hy-58)/110),
    bt=av.y+av.sz*.02-28*Math.max(.75,Math.min(1.25,av.sz/180)),my=hs?av.y+av.sz*.12-Math.max(40,58*cu):Math.max(64,gm.hy*.62),jyy=hs?av.y+av.sz*.97:my,jf=hs?Math.min(40*cu,side*.78/4.6):40*cu;
  if(g.combo>=2){cx.globalAlpha=.9;cx.fillStyle='#fff';cx.font=`900 ${Math.max(30,(hs?84:70)*cu)*(1+beat*.06+.2*Math.max(0,1-(pn-g.ct)/140))}px ${FONT}`;cx.lineWidth=6;cx.strokeStyle='rgba(23,33,63,.6)';cx.strokeText(g.combo,hx,my);cx.fillText(g.combo,hx,my);cx.font=`900 13px ${FONT}`;cx.fillStyle=TH.edge;cx.fillText('COMBO',hx,my+Math.max(22,42*cu));cx.globalAlpha=1}
  if(g.bub&&pn-g.bub.t<1400&&av.sz){const a=pn-g.bub.t,k=Math.min(1,a/180),sc=1+1.6*Math.pow(k-1,3)+.6*Math.pow(k-1,2),bs=Math.max(.75,Math.min(1.25,av.sz/180));
    const l1=g.bub.n+' combo!',l2=g.bub.s;cx.font=`900 ${Math.round(19*bs)}px ${FONT}`;const w1=cx.measureText(l1).width;cx.font=`800 ${Math.round(14*bs)}px ${FONT}`;const w=Math.max(w1,cx.measureText(l2).width)+26*bs,h=48*bs;
    /* landscape: beside the rat's head, tail pointing left at it; portrait: under the rat, tail pointing up */
    cx.save();cx.globalAlpha=Math.min(1,(1400-a)/250);
    if(av.l){cx.translate(av.x+av.sz*.74,av.y+av.sz*.3);cx.scale(sc,sc);cx.translate(w/2+10*bs,0)}else{cx.translate(av.x+av.sz*.45,av.y+av.sz+30*bs);cx.scale(sc,sc)}
    cx.fillStyle='#fff';cx.strokeStyle='#17213f';cx.lineWidth=3;cx.beginPath();cx.roundRect(-w/2,-h/2,w,h,h/2.4);
    if(av.l){cx.moveTo(-w/2,-7*bs);cx.lineTo(-w/2-12*bs,8*bs);cx.lineTo(-w/2,6*bs)}else{cx.moveTo(-8*bs,-h/2);cx.lineTo(4*bs,-h/2-13*bs);cx.lineTo(10*bs,-h/2)}
    cx.fill();cx.stroke();cx.fillStyle='#fff';if(av.l)cx.fillRect(-w/2-1,-6*bs,4,11*bs);else cx.fillRect(-7*bs,-h/2,16*bs,3);
    cx.textAlign='center';cx.textBaseline='middle';cx.font=`900 ${Math.round(19*bs)}px ${FONT}`;cx.fillStyle='#17213f';cx.fillText(l1,0,-9*bs);cx.font=`800 ${Math.round(14*bs)}px ${FONT}`;cx.fillStyle='#e5384a';cx.fillText(l2,0,12*bs);cx.restore()}
  if(g.lj&&pn-g.lj.t<600){const a=pn-g.lj.t,k=Math.min(1,a/160),s=1+.38*(1-k)*(1-k),sh=g.lj.g=='M'?Math.sin(a/18)*6*(1-k):0;cx.save();cx.globalAlpha=Math.min(1,(600-a)/160);cx.translate(jx+sh,jyy-k*6);cx.scale(s,s);cx.font=`900 ${Math.max(18,jf)}px ${FONT}`;cx.lineWidth=6;cx.strokeStyle='#17213f';cx.strokeText(JT[g.lj.g],0,0);cx.fillStyle=JC[g.lj.g];cx.fillText(JT[g.lj.g],0,0);if(g.lj.fs){cx.font=`900 14px ${FONT}`;cx.fillStyle=g.lj.fs=='FAST'?'#5fe3ff':'#ff7aa2';cx.fillText(g.lj.fs,0,-Math.max(22,34*cu))}cx.restore()}
  const big=(txt,c)=>{cx.font=`900 ${Math.max(44,84*u)}px ${FONT}`;cx.lineWidth=10;cx.strokeStyle='#17213f';cx.strokeText(txt,gm.cx,H*.42);cx.fillStyle=c;cx.fillText(txt,gm.cx,H*.42)};
  if(g.cd){const k=3-Math.floor((pn-g.cd)/500);if(k>0)big(String(k),'#fff')}
  else if(g.paused){}
  else if(tj<.35)big(tj<-g.B.spb*1.8?'READY':'GO!',tj<-g.B.spb*1.8?'#fff':'#ffd23f');
  if(!g.fin&&!g.paused&&tj>g.B.len+.4&&g.p>=g.notes.length){g.fin=pn;if(g.cnt.M==0&&!g.auto)fcStart(g)}
  if(g.fin){const t=pn-g.fin;if(g.fc)fcDraw(g,t,u);else{cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(0,H*.42-56,W,112);big('FINISH','#fff')}if(t>(g.fc?3600:2000))toResult()}
}

/* ---------- full combo: drum roll, crash, brass fanfare, fireworks, bouncing letters ---------- */
function fcStart(g){
  const ap=g.cnt.P==g.N;g.fc={ap,parts:[],next:450,rays:0};
  if(!ac)return;const b=makeBus('se'),t=ac.currentTime+.02;
  for(let i=0;i<14;i++){const k=i/14;nz(t+k*k*.5,.07,'bandpass',1800+k*1400,.8,.18+k*.5,b.drum)}
  const T=t+.55;kick(T,b.drum);nz(T,2.4,'highpass',3200,.4,.75,b.drum);nz(T,.5,'bandpass',600,.5,.6,b.drum);
  const bra=(s,n,d,v)=>{tone(T+s,n,d,b.sfx,{w:'sawtooth',v,cut:2800,a:.015,s:.85,r:.25,det:7});tone(T+s,n,d,b.sfx,{w:'square',v:v*.5,cut:3600,a:.01,s:.8,r:.25,det:-5})};
  [[0,67,.12],[.15,67,.12],[.3,67,.12],[.45,72,1.3]].forEach(([s,n,d])=>bra(s,n,d,.3));
  [[.45,60],[.45,64],[.45,55]].forEach(([s,n])=>bra(s,n,1.3,.16));
  [[1.05,76],[1.2,79],[1.35,84]].forEach(([s,n])=>bra(s,n,s==1.35?1.1:.14,.26));
  if(ap)[[1.35,88],[1.35,91]].forEach(([s,n])=>bra(s,n,1.1,.12));
  kick(T+1.35,b.drum);nz(T+1.35,1.8,'highpass',4200,.4,.5,b.drum);
  for(let i=0;i<10;i++)tone(T+1.5+i*.06,96+[0,4,7,12,16][i%5],.1,b.sfx,{w:'square',v:.12,cut:8000});
  if(theme=='xmas')for(let i=0;i<12;i++)tamb(T+.45+i*.12,b.hit);
  killBus(b,6);
}
function fcBurst(g){
  const x=W*(.12+Math.random()*.76),y=H*(.12+Math.random()*.3),pal=g.fc.ap?['#ff4f8a','#ffd23f','#5fe3ff','#7ee08a','#b58cff','#fff']:theme=='xmas'?['#ffd23f','#e0263a','#2fbf6b','#fff']:['#ffd23f','#5fe3ff','#fff','#6b9bff'],c=pal[Math.random()*pal.length|0],n=46;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,v=2.4+Math.random()*2.2;g.fc.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:Math.random()<.2?'#fff':c,s:2+Math.random()*2})}
  if(ac)sfx((t,b)=>{nz(t,.35,'lowpass',900,.7,.5,b.drum);nz(t+.03,.6,'highpass',5000,.3,.18,b.drum)});
}
function fcDraw(g,t,u){
  const F=g.fc,cxw=W/2,cy=H*.42,txt=F.ap?'ALL PERFECT':'FULL COMBO';
  /* white flash on the crash, then a gold wash */
  if(t>500&&t<1000){cx.fillStyle=`rgba(255,255,255,${(1-(t-500)/500)*.9})`;cx.fillRect(0,0,W,H)}
  cx.fillStyle=`rgba(10,14,40,${Math.min(.5,t/900)})`;cx.fillRect(0,0,W,H);
  /* sunburst */
  if(t>500){cx.save();cx.translate(cxw,cy);cx.rotate(t/2400);const R=Math.max(W,H),a=Math.min(1,(t-500)/400)*.22;
    for(let i=0;i<16;i++){cx.rotate(Math.PI/8);cx.beginPath();cx.moveTo(0,0);cx.lineTo(R,-R*.12);cx.lineTo(R,R*.12);cx.closePath();cx.fillStyle=F.ap?`hsla(${(i*45+t/6)%360},100%,65%,${a})`:`rgba(255,210,63,${a})`;cx.fill()}cx.restore()}
  /* fireworks */
  if(t>500)while(F.next<t){fcBurst(g);F.next+=F.ap?260:340}
  cx.globalCompositeOperation='lighter';
  for(const p of F.parts){p.x+=p.vx*u*1.6;p.y+=p.vy*u*1.6;p.vy+=.06;p.vx*=.985;p.l-=.013;if(p.l<=0)continue;cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s*u*1.4,0,7);cx.fill()}
  cx.globalCompositeOperation='source-over';cx.globalAlpha=1;F.parts=F.parts.filter(p=>p.l>0);
  /* the letters drop in one by one with an elastic bounce, then keep waving */
  const fs=Math.max(40,Math.min(W/(txt.length*.62),92*u));cx.font=`900 ${fs}px ${FONT}`;cx.textAlign='center';cx.textBaseline='middle';
  const ws=[...txt].map(c=>cx.measureText(c).width),tw=ws.reduce((a,b)=>a+b,0);let x=cxw-tw/2;
  [...txt].forEach((ch,i)=>{const k=Math.max(0,Math.min(1,(t-500-i*55)/520));if(k<=0){x+=ws[i];return}
    const s=1-Math.exp(-6*k)*Math.cos(11*k),y=cy-(1-k)*H*.35+Math.sin(t/170+i*.6)*6*u*k,col=F.ap?`hsl(${(i*32+t/4)%360},100%,62%)`:i%2?'#ffd23f':'#ffe680';
    cx.save();cx.translate(x+ws[i]/2,y);cx.scale(s,s);cx.rotate(Math.sin(t/240+i)*.06);cx.lineWidth=fs*.16;cx.lineJoin='round';cx.strokeStyle='#17213f';cx.strokeText(ch,0,0);cx.fillStyle=col;cx.fillText(ch,0,0);
    cx.fillStyle='rgba(255,255,255,.55)';cx.fillText(ch,0,-fs*.04);cx.fillStyle=col;cx.fillText(ch,0,fs*.02);cx.restore();x+=ws[i]});
  if(t>700){const sz=Math.min(W/6.2,H*.26),k=Math.min(1,(t-700)/450),e=1-Math.pow(1-k,3),y0=H-sz*.92+(1-e)*sz*1.2;for(let i=0;i<5;i++)dance(cx,W/2+(i-2)*sz*1.02-sz/2,y0,sz,t+i*90,i)}
  if(t>1500){const k=Math.min(1,(t-1500)/300);cx.globalAlpha=k;cx.font=`900 ${Math.max(16,22*u)}px ${FONT}`;cx.fillStyle='#fff';cx.fillText(F.ap?'Every note PERFECT!':g.N+' notes · no miss!',cxw,cy+fs*.85);cx.globalAlpha=1}
}
