/* ---------- asset studio (not shipped): paints the genre backdrops and renders the rat dance sheet ----------
   Built into tools/studio.html by `node build.mjs --studio`, served by tools/serve.mjs.
   Open http://127.0.0.1:8797/#bg or #movie; each asset is POSTed to /save and lands in src/assets/. */
{
const SW=1280,SH=720,HZ=245;
let SEED=1;const rnd=()=>(SEED=SEED*16807%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[rnd()*a.length|0];
const C=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mkc=(w=SW,h=SH)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function vg(x,st,y0=0,y1=SH){const g=x.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g}
function glow(x,cx,cy,r,c,a=1){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,C(c,a));g.addColorStop(.35,C(c,a*.4));g.addColorStop(1,C(c,0));x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function blur(x,px,fn){x.save();x.filter=`blur(${px}px)`;fn();x.restore()}
function add(x,fn){x.save();x.globalCompositeOperation='lighter';fn();x.restore()}
function stars(x,n,y1,col=[255,255,255]){for(let i=0;i<n;i++){const X=rr(0,SW),Y=Math.pow(rnd(),1.4)*y1,s=rr(.5,1.7);x.fillStyle=C(col,rr(.25,.95));x.fillRect(X,Y,s,s);if(rnd()<.06)glow(x,X,Y,rr(4,9),col,.5)}}
/* a silhouette made from a few sine octaves */
function ridge(x,base,amp,sc,fill,oct=4,sharp=0){const ph=[...Array(oct)].map(()=>rr(0,99));x.beginPath();x.moveTo(-5,SH);
  for(let i=-5;i<=SW+5;i+=3){let h=0,a=1,f=1;for(let k=0;k<oct;k++){let v=Math.sin(i/sc*f+ph[k]);if(sharp)v=1-2*Math.abs(v);h+=v*a;a*=.5;f*=2.13}x.lineTo(i,base-h*amp)}
  x.lineTo(SW+5,SH);x.closePath();x.fillStyle=fill;x.fill()}
function pine(x,cx,by,h,col,snow,lights){const w=h*.36;x.fillStyle=col;x.fillRect(cx-h*.03,by-h*.12,h*.06,h*.14);
  for(let k=0;k<4;k++){const t=k/4,yy=by-h*.08-h*t*.78,ww=w*(1-t*.62);x.fillStyle=col;x.beginPath();x.moveTo(cx-ww,yy);x.quadraticCurveTo(cx,yy-h*.06,cx+ww,yy);x.lineTo(cx,yy-h*.38);x.closePath();x.fill();
    if(snow){x.fillStyle=snow;x.beginPath();x.moveTo(cx-ww*.55,yy-h*.12);x.lineTo(cx,yy-h*.38);x.lineTo(cx+ww*.4,yy-h*.14);x.quadraticCurveTo(cx,yy-h*.2,cx-ww*.55,yy-h*.12);x.fill()}}
  if(lights)for(let i=0;i<h/6;i++){const t=rnd(),yy=by-h*.1-t*h*.8,X=cx+(rnd()*2-1)*w*(1-t*.75)*.8,c=pick([[255,80,80],[255,220,90],[120,220,255],[140,255,140],[255,140,220]]);glow(x,X,yy,h*.05,c,.8);x.fillStyle=C(c);x.fillRect(X-1,yy-1,2.4,2.4)}}
function house(x,cx,by,w,h,wall,roof,snow,win){x.fillStyle=wall;x.fillRect(cx-w/2,by-h,w,h);x.fillStyle=roof;x.beginPath();x.moveTo(cx-w/2-w*.1,by-h);x.lineTo(cx,by-h-w*.48);x.lineTo(cx+w/2+w*.1,by-h);x.closePath();x.fill();
  if(snow){x.fillStyle=snow;x.beginPath();x.moveTo(cx-w/2-w*.12,by-h+2);x.lineTo(cx,by-h-w*.5);x.lineTo(cx+w/2+w*.12,by-h+2);x.lineTo(cx+w/2,by-h+w*.07);x.lineTo(cx,by-h-w*.36);x.lineTo(cx-w/2,by-h+w*.07);x.closePath();x.fill()}
  if(win){const nw=Math.max(1,Math.round(w/22));for(let i=0;i<nw;i++){const X=cx-w/2+(i+.5)*w/nw;if(rnd()<.8){glow(x,X,by-h*.5,w*.35,win,.35);x.fillStyle=C(win);x.fillRect(X-w*.07,by-h*.62,w*.14,h*.22)}}}}
function fill(x,s){x.fillStyle=s;x.fillRect(0,0,SW,SH)}
function petal(x,X,Y,s,a,col){x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=col;x.beginPath();x.ellipse(0,0,s,s*.55,0,0,7);x.fill();x.restore()}
function cloud(x,cx,cy,w,top,shade){for(let i=0;i<9;i++){const X=cx+(rnd()-.5)*w,Y=cy+(rnd()-.5)*w*.12,r=w*rr(.12,.22);x.fillStyle=shade;x.beginPath();x.arc(X+r*.12,Y+r*.18,r,0,7);x.fill()}
  for(let i=0;i<9;i++){const X=cx+(rnd()-.5)*w,Y=cy+(rnd()-.5)*w*.12-w*.04,r=w*rr(.12,.22);x.fillStyle=top;x.beginPath();x.arc(X,Y,r,0,7);x.fill()}}
/* perspective helper toward the road's vanishing point (screen centre on the horizon) */
const pv=(X,y)=>640+(X-640)*(y-HZ)/(SH-HZ);

const SCENES={
xmas(x){SEED=11;
  fill(x,vg(x,[[0,'#070a26'],[.2,'#17205c'],[.33,'#4b3a8c'],[.345,'#9aa6e0'],[.36,'#c9d4f2'],[1,'#3c4478']]));
  /* aurora */
  add(x,()=>blur(x,3,()=>{for(const[b,c,ph]of[[70,[90,255,170],0],[110,[160,120,255],2],[50,[255,120,200],4]])for(let i=0;i<SW;i+=3){const y=b+Math.sin(i/170+ph)*28+Math.sin(i/57+ph)*9,h=rr(50,110);x.fillStyle=vg(x,[[0,C(c,0)],[.4,C(c,.07)],[1,C(c,0)]],y,y+h);x.fillRect(i,y,3,h)}}));
  stars(x,340,HZ-20);
  glow(x,1010,92,170,[180,200,255],.35);x.fillStyle='#f4f1e4';x.beginPath();x.arc(1010,92,40,0,7);x.fill();x.fillStyle='rgba(180,170,150,.25)';[[998,82,9],[1022,104,6],[1016,78,4]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});
  blur(x,1.5,()=>{ridge(x,HZ-48,26,150,vg(x,[[0,'#8fa0d8'],[1,'#3a4688']],HZ-90,HZ),4,1)});
  ridge(x,HZ-14,12,120,vg(x,[[0,'#dfe7ff'],[1,'#9fb0e2']],HZ-30,HZ+20),3);
  for(let i=0;i<120;i++){const X=rr(0,SW);if(Math.abs(X-640)<70)continue;pine(x,X,HZ+rr(-6,6),rr(18,46),'#1b2650','rgba(235,242,255,.9)',0)}
  /* village and church */
  for(const[X,w,h,r]of[[230,56,40,'#8e2a32'],[290,44,34,'#5a3a6e'],[345,62,44,'#2f5a8a'],[410,48,36,'#8e2a32'],[860,50,38,'#2f5a8a'],[920,64,46,'#8e2a32'],[985,46,34,'#5a3a6e'],[1045,58,42,'#2f6a4a']])house(x,X,HZ+8,w,h,'#3b3150',r,'#eef3ff',[255,205,110]);
  x.fillStyle='#3b3150';x.fillRect(612,HZ-70,56,78);x.beginPath();x.moveTo(606,HZ-70);x.lineTo(640,HZ-150);x.lineTo(674,HZ-70);x.fill();x.fillStyle='#eef3ff';x.beginPath();x.moveTo(604,HZ-68);x.lineTo(640,HZ-152);x.lineTo(676,HZ-68);x.lineTo(640,HZ-128);x.fill();
  glow(x,640,HZ-40,60,[255,205,110],.5);x.fillStyle='#ffd27a';x.beginPath();x.arc(640,HZ-40,11,0,7);x.fill();x.fillRect(630,HZ-16,20,24);x.fillStyle='#ffe9a8';x.fillRect(638,HZ-176,4,26);x.fillRect(630,HZ-168,20,4);
  /* snow field, footprint paths, lamps */
  x.fillStyle=vg(x,[[0,'#c8d4f4'],[.3,'#8d9bd0'],[1,'#2a3164']],HZ,SH);x.fillRect(0,HZ+6,SW,SH);
  add(x,()=>{for(let i=0;i<900;i++){const y=rr(HZ+8,SH),X=rr(0,SW);x.fillStyle=`rgba(255,255,255,${rr(.05,.4)})`;x.fillRect(X,y,1.3,1.3)}});
  for(const X of[150,1130,40,1240]){const y=X<200||X>1100?SH*.62+(X%7)*8:SH*.6,h=X==40||X==1240?260:190;x.fillStyle='#232a52';x.fillRect(X-3,y-h,6,h);glow(x,X,y-h,90,[255,200,120],.55);x.fillStyle='#ffe2a0';x.beginPath();x.arc(X,y-h,9,0,7);x.fill();glow(x,X,y,120,[255,200,120],.18)}
  for(const[X,y,h]of[[90,560,300],[250,470,190],[1190,580,320],[1040,480,200],[330,400,110],[960,405,110]])pine(x,X,y,h,'#122046','rgba(235,242,255,.92)',1);
  blur(x,2.5,()=>{for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${rr(.25,.7)})`;x.beginPath();x.arc(rr(0,SW),rr(0,SH),rr(1.5,4.5),0,7);x.fill()}});
},
classic(x){SEED=23;
  fill(x,vg(x,[[0,'#160707'],[.34,'#3a1212'],[.35,'#5a2a16'],[1,'#1a0808']]));
  /* organ pipes */
  for(let i=-14;i<=14;i++){const X=640+i*16,h=150-Math.abs(i)*6+Math.cos(i*1.7)*10,w=11;x.fillStyle=vg(x,[[0,'#f6d68a'],[.5,'#b8862e'],[1,'#5a3a12']],HZ-30-h,HZ-30);x.fillRect(X-w/2,HZ-30-h,w,h);x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.ellipse(X,HZ-30-h*.18,w*.32,3,0,0,7);x.fill()}
  glow(x,640,HZ-90,260,[255,190,90],.25);
  /* balconies */
  for(let k=0;k<3;k++){const base=60+k*58,curve=.00042+k*.00008;x.beginPath();for(let X=0;X<=SW;X+=8){const y=base+curve*(X-640)*(X-640)*.6;X?x.lineTo(X,y):x.moveTo(X,y)}x.lineTo(SW,base+40+curve*640*640*.6);for(let X=SW;X>=0;X-=8)x.lineTo(X,base+26+curve*(X-640)*(X-640)*.6);x.closePath();x.fillStyle=k%2?'#5a1418':'#6a1a1e';x.fill();x.strokeStyle='#d9a94a';x.lineWidth=2.5;x.stroke();
    for(let X=20;X<SW;X+=46){if(Math.abs(X-640)<110&&k>0)continue;const y=base+curve*(X-640)*(X-640)*.6+12;glow(x,X,y,18,[255,200,120],.6);x.fillStyle='#ffdca0';x.fillRect(X-1.5,y-1.5,3,3)}}
  /* chandeliers */
  for(const X of[300,640,980]){glow(x,X,40,140,[255,210,140],.4);x.strokeStyle='#e8c070';x.lineWidth=2;x.beginPath();x.moveTo(X,0);x.lineTo(X,22);x.stroke();
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2,R=32;const px=X+Math.cos(a)*R,py=36+Math.sin(a)*8;glow(x,px,py,10,[255,230,170],.9);x.fillStyle='#fff3cf';x.fillRect(px-1.5,py-1.5,3,3)}
    for(let i=0;i<18;i++){x.fillStyle=`rgba(255,240,210,${rr(.4,.9)})`;x.fillRect(X+rr(-26,26),rr(42,62),1.6,3)}}
  /* stage with the orchestra */
  x.fillStyle=vg(x,[[0,'#7a4a22'],[1,'#3a200e']],HZ-30,HZ+6);x.fillRect(0,HZ-30,SW,36);glow(x,640,HZ-20,420,[255,200,120],.35);
  for(let i=0;i<46;i++){const X=rr(380,900),y=HZ-12+rr(-10,8);x.fillStyle='#1a0a06';x.beginPath();x.arc(X,y-14,4.2,0,7);x.fill();x.fillRect(X-5,y-10,10,13);if(rnd()<.5){x.fillStyle='rgba(255,240,200,.75)';x.fillRect(X+3,y-14,8,5)}}
  /* seats */
  x.fillStyle=vg(x,[[0,'#2a0c0c'],[1,'#0e0404']],HZ+6,SH);x.fillRect(0,HZ+6,SW,SH);
  for(let r=0;r<17;r++){const t=r/16,y=HZ+18+Math.pow(t,1.6)*(SH-HZ-10),s=.25+t*1.6,sw=22*s,gap=6*s;
    for(let X=-sw;X<SW+sw;X+=sw+gap){const xo=X+(r%2)*sw/2;if(Math.abs(xo-640)<(80+t*240))continue;x.fillStyle=vg(x,[[0,'#b0242c'],[1,'#5a0c12']],y-16*s,y);x.beginPath();x.roundRect(xo,y-16*s,sw,16*s,4*s);x.fill();x.fillStyle='#d9a94a';x.fillRect(xo,y-16*s,sw,1.2*s)}}
  add(x,()=>{x.fillStyle='rgba(255,200,120,.05)';x.beginPath();x.moveTo(640,0);x.lineTo(420,HZ);x.lineTo(860,HZ);x.fill()});
},
stage(x){SEED=37;
  fill(x,vg(x,[[0,'#05030d'],[.34,'#170a2a'],[.35,'#3a2210'],[1,'#120a04']]));
  stars(x,140,HZ-30,[255,236,200]);
  /* painted backdrop: a big crescent moon and cardboard hills */
  glow(x,640,120,200,[255,220,160],.25);x.fillStyle='#fff0c8';x.beginPath();x.arc(640,120,58,0,7);x.fill();x.fillStyle='#170a2a';x.beginPath();x.arc(664,108,52,0,7);x.fill();
  ridge(x,HZ-26,16,90,'#2a1a46',3);ridge(x,HZ-6,10,70,'#1e1236',3);
  /* stage floor planks toward the road's vanishing point */
  x.fillStyle=vg(x,[[0,'#8a5a2a'],[.5,'#5a3414'],[1,'#2a1606']],HZ,SH);x.fillRect(0,HZ,SW,SH);
  x.strokeStyle='rgba(30,14,4,.55)';x.lineWidth=1.4;for(let i=-40;i<=40;i++){const X=640+i*70;x.beginPath();x.moveTo(640+i*4,HZ);x.lineTo(X,SH);x.stroke()}
  for(let r=0;r<22;r++){const y=HZ+Math.pow(r/21,2)*(SH-HZ);x.strokeStyle='rgba(30,14,4,.25)';x.beginPath();x.moveTo(0,y);x.lineTo(SW,y);x.stroke()}
  /* spotlight beams and pools */
  add(x,()=>blur(x,6,()=>{for(const[sx,tx,c]of[[120,470,[255,230,170]],[1160,810,[255,230,170]],[400,600,[170,200,255]],[880,680,[255,170,210]]]){x.fillStyle=vg(x,[[0,C(c,.22)],[1,C(c,.04)]],0,HZ+120);x.beginPath();x.moveTo(sx-14,0);x.lineTo(sx+14,0);x.lineTo(tx+110,HZ+120);x.lineTo(tx-110,HZ+120);x.closePath();x.fill();x.save();x.scale(1,.3);glow(x,tx,(HZ+120)/.3,170,c,.45);x.restore()}}));
  /* footlights along the front */
  for(let X=30;X<SW;X+=52){glow(x,X,SH-14,40,[255,210,120],.6);x.fillStyle='#ffe3a0';x.beginPath();x.arc(X,SH-12,5,0,7);x.fill()}
  /* curtains: a swagged valance and side drapes with folds */
  const drape=(x0,x1,y1)=>{for(let X=x0;X<x1;X+=9){const f=Math.sin((X-x0)/x1*40)*.5+.5;x.fillStyle=`rgb(${110+f*90|0},${8+f*14|0},${18+f*16|0})`;x.fillRect(X,0,10,y1+Math.sin(X/30)*6)}};
  drape(0,190,SH);drape(1090,SW,SH);
  x.fillStyle=vg(x,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.5)']],0,SH);x.fillRect(150,0,40,SH);x.fillRect(1090,0,40,SH);
  for(let i=0;i<7;i++){const X0=i*SW/7,X1=X0+SW/7;x.fillStyle=vg(x,[[0,'#c0202c'],[1,'#6a0a14']],0,92);x.beginPath();x.moveTo(X0-8,0);x.lineTo(X1+8,0);x.lineTo(X1+8,40);x.quadraticCurveTo((X0+X1)/2,120,X0-8,40);x.closePath();x.fill();x.strokeStyle='#e8b850';x.lineWidth=3;x.beginPath();x.moveTo(X1+8,40);x.quadraticCurveTo((X0+X1)/2,120,X0-8,40);x.stroke()}
  for(let X=SW/14;X<SW;X+=SW/7){x.fillStyle='#e8b850';x.beginPath();x.arc(X,46,6,0,7);x.fill()}
},
folk(x){SEED=41;
  fill(x,vg(x,[[0,'#241a54'],[.14,'#7a3a7a'],[.24,'#e0566a'],[.31,'#ffaa5e'],[.345,'#ffe0a0'],[.35,'#5a3048'],[1,'#1e1018']]));
  glow(x,640,HZ-24,360,[255,200,120],.5);x.fillStyle='#fff1c4';x.beginPath();x.arc(640,HZ-24,54,0,7);x.fill();
  blur(x,4,()=>{for(let i=0;i<14;i++){x.fillStyle=pick(['rgba(255,150,140,.35)','rgba(255,200,150,.3)','rgba(170,90,150,.35)']);x.beginPath();x.ellipse(rr(0,SW),rr(40,HZ-70),rr(80,220),rr(5,12),0,0,7);x.fill()}});
  x.strokeStyle='#2a1430';x.lineWidth=2;for(let i=0;i<9;i++){const X=rr(250,1050),Y=rr(50,150),s=rr(5,9);x.beginPath();x.moveTo(X-s,Y-s*.4);x.quadraticCurveTo(X-s*.4,Y-s*.6,X,Y);x.quadraticCurveTo(X+s*.4,Y-s*.6,X+s,Y-s*.4);x.stroke()}
  ridge(x,HZ-30,20,180,'#8a4a78',4);ridge(x,HZ-10,14,130,'#5c2e58',4);
  /* farm: barn, house, windmill, trees */
  const sil='#2a1430';
  x.fillStyle=sil;x.fillRect(250,HZ-46,70,48);x.beginPath();x.moveTo(244,HZ-46);x.lineTo(285,HZ-80);x.lineTo(326,HZ-46);x.fill();house(x,370,HZ+2,48,30,sil,sil,0,[255,190,100]);
  x.fillStyle=sil;x.fillRect(965,HZ-90,12,92);x.save();x.translate(971,HZ-92);x.rotate(.35);for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.fillRect(-3,0,6,52);x.fillRect(3,14,11,36)}x.restore();x.beginPath();x.moveTo(955,HZ);x.lineTo(962,HZ-90);x.lineTo(980,HZ-90);x.lineTo(987,HZ);x.fill();
  for(const X of[180,440,860,1080,1150]){x.beginPath();x.arc(X,HZ-26,rr(16,26),0,7);x.fill();x.fillRect(X-2,HZ-14,4,16)}
  ridge(x,HZ+10,8,90,'#3a1c34',3);
  for(let X=0;X<SW;X+=24){const y=HZ+18+Math.sin(X/90)*4;x.fillStyle=sil;x.fillRect(X,y-14,3,16)}x.fillRect(0,HZ+8+0,SW,2);
  /* wheat field */
  x.fillStyle=vg(x,[[0,'#c9803c'],[.4,'#8a4a24'],[1,'#2a120c']],HZ+16,SH);x.fillRect(0,HZ+16,SW,SH);
  for(let i=0;i<4200;i++){const y=HZ+18+Math.pow(rnd(),1.7)*(SH-HZ),t=(y-HZ)/(SH-HZ),X=rr(0,SW),h=3+t*26;x.strokeStyle=`rgba(${230-t*80|0},${170-t*70|0},${80-t*40|0},${.35+t*.4})`;x.lineWidth=.6+t*1.6;x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+2,y-h*.5,X+rr(-3,5),y-h);x.stroke()}
  add(x,()=>{for(let i=0;i<60;i++){const X=rr(0,SW),Y=rr(HZ+20,SH);glow(x,X,Y,rr(6,14),[210,255,120],.5);x.fillStyle='#f0ffb0';x.fillRect(X-1,Y-1,2,2)}});
},
kids(x){SEED=53;
  fill(x,vg(x,[[0,'#6cc6ff'],[.34,'#d4f1ff'],[.35,'#9be39a'],[1,'#4fb36a']]));
  /* rainbow */
  ['#ff5a5a','#ff9a3c','#ffd23f','#6fdc6f','#4fb0ff','#6a6aff','#b46aff'].forEach((c,i)=>{x.strokeStyle=c;x.globalAlpha=.55;x.lineWidth=16;x.beginPath();x.arc(640,HZ+60,430-i*16,Math.PI,0);x.stroke()});x.globalAlpha=1;
  /* sun with a face */
  glow(x,150,80,150,[255,230,120],.6);x.fillStyle='#ffd23f';for(let i=0;i<12;i++){x.save();x.translate(150,80);x.rotate(i*Math.PI/6);x.beginPath();x.moveTo(-8,-56);x.lineTo(0,-80);x.lineTo(8,-56);x.fill();x.restore()}
  x.beginPath();x.arc(150,80,48,0,7);x.fill();x.fillStyle='#3a2a10';x.beginPath();x.arc(134,72,5,0,7);x.arc(166,72,5,0,7);x.fill();x.strokeStyle='#3a2a10';x.lineWidth=4;x.beginPath();x.arc(150,86,18,.3,Math.PI-.3);x.stroke();x.fillStyle='rgba(255,120,120,.5)';x.beginPath();x.arc(124,92,8,0,7);x.arc(176,92,8,0,7);x.fill();
  for(const[X,Y,w]of[[420,70,190],[830,52,240],[1120,120,170],[300,170,130]])cloud(x,X,Y,w,'#ffffff','#cfe6ff');
  /* balloons */
  for(const[X,Y,c]of[[980,150,'#ff5a7a'],[1015,170,'#ffd23f'],[950,185,'#4fb0ff'],[520,180,'#7ee08a']]){x.strokeStyle='rgba(60,60,80,.6)';x.lineWidth=1.4;x.beginPath();x.moveTo(X,Y+24);x.quadraticCurveTo(X+8,Y+60,X-2,Y+96);x.stroke();x.fillStyle=c;x.beginPath();x.ellipse(X,Y,18,23,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(X-6,Y-8,5,8,-.4,0,7);x.fill()}
  /* candy hills */
  const hill=(cx,r,c,d)=>{x.fillStyle=c;x.beginPath();x.arc(cx,HZ+r*.55,r,Math.PI,0);x.fill();x.fillStyle=d;for(let i=0;i<8;i++){const a=Math.PI+rnd()*Math.PI,q=rnd()*.8;x.beginPath();x.arc(cx+Math.cos(a)*r*q,HZ+r*.55+Math.sin(a)*r*q,r*.06,0,7);x.fill()}};
  hill(180,150,'#ffb3d1','#ff7aa8');hill(420,110,'#fff0a0','#ffd23f');hill(880,130,'#b8f0d8','#5fd0a0');hill(1120,160,'#cdb8ff','#9a7aff');
  /* lollipop trees and toy blocks */
  for(const[X,c]of[[300,'#ff5a7a'],[540,'#4fb0ff'],[760,'#ffd23f'],[1010,'#ff7ad0']]){x.fillStyle='#fff';x.fillRect(X-2.5,HZ-40,5,44);x.fillStyle=c;x.beginPath();x.arc(X,HZ-52,20,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=3;x.beginPath();for(let a=0;a<12;a+=.2)x.lineTo(X+Math.cos(a)*a*1.5,HZ-52+Math.sin(a)*a*1.5);x.stroke()}
  x.fillStyle=vg(x,[[0,'#a6ea9e'],[1,'#3fa35a']],HZ,SH);x.fillRect(0,HZ+4,SW,SH);
  for(let i=0;i<700;i++){const y=HZ+8+Math.pow(rnd(),1.5)*(SH-HZ),t=(y-HZ)/(SH-HZ),X=rr(0,SW),s=1+t*5;x.fillStyle=pick(['#ffffff','#ff9ac0','#ffe36a','#b8a0ff']);for(let k=0;k<5;k++){const a=k*1.2566;x.beginPath();x.arc(X+Math.cos(a)*s,y+Math.sin(a)*s,s*.75,0,7);x.fill()}x.fillStyle='#ffd23f';x.beginPath();x.arc(X,y,s*.55,0,7);x.fill()}
  const blk=(X,y,s,c,l)=>{x.fillStyle=c;x.fillRect(X,y-s,s,s);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(X,y-s,s,s*.18);x.strokeStyle='#ffffff';x.lineWidth=s*.06;x.strokeRect(X+s*.12,y-s*.88,s*.76,s*.76);x.fillStyle='#fff';x.font=`900 ${s*.56}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(l,X+s/2,y-s/2)};
  blk(40,640,110,'#ff5a5a','A');blk(150,660,90,'#4fb0ff','B');blk(80,530,90,'#ffd23f','C');blk(1100,650,120,'#6fdc6f','1');blk(1010,670,80,'#b46aff','2');blk(1140,530,80,'#ff9a3c','3');
},
japan(x){SEED=67;
  fill(x,vg(x,[[0,'#0b0c2a'],[.18,'#2a2058'],[.3,'#8a4a7a'],[.345,'#f0a0a8'],[.35,'#1a1430'],[1,'#0c0a18']]));
  stars(x,200,HZ-80);
  glow(x,960,96,190,[255,236,200],.35);x.fillStyle='#fff4dc';x.beginPath();x.arc(960,96,46,0,7);x.fill();
  /* Mt Fuji */
  x.fillStyle=vg(x,[[0,'#5a5a9a'],[1,'#2a2458']],HZ-190,HZ);x.beginPath();x.moveTo(330,HZ);x.quadraticCurveTo(560,HZ-120,600,HZ-188);x.lineTo(680,HZ-188);x.quadraticCurveTo(720,HZ-120,950,HZ);x.fill();
  x.fillStyle='#f4f2ff';x.beginPath();x.moveTo(600,HZ-188);x.lineTo(680,HZ-188);x.quadraticCurveTo(694,HZ-160,712,HZ-140);x.lineTo(694,HZ-146);x.lineTo(676,HZ-130);x.lineTo(658,HZ-148);x.lineTo(640,HZ-128);x.lineTo(622,HZ-150);x.lineTo(604,HZ-132);x.lineTo(586,HZ-142);x.lineTo(568,HZ-140);x.quadraticCurveTo(586,HZ-160,600,HZ-188);x.fill();
  blur(x,6,()=>{x.fillStyle='rgba(240,180,200,.35)';x.fillRect(0,HZ-40,SW,34)});
  /* pagoda and torii */
  const S='#160f26';x.fillStyle=S;for(let k=0;k<5;k++){const y=HZ-k*34,w=74-k*10;x.fillRect(230-w*.32,y-26,w*.64,26);x.beginPath();x.moveTo(230-w,y-22);x.quadraticCurveTo(230,y-40,230+w,y-22);x.lineTo(230+w*.6,y-30);x.lineTo(230-w*.6,y-30);x.fill()}x.fillRect(228,HZ-212,4,44);
  x.fillStyle='#d8302c';x.fillRect(1000,HZ-110,12,112);x.fillRect(1090,HZ-110,12,112);x.fillRect(984,HZ-92,134,9);x.beginPath();x.moveTo(966,HZ-118);x.quadraticCurveTo(1051,HZ-104,1136,HZ-118);x.lineTo(1132,HZ-106);x.quadraticCurveTo(1051,HZ-94,970,HZ-106);x.fill();x.fillStyle='#1a1430';x.fillRect(970,HZ-124,162,7);
  /* lake reflecting the moon, then the ground */
  x.fillStyle=vg(x,[[0,'#3a2a5a'],[1,'#120c22']],HZ,HZ+70);x.fillRect(0,HZ,SW,70);
  add(x,()=>{for(let i=0;i<26;i++){const y=HZ+4+i*2.6;x.fillStyle=`rgba(255,236,200,${.32-i*.011})`;x.fillRect(960-rr(10,40),y,rr(20,80),1.5)}});
  x.fillStyle=vg(x,[[0,'#241a34'],[1,'#0a0812']],HZ+60,SH);x.fillRect(0,HZ+60,SW,SH);
  for(let i=0;i<300;i++){const y=rr(HZ+64,SH),t=(y-HZ)/(SH-HZ);petal(x,rr(0,SW),y,1.5+t*4,rr(0,6),`rgba(255,${170+rr(0,50)|0},${200+rr(0,40)|0},${.5+t*.4})`)}
  /* stone lanterns */
  for(const[X,y,s]of[[110,610,1.5],[1170,620,1.6],[330,430,.8],[950,430,.8]]){x.fillStyle='#4a4458';x.fillRect(X-8*s,y-60*s,16*s,60*s);x.fillRect(X-22*s,y-74*s,44*s,12*s);x.beginPath();x.moveTo(X-30*s,y-74*s);x.lineTo(X,y-100*s);x.lineTo(X+30*s,y-74*s);x.fill();x.fillRect(X-16*s,y-6*s,32*s,6*s);glow(x,X,y-66*s,50*s,[255,190,110],.6);x.fillStyle='#ffd08a';x.fillRect(X-7*s,y-72*s,14*s,10*s)}
  /* sakura trees */
  const tree=(X,y,s)=>{x.strokeStyle='#241826';x.lineCap='round';const br=(a,b,ang,len,w,d)=>{const c=a+Math.cos(ang)*len,e=b+Math.sin(ang)*len;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c,e);x.stroke();if(d>0){br(c,e,ang-rr(.25,.6),len*.72,w*.68,d-1);br(c,e,ang+rr(.25,.6),len*.72,w*.68,d-1)}else for(let i=0;i<26;i++){const r=rr(4,11)*s;x.fillStyle=pick(['#ffc6d8','#ffb0c8','#ff9ab8','#ffe0ea']);x.globalAlpha=rr(.6,.95);x.beginPath();x.arc(c+rr(-22,22)*s,e+rr(-18,14)*s,r,0,7);x.fill()}x.globalAlpha=1};br(X,y,-Math.PI/2+rr(-.2,.2),70*s,14*s,4)};
  tree(60,SH,2.1);tree(1220,SH,2.2);tree(420,HZ+40,.7);tree(860,HZ+44,.75);
  for(let i=0;i<60;i++)petal(x,rr(0,SW),rr(0,SH),rr(3,6),rr(0,6),'rgba(255,190,210,.8)');
  /* a string of paper lanterns */
  x.strokeStyle='rgba(40,20,30,.8)';x.lineWidth=2;x.beginPath();x.moveTo(0,40);x.quadraticCurveTo(640,110,SW,40);x.stroke();
  for(let i=1;i<12;i++){const X=i*SW/12,y=40+70*(1-Math.pow((X-640)/640,2))*.5+4;glow(x,X,y+16,46,[255,120,90],.5);x.fillStyle='#e8402c';x.beginPath();x.ellipse(X,y+16,11,15,0,0,7);x.fill();x.fillStyle='#2a1410';x.fillRect(X-6,y,12,3);x.fillRect(X-6,y+29,12,3);x.fillStyle='rgba(255,220,160,.5)';x.fillRect(X-9,y+14,18,2)}
},
meme(x){SEED=79;
  fill(x,vg(x,[[0,'#07021a'],[.18,'#2a0a52'],[.3,'#8a1a7a'],[.345,'#ff4f8b'],[.35,'#12042a'],[1,'#05010e']]));
  stars(x,220,HZ-90,[255,220,255]);
  /* striped sun */
  const g=x.createLinearGradient(0,HZ-200,0,HZ);g.addColorStop(0,'#ffe85a');g.addColorStop(.6,'#ff8a4a');g.addColorStop(1,'#ff2e88');glow(x,640,HZ-70,300,[255,80,160],.45);
  x.save();x.beginPath();x.arc(640,HZ-70,140,0,7);x.clip();x.fillStyle=g;x.fillRect(480,HZ-220,320,220);x.fillStyle='#8a1a7a';for(let i=0;i<8;i++){const y=HZ-70+i*i*1.9+6,h=2+i*1.4;x.fillRect(480,y,320,h)}x.restore();
  /* neon skyline */
  for(let X=0;X<SW;){const w=rr(26,70),h=Math.abs(X+w/2-640)<170?rr(20,50):rr(40,140);x.fillStyle='#120430';x.fillRect(X,HZ-h,w,h);x.strokeStyle=pick(['#35e0ff','#ff4fd8','#8a6aff']);x.globalAlpha=.85;x.lineWidth=1.5;x.strokeRect(X+.5,HZ-h+.5,w-1,h);x.globalAlpha=1;
    for(let wy=HZ-h+6;wy<HZ-6;wy+=9)for(let wx=X+5;wx<X+w-5;wx+=8)if(rnd()<.35){x.fillStyle=pick(['#ffe36a','#35e0ff','#ff8ad8']);x.globalAlpha=rr(.4,.9);x.fillRect(wx,wy,3,4);x.globalAlpha=1}X+=w+rr(0,6)}
  /* palms */
  const palm=(X,y,s,f)=>{x.strokeStyle='#0a0218';x.lineWidth=9*s;x.lineCap='round';x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+f*30*s,y-140*s,X+f*10*s,y-260*s);x.stroke();const tx=X+f*10*s,ty=y-260*s;x.fillStyle='#0a0218';for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.5;x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+Math.cos(a)*90*s,ty+Math.sin(a)*60*s-20*s,tx+Math.cos(a)*150*s,ty+Math.sin(a)*40*s+50*s);x.quadraticCurveTo(tx+Math.cos(a)*80*s,ty+Math.sin(a)*40*s,tx,ty+8*s);x.fill()}};
  /* neon grid floor */
  x.fillStyle=vg(x,[[0,'#2a0850'],[1,'#05010e']],HZ,SH);x.fillRect(0,HZ,SW,SH);
  add(x,()=>{x.lineWidth=2;for(let i=-30;i<=30;i++){x.strokeStyle='rgba(255,80,220,.5)';x.beginPath();x.moveTo(640+i*10,HZ);x.lineTo(640+i*150,SH);x.stroke()}for(let r=1;r<20;r++){const y=HZ+Math.pow(r/19,2.2)*(SH-HZ);x.strokeStyle=`rgba(60,220,255,${.2+r/40})`;x.beginPath();x.moveTo(0,y);x.lineTo(SW,y);x.stroke()}glow(x,640,HZ,500,[255,60,180],.25)});
  palm(90,SH,1.7,1);palm(1190,SH,1.8,-1);palm(250,HZ+40,.6,1);palm(1040,HZ+40,.6,-1);
},
};

async function save(name,blob){const r=await fetch('/save?n='+name,{method:'POST',body:blob});return+(await r.text())}
const toBlob=(c,q)=>new Promise(r=>c.toBlob(r,'image/webp',q));
async function runBG(only){const out={};for(const k in SCENES){if(only&&only!=k)continue;const[c,x]=mkc();SCENES[k](x);const Q=new URLSearchParams(location.search),q=+(Q.get('q')||.8),ow=+(Q.get('w')||SW),[o,ox]=mkc(ow,Math.round(ow*SH/SW));ox.imageSmoothingQuality='high';ox.drawImage(c,0,0,o.width,o.height);const b=await toBlob(o,q);out[k]=await save('bg-'+k+'.webp',b);showcase(c)}return out}
function showcase(c){let w=document.getElementById('studio');if(!w){w=document.createElement('div');w.id='studio';w.style.cssText='position:fixed;inset:0;z-index:99;overflow:auto;background:#222;display:flex;flex-wrap:wrap;gap:6px;padding:6px';document.body.append(w)}c.style.cssText='width:420px;height:auto';w.append(c)}

/* 16-frame dance loop for each of the five rats, rendered at full GL size and scaled down (supersampled) */
/* frames and cell size must match DF / DS in src/play.js */
const MF=8,MS=96;
async function runMovie(){if(!R3)return'no gl';const[c,x]=mkc(MF*MS,CHARS.length*MS);x.imageSmoothingQuality='high';const[t,tx]=mkc(448,448);
  CHARS.forEach((ch,r)=>{const L={ch:ch.id,fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'},U=uni(L,'normal');
    for(let f=0;f<MF;f++){const a=f/MF*Math.PI*2,ph=r*.9,o=Object.assign(pose('happy',0),U,{T:a,Y:.45+.55*Math.sin(a+ph),B:Math.abs(Math.sin(a*2+ph))*.32,A:-.15+.1*Math.sin(a*2),E:f%4<2?1:0});
      tx.clearRect(0,0,448,448);R3.put(tx,o,448,0,0);x.drawImage(t,f*MS,r*MS,MS,MS)}});
  showcase(c);const q=+(new URLSearchParams(location.search).get('mq')||.82);return{size:await save('dance.webp',await toBlob(c,q)),w:c.width,h:c.height}}
window.__studio={runBG,runMovie,SCENES};
}
