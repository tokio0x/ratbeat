/* ---------- living background: NORMAL = drifting mesh and radio towers, XMAS = snow, tree, moon, a rat sleigh ---------- */
const BG={c:$('#bg'),t:0,lb:-1,rings:[],pk:[],
  n:[...Array(20)].map(()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.02,vy:(Math.random()-.5)*.02})),
  s:[...Array(90)].map(()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*3.2,v:.02+Math.random()*.05,p:Math.random()*7})),
  st:[...Array(40)].map(()=>({x:Math.random(),y:Math.random()*.55,p:Math.random()*7})),sleigh:-1};
function beatNow(){if(!PV||!ac)return{b:0,i:-1};const q=(ac.currentTime-PV.t0)/PV.spb;return{b:Math.pow(1-((q%1)+1)%1,3),i:Math.floor(q)}}
function bgFrame(now){
  if(scr=='play'||document.hidden)return;if(now-BG.t<30)return;BG.t=now;
  const c=BG.c,d=Math.min(1.5,devicePixelRatio||1),W=innerWidth,H=innerHeight;if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}
  const x=c.getContext('2d'),t=now/1000,{b:beat,i:bi}=beatNow(),xm=theme=='xmas',sh=SONGS[sel]?SONGS[sel].hue:'#5fe3ff';
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
  if(bi!=BG.lb&&bi>=0){BG.lb=bi;if(!RM)BG.rings.push(now);const N=BG.n;const a=N[Math.random()*N.length|0];let bb=null,bd=1e9;N.forEach(o=>{const dd=Math.hypot((o.x-a.x)*W,(o.y-a.y)*H);if(o!=a&&dd<bd){bd=dd;bb=o}});BG.pk.push({a,b:bb,t:now})}
  if(!xm){
    const R=Math.min(W,H)*.36,P=BG.n.map(o=>{if(!RM){o.x+=o.vx/30;o.y+=o.vy/30;if(o.x<-.05||o.x>1.05)o.vx*=-1;if(o.y<-.05||o.y>1.05)o.vy*=-1}return[o.x*W,o.y*H]});
    x.lineWidth=2;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const dd=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(dd<R){x.strokeStyle='rgba(0,82,255,'+(.16*(1-dd/R))+')';x.beginPath();x.moveTo(P[i][0],P[i][1]);x.lineTo(P[j][0],P[j][1]);x.stroke()}}
    P.forEach(([a,b],i)=>{x.fillStyle='rgba(0,82,255,.22)';x.beginPath();x.arc(a,b,4+beat*4*(i%3==0),0,7);x.fill()});
    BG.pk=BG.pk.filter(k=>now-k.t<800);for(const k of BG.pk){const p=(now-k.t)/800;x.fillStyle=sh;x.beginPath();x.arc((k.a.x+(k.b.x-k.a.x)*p)*W,(k.a.y+(k.b.y-k.a.y)*p)*H,5,0,7);x.fill()}
    /* two radio towers at the edges, pulsing on the beat */
    for(const side of[0,1]){const tx=side?W-40:40,ty=H-10,th=Math.min(H*.42,260);x.strokeStyle='rgba(23,33,63,.35)';x.lineWidth=4;x.beginPath();x.moveTo(tx-th*.16,ty);x.lineTo(tx,ty-th);x.lineTo(tx+th*.16,ty);x.moveTo(tx-th*.1,ty-th*.35);x.lineTo(tx+th*.1,ty-th*.35);x.moveTo(tx-th*.05,ty-th*.68);x.lineTo(tx+th*.05,ty-th*.68);x.stroke();
      x.fillStyle='#ff4f6d';x.beginPath();x.arc(tx,ty-th,6+beat*3,0,7);x.fill();
      for(const r of BG.rings){const p=(now-r)/1600;if(p>1)continue;x.strokeStyle='rgba(0,82,255,'+(.35*(1-p))+')';x.lineWidth=3;x.beginPath();x.arc(tx,ty-th,14+p*th*.9,-Math.PI*.95,-Math.PI*.05);x.stroke()}}
    BG.rings=BG.rings.filter(r=>now-r<1600);
    return}
  /* XMAS */
  for(const s of BG.st){x.fillStyle='rgba(255,255,255,'+(.35+.35*Math.sin(t*2+s.p))+')';x.fillRect(s.x*W,s.y*H,2,2)}
  const mx=W*.82,my=H*.2,mr=Math.min(W,H)*.07;x.fillStyle='#fff6d8';x.shadowColor='#fff6d8';x.shadowBlur=40;x.beginPath();x.arc(mx,my,mr,0,7);x.fill();x.shadowBlur=0;
  /* now and then a sleigh pulled by two rats crosses the moon */
  if(BG.sleigh<0&&Math.random()<.002&&!RM)BG.sleigh=now;
  if(BG.sleigh>0){const p=(now-BG.sleigh)/9000;if(p>1)BG.sleigh=-1;else{const sx=-120+(W+240)*p,sy=my+mr*.2-Math.sin(p*Math.PI)*H*.12;x.fillStyle='rgba(40,6,16,.85)';x.save();x.translate(sx,sy);
    x.beginPath();x.moveTo(-40,0);x.lineTo(-4,0);x.quadraticCurveTo(2,-14,-10,-14);x.lineTo(-36,-14);x.quadraticCurveTo(-44,-12,-40,0);x.fill();x.fillRect(-48,2,46,3);
    for(const k of[0,1]){const rx=18+k*26,ry=-6+Math.sin(now/90+k)*2;x.beginPath();x.ellipse(rx,ry,10,6,0,0,7);x.arc(rx+10,ry-4,4,0,7);x.arc(rx+6,ry-9,3,0,7);x.fill()}
    x.fillRect(-4,-6,40,1.5);x.restore()}}
  /* the tree: shaded tiers with ornaments and a light garland that turn around it, so it reads as 3D */
  const th=Math.min(H*.62,W*.45,420),tx=scr=='title'?W*.13:scr=='dress'?W*2:th*.36,ty=H+th*.02;
  if(tx<W+th)drawTree(x,tx,ty,th,RM?0:t,beat,bi);
  /* snow */
  x.fillStyle='#fff';for(const s of BG.s){if(!RM){s.y+=s.v/30;s.x+=Math.sin(t+s.p)*.0006;if(s.y>1.02){s.y=-.02;s.x=Math.random()}}x.globalAlpha=.55+.45*(s.r/4.2);x.beginPath();x.arc(s.x*W,s.y*H,s.r,0,7);x.fill()}x.globalAlpha=1;
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.moveTo(0,H);for(let i=0;i<=8;i++)x.lineTo(i*W/8,H-8-6*Math.sin(i*1.7));x.lineTo(W,H);x.fill();
}

const TIERS=[0,1,2,3].map(k=>({y0:-(.1+k*.19),y1:-(.42+k*.19),w:.44-k*.09}));
const ORN=[...Array(18)].map((_,i)=>({u:.1+((i*.618)%1)*.74,a:i*2.39,c:['#e0263a','#ffd23f','#5fe3ff','#ff7aa2','#ffffff','#b06cff'][i%6]}));
function treeR(yy){let r=0;for(const T of TIERS)if(yy<=T.y0&&yy>=T.y1)r=Math.max(r,T.w*(yy-T.y1)/(T.y0-T.y1));return r}
function drawTree(x,tx,ty,th,t,beat,bi){
  const rot=t*.45,ink='#17213f';
  x.save();x.translate(tx,ty);x.lineJoin='round';
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(0,0,th*.5,th*.06,0,0,7);x.fill();
  let g=x.createLinearGradient(-th*.06,0,th*.06,0);g.addColorStop(0,'#3e200f');g.addColorStop(.55,'#8a5129');g.addColorStop(1,'#3e200f');
  x.fillStyle=g;x.strokeStyle=ink;x.lineWidth=3;x.beginPath();x.rect(-th*.06,-th*.13,th*.12,th*.13);x.fill();x.stroke();
  TIERS.forEach((T,k)=>{const w=T.w*th,y0=T.y0*th,y1=T.y1*th,ry=w*.22;
    g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#0b4a27');g.addColorStop(.38,'#1f9a52');g.addColorStop(.66,'#46d47f');g.addColorStop(1,'#0b4a27');
    x.fillStyle=g;x.beginPath();x.moveTo(0,y1);x.quadraticCurveTo(w*.42,y0-ry*1.3,w,y0);x.ellipse(0,y0,w,ry,0,0,Math.PI);x.quadraticCurveTo(-w*.42,y0-ry*1.3,0,y1);x.closePath();x.fill();
    x.strokeStyle=ink;x.lineWidth=3;x.stroke();
    /* scalloped snow-dusted skirt + the shadow the next tier casts */
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.ellipse(0,y0-ry*.25,w*.92,ry*.8,0,.25,Math.PI-.25);x.stroke();
    const N=TIERS[k+1];if(N){x.fillStyle='rgba(0,25,10,.38)';x.beginPath();x.ellipse(0,N.y0*th+th*.025,N.w*th*1.06,N.w*th*.25,0,0,Math.PI);x.fill()}});
  /* garland: a gold spiral, only the half facing us is drawn, lights blink on the beat */
  const pts=[];for(let i=0;i<=150;i++){const u=i/150,yy=-(.12+u*.76),r=treeR(yy)*th*.97,an=u*3.2*Math.PI*2+rot;pts.push({x:Math.sin(an)*r,y:yy*th+Math.cos(an)*r*.22,d:Math.cos(an),i})}
  x.lineCap='round';
  for(let i=1;i<pts.length;i++){const p=pts[i],q=pts[i-1];if(p.d<0||q.d<0)continue;x.strokeStyle=`rgba(255,210,63,${.35+.65*p.d})`;x.lineWidth=1.5+2.5*p.d;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(p.x,p.y);x.stroke()}
  pts.forEach(p=>{if(p.i%9||p.d<.05)return;const on=((p.i/9|0)+(bi<0?Math.floor(t*2):bi))%3!=0,cl=['#ff5468','#5fe3ff','#fff3b0'][(p.i/9|0)%3];x.globalAlpha=(on?1:.3)*(.4+.6*p.d);x.fillStyle=cl;if(on){x.shadowColor=cl;x.shadowBlur=12+beat*10}x.beginPath();x.arc(p.x,p.y,th*(.011+.007*p.d),0,7);x.fill();x.shadowBlur=0});
  x.globalAlpha=1;
  /* ornaments: shiny balls riding around the tree, nearer ones bigger and brighter */
  ORN.map(o=>{const yy=-(.12+o.u*.72),r=treeR(yy)*th*.9,an=o.a+rot;return{o,x:Math.sin(an)*r,y:yy*th+Math.cos(an)*r*.22+th*.012,d:Math.cos(an)}}).filter(p=>p.d>-.1).sort((a,b)=>a.d-b.d).forEach(p=>{
    const rr=th*.03*(.7+.35*p.d);x.globalAlpha=Math.min(1,(p.d+.1)*3);
    x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y-rr);x.lineTo(p.x,p.y-rr*1.7);x.stroke();
    const rg=x.createRadialGradient(p.x-rr*.35,p.y-rr*.4,rr*.08,p.x,p.y,rr);rg.addColorStop(0,'#fff');rg.addColorStop(.3,p.o.c);rg.addColorStop(1,'#1a1030');
    x.fillStyle=rg;x.beginPath();x.arc(p.x,p.y,rr,0,7);x.fill();x.strokeStyle=ink;x.lineWidth=1.5;x.stroke()});
  x.globalAlpha=1;
  /* a star spinning on its axis */
  {const sy=-th*1.0,sr=th*.075*(1+beat*.2),sc=Math.cos(t*1.3),fx=Math.max(.14,Math.abs(sc));x.save();x.translate(0,sy);x.scale(fx,1);
    x.shadowColor='#ffd23f';x.shadowBlur=26+beat*14;x.fillStyle=sc>0?'#ffd23f':'#e0a800';x.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?sr*.45:sr;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.shadowBlur=0;
    x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(0,-sr);x.lineTo(sr*.2,-sr*.15);x.lineTo(0,0);x.closePath();x.fill();
    x.strokeStyle=ink;x.lineWidth=3/fx;x.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?sr*.45:sr;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.stroke();x.restore()}
  /* presents as little boxes: front, top and side faces */
  [[.3,.12,'#5fe3ff','#e0263a'],[.47,.085,'#ffd23f','#22a55a'],[-.4,.1,'#ff7aa2','#fff']].forEach(([px,sz,c1,c2])=>{
    const s=th*sz,X=px*th-s/2,h=s*.85,dx=s*.28,dy=s*.2;
    const face=(p,col,shade)=>{x.fillStyle=col;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();if(shade){x.fillStyle=shade;x.fill()}x.strokeStyle=ink;x.lineWidth=2.5;x.stroke()};
    face([[X,-h],[X+s,-h],[X+s,0],[X,0]],c1);
    face([[X,-h],[X+dx,-h-dy],[X+s+dx,-h-dy],[X+s,-h]],c1,'rgba(255,255,255,.35)');
    face([[X+s,-h],[X+s+dx,-h-dy],[X+s+dx,-dy],[X+s,0]],c1,'rgba(0,0,0,.28)');
    x.fillStyle=c2;x.fillRect(X+s*.42,-h,s*.16,h);x.beginPath();x.moveTo(X+s*.42,-h);x.lineTo(X+s*.42+dx,-h-dy);x.lineTo(X+s*.58+dx,-h-dy);x.lineTo(X+s*.58,-h);x.fill();
    x.strokeStyle=c2;x.lineWidth=s*.08;x.beginPath();x.ellipse(X+s*.5+dx*.5-s*.12,-h-dy*.5-s*.08,s*.12,s*.07,-.4,0,7);x.ellipse(X+s*.5+dx*.5+s*.12,-h-dy*.5-s*.08,s*.12,s*.07,.4,0,7);x.stroke()});
  x.restore();
}
