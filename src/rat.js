/* ---------- rats: 5 characters, outfits, 3D renderer ---------- */
const hex3=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const CHARS=[
 {id:'pip',name:'Pip',desc:'The radio rat',fur:'#a8978a',F:1,Z:1,N:1,G:0,eye:'#080a1f',hat:0,face:0,shirt:0,neck:1},
 {id:'mochi',name:'Mochi',desc:'Round lab rat',fur:'#f6f2ec',F:1.16,Z:.86,N:0,G:0,eye:'#e0304a',hat:0,face:0,shirt:0,neck:0},
 {id:'chip',name:'Chip',desc:'Big-eared ginger',fur:'#e3994d',F:.95,Z:1.38,N:0,G:0,eye:'#080a1f',hat:0,face:0,shirt:0,neck:3},
 {id:'byte',name:'Byte',desc:'Night hacker',fur:'#3b3b4a',F:1,Z:1,N:1,G:1,eye:'#5fe3ff',hat:0,face:1,shirt:0,neck:0},
 {id:'coco',name:'Coco',desc:'Cocoa sweetheart',fur:'#7d5035',F:1.05,Z:1.12,N:0,G:0,eye:'#080a1f',hat:5,face:0,shirt:0,neck:0}];
const FURS=[['#a8978a','Grey'],['#f6f2ec','Snow'],['#e3994d','Ginger'],['#7d5035','Cocoa'],['#3b3b4a','Charcoal'],['#ffb3c7','Pink'],['#9fe3c9','Mint'],['#9cc8ff','Sky'],['#e8c35a','Gold']];
const HATS=[['None','·'],['Santa','🎅'],['Beanie','🧶'],['Phones','🎧'],['Crown','👑'],['Bow','🎀'],['Antlers','🦌'],['Party hat','🥳'],['Top hat','🎩'],['Cap','🧢'],['Halo','😇'],['Flower','🌸']];
const FACES=[['None','·'],['Shades','🕶️'],['Cool','😎'],['Glasses','🤓'],['3D glasses','🎬'],['Heart shades','😍'],['Monocle','🧐'],['Mustache','👨'],['Blush','😊'],['Eye patch','🏴‍☠️'],['Visor','🥽'],['Red nose','🔴']];
const SHIRTS=[['None','·',0],['Blue tee','👕',1,'#0052ff'],['Red tee','👕',1,'#e0263a'],['Green tee','👕',1,'#22a55a'],['Yellow tee','👕',1,'#ffc928'],['Black tee','👕',1,'#25262e'],['Stripes','🦓',3,'#0052ff'],['Xmas knit','🧶',3,'#e0263a'],['Santa suit','🎅',2,'#e0263a'],['Pink tee','👕',1,'#ff7aa2'],['Purple tee','👕',1,'#8a5cff'],['Rainbow','🌈',5,'#ffffff']];
/* [name, icon, colour, shape: 1 scarf · 3 bell · 6 candy · 7 bow tie · 8 tie · 9 pearls · 10 medal · 11 chain] */
const NECKS=[['None','·','#0052ff',0],['Blue scarf','🧣','#0052ff',1],['Red scarf','🧣','#e0263a',1],['Bell','🔔','#e0263a',3],['Green scarf','🧣','#22a55a',1],['Pink scarf','🧣','#ff7aa2',1],['Candy scarf','🍬','#e0263a',6],['Bow tie','🎀','#17213f',7],['Necktie','👔','#ffffff',8],['Pearls','📿','#ffffff',9],['Medal','🏅','#0052ff',10],['Gold chain','⛓️','#ffc928',11]];
const LOOK0={ch:'pip',fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'};
let look=Object.assign({},LOOK0,LS.get('look',{})),pname=LS.get('name','');
const chOf=id=>CHARS.find(c=>c.id==id)||CHARS[0];
/* "auto" slots follow the character, and the season: in XMAS every rat wears a Santa hat and suit */
function resolve(L,th){const c=chOf(L.ch),x=th=='xmas',v=(k,d)=>L[k]=='auto'?d:L[k];
  return{c,fur:v('fur',c.fur),hat:v('hat',x?1:c.hat),face:v('face',c.face),shirt:v('shirt',x?8:c.shirt),neck:v('neck',x?0:c.neck)}}
function uni(L,th){const r=resolve(L,th),c=r.c,sh=SHIRTS[r.shirt]||SHIRTS[0],nk=NECKS[r.neck]||NECKS[0];
  return{F:c.F,Z:c.Z,N:c.N&&![1,2,7,8,9].includes(r.hat)?1:0,G:c.G,H:r.hat,K:r.face,J:sh[2],Q:nk[3],FC:hex3(r.fur),SC:hex3(sh[3]||'#ffffff'),NC:hex3(nk[2]||'#0052ff'),EC:hex3(c.eye)}}
/* Auto play: your rat turns into a robot (silver panels, glowing eyes, antenna, chest light) */
const robo=u=>Object.assign({},u,{FC:[.76,.81,.9],EC:[.37,.89,1],G:1,N:1,H:0,K:0,J:0,Q:0,W:1});
/* the friend who runs along the progress bar: a different character, always in season */
/* turn "auto" slots into the actual item, so the player's choice stays put */
function concrete(L,th){const r=resolve(L,th);for(const k of['hat','face','shirt','neck'])if(L[k]==null||L[k]=='auto')L[k]=r[k];if(L.fur=='auto')L.fur=r.fur;return L}
function friendLook(){const i=CHARS.findIndex(c=>c.id==look.ch);return{ch:CHARS[(i+1)%CHARS.length].id,fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'}}

const R3=(()=>{try{const S=448,c=document.createElement('canvas');c.width=c.height=S;const gl=c.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl)return null;
  const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS3));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link';gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  const U={};'T Y B A E S R F Z N G H K J Q P O W FC SC NC EC'.split(' ').forEach(k=>U[k]=gl.getUniformLocation(pr,k));
  const draw=(o,sz)=>{gl.viewport(0,0,sz,sz);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    for(const k in U){const v=o[k];if(k.length==2)gl.uniform3fv(U[k],v||[.6,.6,.6]);else gl.uniform1f(U[k],v==null?(k=='F'||k=='Z'?1:0):v)}gl.drawArrays(gl.TRIANGLES,0,3)};
  /* draw one rat of size sz (px) and copy it into a 2D context */
  return{put(x,o,sz,dx,dy,dw,dh){sz=Math.min(S,Math.round(sz));draw(o,sz);x.drawImage(c,0,S-sz,sz,sz,dx,dy,dw||sz,dh||sz)},
    /* crop [fx,fy,fw]: a square part of the frame, as fractions, scaled to fill w x w */
    crop(x,o,w,h,cr){const sz=Math.min(S,Math.round(w/cr[2])),sh=cr[2]*h/w;draw(o,sz);x.drawImage(c,cr[0]*sz,S-sz+(cr[1]+(cr[2]-sh)/2)*sz,cr[2]*sz,sh*sz,0,0,w,h)}}
}catch(e){console.warn('3D rats off:',e);return null}})();
if(R3)document.documentElement.classList.add('gl');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function pose(m,t,ph){ph=ph||0;if(RM)t=0;const o={T:t,A:.3,E:0,S:0,R:0,P:0,Y:.4+.24*Math.sin(t*.8+ph),B:.03*Math.sin(t*2.6+ph)};
  if(m=='happy'){o.Y=.32+.26*Math.sin(t*1.6+ph);o.B=Math.abs(Math.sin(t*4.4+ph))*.2;o.A=-.05;o.E=1}
  else if(m=='cheer'){o.Y=.6+t*3.4;o.B=Math.abs(Math.sin(t*5.5))*.32;o.A=-.12;o.E=1}
  else if(m=='sad'){o.Y=.55+.06*Math.sin(t*.7);o.B=0;o.A=1.1;o.E=2;o.S=1}
  else if(m=='run'){o.Y=1.45;o.R=1;o.B=Math.abs(Math.sin(t*15))*.07;o.P=-.08;o.A=.55}
  /* blink every few seconds */
  if((m=='idle'||m=='happy')&&((t+ph)%3.7)<.12)o.E=1;
  return o}
/* draw one rat in a mood into a 2D canvas (used for thumbnails and the play screen) */
const TAPS=['Squeak!','Hi hi!','That tickles!','Let\'s play!','Beep boop, signal OK!','Cheese later?','♪ ♪ ♪','I can hear the mesh!'];
let r3t=0;
function r3loop(now){requestAnimationFrame(r3loop);if(scr=='play')return;bgFrame(now);if(now-r3t<32||document.hidden)return;r3t=now;const t=now/1000;
  for(const el of document.querySelectorAll('canvas.r3')){if(!el.offsetParent||el.closest('[hidden]'))continue;const x=el.getContext('2d'),m=el.dataset.mood||'idle';
    if(!R3){if(el.dataset.drawn!=m){el.dataset.drawn=m;drawFlat(el,m)}continue}
    const o=Object.assign(pose(m,t,el.id.length),uni(el.dataset.who=='friend'?friendLook():el._look||look,theme));
    if(m=='idle'&&PV&&ac){const f=(((ac.currentTime-PV.t0)/PV.spb)%1+1)%1;o.B=.12*(1-f)*(1-f);o.A=.3-.25*(1-f)*(1-f);o.P=.06*(1-f)}
    if(el._spin!=null){o.Y+=el._spin;el._spin*=.9;if(Math.abs(el._spin)<.01)el._spin=null}
    if(el._tap){const k=(now-el._tap)/650;if(k<1){o.Y+=k*Math.PI*2;o.B+=Math.sin(k*Math.PI)*.45;o.E=1;o.A=-.15}else el._tap=0}
    if(el._aim!=null){const d=el._aim-(el._drag||0);el._drag=(el._drag||0)+d*.12;if(Math.abs(d)<.005){el._drag=el._aim;el._aim=null}}
    if(el._drag!=null)o.Y+=el._drag;
    if(el._oxAim!=null){el._ox=(el._ox||0)+(el._oxAim-(el._ox||0))*.12;o.O=el._ox}
    x.clearRect(0,0,el.width,el.height);R3.put(x,o,el.width,0,0)}}
function drawFlat(el,m){const x=el.getContext('2d'),w=el.width;x.clearRect(0,0,w,w);x.font=(w*.6)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(m=='sad'?'🐭':'🐀',w/2,w*.55)}
/* tap a rat: it spins, hops and squeaks */
function petRat(el,say){el._tap=performance.now();squeak();if(say){say.textContent=TAPS[Math.random()*TAPS.length|0];say.classList.remove('pop');void say.offsetWidth;say.classList.add('pop')}}
