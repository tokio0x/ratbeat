let RV=null;
function sfx(fn){if(!ac)return;const b=makeBus('se');fn(ac.currentTime+.01,b);killBus(b,3)}
const blip=(t,b,n,v)=>tone(t,n,.06,b.sfx,{w:'square',v:v||.35,cut:5000,a:.002,s:.5,r:.04});
function fanfare(rank,t,b){
  if(rank=='S+'||rank=='S'){[72,76,79,84,88,91].forEach((n,i)=>tone(t+i*.06,n,.12,b.sfx,{w:'square',v:.42,cut:5000}));[72,76,79,84].forEach(n=>{tone(t+.4,n,1.1,b.sfx,{w:'sawtooth',v:.24,cut:3200,a:.01,s:.9,r:.5,det:6});tone(t+.4,n+12,1.1,b.sfx,{w:'square',v:.12,cut:4000,s:.9,r:.5})});nz(t+.4,1.4,'highpass',3800,.3,.3,b.drum);kick(t+.4,b.drum);tamb(t+.4,b.hit)}
  else if(rank=='A'||rank=='B'){[76,79,84,88].forEach((n,i)=>tone(t+i*.08,n,.5,b.sfx,{w:'triangle',v:.5,cut:6000,s:.6,r:.3}));tamb(t,b.hit)}
  else{[67,64,60].forEach((n,i)=>tone(t+i*.18,n,.3,b.sfx,{w:'triangle',v:.45,cut:2500,gl:i==2?2:0}))}
}
const sparkle=(t,b)=>[96,100,103,108,103,108].forEach((n,i)=>tone(t+i*.045,n,.08,b.sfx,{w:'square',v:.22,cut:7000}));
function confetti(n,dur){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=$('#conf'),x=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  const col=theme=='xmas'?['#e0263a','#ffffff','#2fbf6b','#ffd23f','#ff7aa2']:['#0052ff','#ffffff','#5fe3ff','#ff7aa2','#ffd23f','#6b9bff'],P=[...Array(n)].map(()=>({x:W*(.2+Math.random()*.6),y:H*.35,vx:(Math.random()-.5)*14,vy:-6-Math.random()*12,r:Math.random()*6,vr:(Math.random()-.5)*.4,w:6+Math.random()*7,h:4+Math.random()*5,c:col[Math.random()*col.length|0]}));
  const t0=performance.now();
  (function f(){const t=performance.now()-t0;x.clearRect(0,0,W,H);if(t>dur||scr!='result')return;
    for(const p of P){p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=Math.min(1,(dur-t)/500);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
    requestAnimationFrame(f)})();
}
function floatNotes(){
  const box=$('#result .rpip');clearInterval(floatNotes.iv);
  floatNotes.iv=setInterval(()=>{if(scr!='result'){clearInterval(floatNotes.iv);return}const e=document.createElement('span');e.className='note';e.textContent=Math.random()<.5?'♪':'♫';e.style.setProperty('--dx',(Math.random()*80-40)+'px');e.style.setProperty('--r',(Math.random()*50-25)+'deg');e.style.color=['#0052ff','#e0a800','#ff4f8a','#2fbf6b'][Math.random()*4|0];box.append(e);setTimeout(()=>e.remove(),1800)},380);
}
function toResult(){
  const g=G;endGame();if(g.auto){goSelect();return}
  const score=Math.round(g.pts/g.N*1e6),rank=rankOf(score),key='best_'+g.song.id+'_'+g.diff,prev=LS.get(key,0),isNew=score>prev;if(isNew)LS.set(key,score);
  const ap=g.cnt.P==g.N,fc=g.cnt.M==0,clear=g.gauge>=70,mood=ap||rank=='S+'||rank=='S'?'cheer':fc||rank=='A'||clear?'happy':'sad';
  const say=ap?'Flawless signal. Legend!':fc?'No packet lost! You did it!':score>=950000?'Crystal clear link!':score>=900000?'Strong signal!':clear?'Link held. Nice work!':'Signal lost… one more try?';
  go('result',()=>{
    const T=[],at=(ms,fn)=>T.push(setTimeout(fn,ms)),rows=[...document.querySelectorAll('.jt tr')],res=$('.res'),sc=$('#rScore'),rk=$('#rRank'),cl=$('#rClear'),nw=$('#rNew'),pip=$('#result .rpip');
    rows.forEach(r=>r.classList.remove('show'));rk.className='rank-l';cl.className=ap?'fcx ap':fc?'fcx':'';nw.className='new';nw.hidden=true;pip.className='rpip';sc.className='score';sc.textContent='0';$('#rSkip').hidden=false;
    rk.textContent=rank;rk.style.color=rank[0]=='S'?'#ffd23f':rank=='A'?'#ff7aa2':rank=='B'?'#5fe3ff':rank=='C'?'#7ee08a':'#c9d2ea';rk.style.textShadow=rank[0]=='S'?'0 0 36px rgba(255,210,63,.55)':'none';
    {const dc=$('#rDance');dc.hidden=!fc;if(fc){const t0=performance.now(),loop=n=>{if(scr!='result'||dc.hidden)return;requestAnimationFrame(loop);const r=Math.min(1.5,devicePixelRatio||1),w=dc.clientWidth,h=dc.clientHeight;if(dc.width!=w*r){dc.width=w*r;dc.height=h*r}const x=dc.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);const sz=Math.min(h,w/6.5);for(let i=0;i<5;i++)dance(x,w/2+(i-2)*sz*1.05-sz/2,h-sz,sz,n-t0+i*90,i)};requestAnimationFrame(loop)}}
    cl.textContent=ap?'All perfect':fc?'Full combo':clear?'Link clear':'Link lost';cl.style.color=ap||fc?'#e0a800':clear?'var(--acc)':'#e85a86';
    $('#rSong').textContent=g.song.title+' · '+g.diff.toUpperCase()+' '+LV[g.song.id][g.diff];
    for(const k of['P','Gr','Gd','M'])$('#j'+k).textContent=g.cnt[k];
    $('#jC').textContent=g.max+' / '+g.N;$('#jFS').textContent=g.fast+' / '+g.slow;
    $('#rPip').dataset.mood='idle';$('#rSay').textContent=say;
    $('#rBack').focus();
    loopSong(RES_B,0,RES_B.len,RES_SONG.inst,.45);
    let cnt=0;
    const fin={
      rows(){rows.forEach(r=>r.classList.add('show'))},
      score(){cancelAnimationFrame(cnt);sc.textContent=fmt(score);sc.classList.add('done')},
      rank(){rk.classList.add('slam');res.classList.add('shake');if(ap||fc)confetti(ap?460:360,5600);else if(rank[0]=='S')confetti(rank=='S+'?260:170,4200);else if(rank=='A')confetti(90,3000)},
      clear(){cl.classList.add('pop')},
      nw(){if(isNew){nw.hidden=false;nw.classList.add('pop')}},
      pip(){$('#rPip').dataset.mood=mood;pip.classList.add(mood,'on');if(mood!='sad')floatNotes();$('#rSkip').hidden=true;RV=null}
    };
    rows.forEach((r,i)=>at(250+i*140,()=>{r.classList.add('show');sfx((t,b)=>blip(t,b,76+i*3))}));
    at(1200,()=>{const t0=performance.now();let last=0;(function up(){const p=Math.min(1,(performance.now()-t0)/1300),now=performance.now();sc.textContent=fmt(Math.round(score*(1-Math.pow(1-p,3))));if(now-last>55&&p<1){last=now;sfx((t,b)=>blip(t,b,72+Math.round(p*24),.22))}if(p<1)cnt=requestAnimationFrame(up);else{fin.score();sfx((t,b)=>[84,88,91].forEach(n=>tone(t,n,.45,b.sfx,{w:'triangle',v:.4,cut:6000,s:.6,r:.3})))}})()});
    at(2850,()=>{fin.rank();sfx((t,b)=>{nz(t,.25,'bandpass',900,.6,.5,b.drum);kick(t,b.drum);fanfare(rank,t+.08,b)})});
    at(3600,()=>{fin.clear();sfx((t,b)=>ap||fc?sparkle(t,b):clear?blip(t,b,88,.35):tone(t,55,.4,b.sfx,{w:'triangle',v:.4,gl:3}))});
    at(4000,()=>{fin.nw();if(isNew)sfx(sparkle)});
    at(4300,fin.pip);
    RV={cancel(){T.forEach(clearTimeout);cancelAnimationFrame(cnt)},skip(){T.forEach(clearTimeout);fin.rows();fin.score();if(!rk.classList.contains('slam'))fin.rank();fin.clear();fin.nw();fin.pip()}};
  });
}
$('#result').addEventListener('click',e=>{if(RV&&!e.target.closest('button'))RV.skip()});

function leaveResult(){if(RV)RV.cancel();RV=null;clearInterval(floatNotes.iv)}
$('#rBack').onclick=()=>{leaveResult();ui('ok');goSelect()};
$('#rRetry').onclick=()=>{leaveResult();startPlay()};

/* ---------- keys ---------- */
const KM={KeyD:0,KeyF:1,KeyJ:2,KeyK:3};
addEventListener('keyup',e=>{if(scr=='play'&&e.code in KM)release(KM[e.code])});
addEventListener('keydown',e=>{
  const k=e.key,ov=topOv(),inInput=e.target.tagName=='INPUT'&&e.target.type!='range',onBtn=e.target.closest&&e.target.closest('button');
  if(e.repeat&&scr=='play')return;
  if(ov=='settings'){if(k=='Escape'||k=='Enter'&&!onBtn){e.preventDefault();closeSettings()}return}
  if(ov=='diffp'){if(k=='ArrowLeft'){e.preventDefault();moveDiff(-1)}else if(k=='ArrowRight'){e.preventDefault();moveDiff(1)}else if(k=='Escape')closeDiff();else if(k=='Enter'&&!onBtn){e.preventDefault();$('#dpGo').click()}else if(k=='o'||k=='O')openSettings();else if(k=='f'||k=='F')toggleFav();else if(k=='a'||k=='A')toggleAuto();return}
  if(scr=='title'){if(k=='Enter'||k==' '){if(!onBtn){e.preventDefault();$('#tPlay').click()}}else if(k=='d'||k=='D')openDress('title');else if(k=='b'||k=='B')setBgm(!bgm);else if(k=='o'||k=='O')openSettings();return}
  if(scr=='boot'){if(k=='Enter'){e.preventDefault();finishBoot()}return}
  if(scr=='dress'){if(inInput){if(k=='Escape'||k=='Enter')e.target.blur();return}
    if(k=='ArrowLeft'||k=='ArrowRight'){e.preventDefault();stepItem(k=='ArrowLeft'?-1:1)}else if(k=='ArrowUp'||k=='ArrowDown'){e.preventDefault();setDCat(dCat+(k=='ArrowUp'?-1:1))}
    else if(k=='Escape'||k=='Enter'&&!onBtn)leaveDress();return}
  if(scr=='select'){
    if(inInput){if(k=='Escape'){e.target.blur();return}if(k!='ArrowDown'&&k!='ArrowUp'&&k!='Enter')return}
    if(k=='ArrowDown'){e.preventDefault();step(1)}else if(k=='ArrowUp'){e.preventDefault();step(-1)}
    else if(k=='ArrowRight'){e.preventDefault();cycleCat(1)}else if(k=='ArrowLeft'){e.preventDefault();cycleCat(-1)}
    else if(k=='Enter'&&(!onBtn||inInput)){e.preventDefault();if(LIST.length)openDiff(diff)}
    else if(k=='Escape')toTitle();else if(k=='b'||k=='B')setBgm(!bgm);else if(k=='o'||k=='O')openSettings();
    else if(k=='f'||k=='F')toggleFav();else if(k=='s'||k=='S')cycleSort();else if(k=='c'||k=='C')openDress('select');else if(k=='/'){e.preventDefault();$('#q').focus()}
    return}
  if(scr=='play'){
    if(G&&G.paused){if(k=='Escape'||k=='Enter'&&!(onBtn&&(onBtn.id=='pRetry'||onBtn.id=='pMenu'))){e.preventDefault();resumeGame()}else if(k=='r'||k=='R')$('#pRetry').click();return}
    if(k=='Escape'){pauseGame();return}
    if(e.code in KM){e.preventDefault();press(KM[e.code])}return}
  if(scr=='result'){if(RV){e.preventDefault();RV.skip();return}if(k=='Enter'&&!onBtn){leaveResult();goSelect()}else if(k=='r'||k=='R'){leaveResult();startPlay()}}
});

/* ---------- boot ---------- */
if(document.fonts)document.fonts.load('900 20px RM');
applyTheme();syncSettings();setNames();
$('#size').textContent='Size '+Math.round(new Blob([document.documentElement.outerHTML]).size/1024)+' KB / 1,024 KB · 0 image or audio files · MIT';
if(STORE&&!pname)openBoot();else enterTitle();
requestAnimationFrame(r3loop);
