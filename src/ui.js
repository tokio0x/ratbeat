/* ---------- screens ---------- */
let sel=Math.max(0,SONGS.findIndex(s=>s.id==LS.get('selId','korobeiniki')));
const ovs=[];
const topOv=()=>ovs[ovs.length-1];
function show(id){$$('.scr').forEach(e=>e.classList.toggle('on',e.id==id));ovs.length=0;scr=id}
function openOv(id){if(ovs.includes(id))return;ovs.push(id);$('#'+id).classList.add('on')}
function closeOv(){const id=ovs.pop();if(id)$('#'+id).classList.remove('on')}
function go(id,fn,txt){const w=$('#wipe');w.firstChild.textContent=txt||(theme=='xmas'?'❄ Connecting… ❄':'Connecting…');w.classList.remove('run');void w.offsetWidth;w.classList.add('run');setTimeout(()=>{show(id);fn&&fn()},270)}
const me=()=>pname||chOf(look.ch).name;
function setNames(){$('#tName').textContent=me();$('#sPlate').textContent=me();$('#dpName').textContent=me()}

/* ---------- theme ---------- */
function applyTheme(){document.documentElement.classList.toggle('xmas',theme=='xmas');TH=PAL[theme]||PAL.normal;if(scr=='select'){renderCats();renderList()}}

/* ---------- settings (one builder for the settings sheet and the pause sheet) ---------- */
const SEG=(k,lab,opts)=>`<div class="srow"><span class="lab">${lab}</span><div class="seg" data-set="${k}">${opts.map(([v,t])=>`<button data-v="${v}">${t}</button>`).join('')}</div></div>`;
const STEP=(k,lab)=>`<div class="srow"><span class="lab">${lab}</span><div class="step"><button data-step="${k}" data-d="-1" aria-label="Less">−</button><output data-out="${k}"></output><button data-step="${k}" data-d="1" aria-label="More">+</button></div></div>`;
const SROW={hit:SEG('hit','Hit sound',[['tamb','Tamb'],['clap','Clap'],['snare','Snare'],['hat','Hat'],['off','Off']]),
  hitv:`<div class="srow"><span class="lab">Hit volume</span><div class="vol"><input type="range" min="0" max="200" step="5" data-set="hitv" aria-label="Hit sound volume"><output data-out="hitv"></output></div></div>`,
  speed:STEP('speed','Note speed'),off:STEP('off','Offset'),theme:SEG('theme','Theme',[['normal','Normal'],['xmas','🎄 Xmas']]),bgm:SEG('bgm','Music & preview',[['1','On'],['0','Off']]),se:SEG('se','Sound effects',[['1','On'],['0','Off']]),rev:SEG('rev','Hit reverb',[['1','On'],['0','Off']]),inst:SEG('inst','Instruments',[['real','Real'],['chip','Chip']])};
$('#sgrid').innerHTML=['hit','hitv','speed','off','theme','inst','bgm','se','rev'].map(k=>SROW[k]).join('');
$('#pgrid').innerHTML=['hit','hitv','speed','off','theme','inst','rev'].map(k=>SROW[k]).join('');
const curOpt=k=>({hit:hitSnd,theme,inst:instm,bgm:bgm?'1':'0',se:se?'1':'0',rev:rev?'1':'0'})[k];
function syncSettings(){
  $$('.seg[data-set]').forEach(s=>{const v=curOpt(s.dataset.set);s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v==v))});
  $$('input[data-set=hitv]').forEach(i=>i.value=hitv);
  $$('[data-out]').forEach(o=>{const k=o.dataset.out;o.textContent=k=='hitv'?hitv+'%':k=='speed'?'×'+speed.toFixed(1):(off>0?'+':'')+off+' ms'});
  $$('[data-act=bgm]').forEach(b=>{b.textContent=(b.id=='sBgm'?'♪ Preview ':'♪ Music ')+(bgm?'On':'Off');b.classList.toggle('off',!bgm)});
}
function previewHit(){if(!ac||ac.state!='running')return;const b=makeBus('game');hitSound(0,ac.currentTime+.02,b);killBus(b,1.5)}
function setOpt(k,v){initAudio();
  if(k=='hit'){hitSnd=v;LS.set('hit',v);previewHit()}
  else if(k=='theme'){if(theme==v)return;theme=v;LS.set('theme2',v);applyTheme();if(G){G.ulook=uni(look,theme);G.flu=uni(G.flook,theme)}if(scr=='title')titleBgm();ui('pick')}
  else if(k=='bgm'){setBgm(v=='1');return}
  else if(k=='inst'){instm=v;LS.set('inst',v);ui('tog')}
  else if(k=='rev'){rev=v=='1';LS.set('rev',rev);applyRev();previewHit()}
  else if(k=='se'){se=v=='1';LS.set('se',se);applyMix();ui('tog')}
  syncSettings()}
function setBgm(v){bgm=v;LS.set('bgm',bgm);initAudio();applyMix();if(bgm)sceneBgm();syncSettings();ui('tog')}
function applyMix(){if(!ac)return;GRP.bgm.gain.setTargetAtTime(bgm?1:0,ac.currentTime,.03);GRP.se.gain.setTargetAtTime(se?1:0,ac.currentTime,.03)}
function stepOpt(k,d){ui('tog');if(k=='speed'){speed=Math.max(1,Math.min(8,speed+d*.5));LS.set('speed',speed);if(G)G.speed=speed}else{off=Math.max(-200,Math.min(200,off+d*5));LS.set('off',off);if(G)G.lat=latency()}syncSettings()}
let hvT=0;
document.addEventListener('input',e=>{if(e.target.dataset.set=='hitv'){hitv=+e.target.value;LS.set('hitv',hitv);if(G&&G.bus)G.bus.hit.gain.value=MIX.hit*hitv/100;syncSettings();initAudio();clearTimeout(hvT);hvT=setTimeout(previewHit,120)}});
document.addEventListener('click',e=>{const t=e.target;
  const sb=t.closest('.seg[data-set] button');if(sb){setOpt(sb.parentNode.dataset.set,sb.dataset.v);return}
  const st=t.closest('[data-step]');if(st){stepOpt(st.dataset.step,+st.dataset.d);return}
  const a=t.closest('[data-act]');if(a){if(a.dataset.act=='bgm')setBgm(!bgm);else openSettings();return}});
function openSettings(){ui('open');syncSettings();openOv('settings');$('#sDone').focus()}
function closeSettings(){ui('back');closeOv();if(document.activeElement)document.activeElement.blur();if(topOv()=='diffp')$('#dpGo').focus()}
$('#sDone').onclick=closeSettings;
$('#settings').addEventListener('click',e=>{if(e.target.id=='settings')closeSettings()});

/* ---------- title ---------- */
function unlock(){const fresh=!ac;initAudio();$('#tSnd').hidden=true;if(fresh||!PV)setTimeout(sceneBgm,30)}
addEventListener('pointerdown',unlock,true);addEventListener('keydown',unlock,true);
function enterTitle(){setNames();$('#heroRat').dataset.mood='idle';if(ac&&ac.state=='running'&&!(PV&&PV.title))titleBgm();$('#tSnd').hidden=!!(ac&&ac.state=='running')}
function toTitle(){ui('back');stopPreview();go('title',enterTitle)}
$('#tPlay').onclick=()=>{ui('ok');goSelect()};
$('#tDress').onclick=()=>openDress('title');
$('#heroRat').onclick=e=>{petRat(e.currentTarget)};

/* ---------- first run: name + rat (only where the browser can remember it) ---------- */
const RN=['Squeaky','Nibbles','Cheddar','Pixel','Packet','Whiskers','Meshy','Tofu','Biscuit','Noodle','Peanut','Zigzag','Lora','Radio','Mochi','Bytey'];
const randName=()=>RN[Math.random()*RN.length|0]+(Math.random()<.5?'':Math.floor(Math.random()*90+10));
const cleanName=s=>(s||'').replace(/[^A-Za-z0-9 _\-!.★♪]/g,'').trim().slice(0,12);
function charCards(box,pick,small){box.innerHTML=CHARS.map(c=>`<button class="chc${c.id==look.ch?' on':''}" data-ch="${c.id}"><canvas class="r3" width="${small?110:150}" height="${small?110:150}" data-mood="${c.id==look.ch?'happy':'idle'}"></canvas>${c.name}<small>${c.desc}</small></button>`).join('');
  box.querySelectorAll('.chc').forEach(b=>{const cv=b.querySelector('canvas');cv._look={ch:b.dataset.ch,fur:'auto',hat:'auto',face:'auto',shirt:'auto',neck:'auto'};b.onclick=()=>{pick(b.dataset.ch);box.querySelectorAll('.chc').forEach(o=>{const on=o==b;o.classList.toggle('on',on);o.querySelector('canvas').dataset.mood=on?'happy':'idle'});petRat(cv)}})}
function openBoot(){show('boot');$('#bName').value='';charCards($('#bChars'),id=>{look.ch=id;ui('pick')});setTimeout(()=>$('#bName').focus(),50)}
$('#bRand').onclick=()=>{ui('pick');$('#bName').value=randName()};
$('#bGo').onclick=finishBoot;
function finishBoot(){pname=cleanName($('#bName').value)||randName();LS.set('name',pname);LS.set('look',look);ui('ok');go('title',enterTitle,'Hello, '+pname+'!')}

/* ---------- dress up ---------- */
let dressFrom='title';
/* categories along the bottom; each opens a grid of item cards with a 3D preview */
const DCATS=[{k:'ch',n:'Rat',cr:[.21,.2,.6]},{k:'hat',n:'Hat',L:HATS,cr:[.33,.08,.46]},{k:'face',n:'Face',L:FACES,cr:[.4,.3,.38]},{k:'shirt',n:'Shirt',L:SHIRTS,cr:[.2,.36,.52]},{k:'neck',n:'Neck',L:NECKS,cr:[.3,.46,.42]}];
let dCat=0;
const TPOSE=Object.assign(pose('idle',0,0),{Y:.3});
function thumb(cv,L,cr,y,ox){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);if(R3)R3.crop(x,Object.assign({},TPOSE,y==null?{}:{Y:y,O:ox||0},uni(L,theme)),cv.width,cv.height,cr)}
const catOpts=c=>c.k=='ch'?CHARS.map(h=>h.id):c.L.map((_,i)=>i);
function itemName(c,v){return c.k=='ch'?chOf(v).name:c.L[v][0]}
function renderDress(){const c=DCATS[dCat],opts=catOpts(c);
  $('#iTabs').innerHTML=DCATS.map((t,i)=>`<button class="itab${i==dCat?' on':''}" data-tab="${i}"><canvas width="88" height="88"></canvas><span>${t.n}</span></button>`).join('');
  $$('#iTabs canvas').forEach((cv,i)=>thumb(cv,look,DCATS[i].cr,DCATS[i].Y,DCATS[i].O));
  $('#iGrid').innerHTML=opts.map(v=>{const on=String(look[c.k])==String(v);const ic=c.k=='ch'?'🐀':c.L[v][1];
    return`<button class="icard${on?' on':''}" data-k="${c.k}" data-v="${v}" title="${itemName(c,v)}">${R3?'<canvas width="160" height="160"></canvas>':`<i>${ic}</i>`}<span>${itemName(c,v)}</span></button>`}).join('');
  /* match the picture to the card's shape so it fills the card */
  const c0=$('#iGrid .icard');if(c0&&R3){const b=c0.getBoundingClientRect(),ar=Math.max(.5,Math.min(1.6,(b.height-24)/(b.width-6)))||1;$$('#iGrid canvas').forEach(cv=>{cv.width=160;cv.height=Math.round(160*ar)})}
  if(R3)$$('#iGrid canvas').forEach((cv,i)=>thumb(cv,Object.assign({},look,{[c.k]:opts[i]},c.k=='ch'?{fur:'auto'}:{}),c.cr,c.Y,c.O));
  $('#oFur').hidden=c.k!='ch';
  $('#oFur').innerHTML='<span>Fur</span>'+FURS.map(([v,n])=>`<button class="fsw${look.fur==v?' on':''}" data-k="fur" data-v="${v}" title="${n}" aria-label="Fur ${n}"><i style="background:${v}"></i></button>`).join('');
  $('#iCat').textContent=c.n;$('#iItem').textContent=c.k=='ch'?chOf(look.ch).name+' · '+chOf(look.ch).desc:itemName(c,look[c.k]);
  $('#nameIn').value=pname;$('#nameIn').placeholder=chOf(look.ch).name;setNames()}
function setDCat(i){dCat=(i+DCATS.length)%DCATS.length;const r=$('#dRat');if(r){r._aim=0;r._oxAim=0}ui('tog');renderDress();$('#iGrid').scrollTop=0}
/* left/right wears the previous/next item of the open category */
function stepItem(d){const c=DCATS[dCat],opts=catOpts(c);let i=opts.findIndex(v=>String(v)==String(look[c.k]));i=(i+d+opts.length)%opts.length;look[c.k]=opts[i];if(c.k=='ch')look.fur=chOf(look.ch).fur;ui('pick');saveLook();renderDress();const on=$('#iGrid .icard.on');if(on)on.scrollIntoView({block:'nearest'})}
function openDress(from){ui('open');dressFrom=from;stopPreview();go('dress',()=>{concrete(look,theme);LS.set('look',look);renderDress();sceneBgm()})}
function saveLook(){LS.set('look',look);const r=$('#dRat');r._tap=performance.now()}
$('#dress').addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){setDCat(+t.dataset.tab);return}const c=e.target.closest('[data-k]');if(!c)return;const k=c.dataset.k,v=c.dataset.v;look[k]=k=='fur'||k=='ch'?v:+v;if(k=='ch')look.fur=chOf(v).fur;ui('pick');saveLook();renderDress()});
$('#nameIn').addEventListener('input',e=>{pname=cleanName(e.target.value);LS.set('name',pname);setNames()});
$('#dRand').onclick=()=>{const r=a=>a[Math.random()*a.length|0];look={ch:r(CHARS).id,fur:r(FURS)[0],hat:Math.random()*HATS.length|0,face:Math.random()<.5?0:Math.random()*FACES.length|0,shirt:Math.random()*SHIRTS.length|0,neck:Math.random()*NECKS.length|0};ui('pick');saveLook();renderDress()};
$('#dReset').onclick=()=>{look=concrete(Object.assign({},LOOK0,{ch:look.ch}),theme);ui('back');saveLook();renderDress()};
function leaveDress(){ui('ok');stopPreview();if(dressFrom=='select')go('select',enterSelect);else go('title',enterTitle)}
$('#dDone').onclick=leaveDress;$('#dBack').onclick=leaveDress;
{const r=$('#dRat');let sx=0,base=0,moved=0,down=0;
  r.addEventListener('pointerdown',e=>{down=1;sx=e.clientX;base=r._drag||0;moved=0;try{r.setPointerCapture(e.pointerId)}catch(_){}});
  r.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4)moved=1;r._aim=null;r._drag=base+dx*.012});
  r.addEventListener('pointerup',()=>{down=0;if(!moved)petRat(r)});}

/* ---------- song select ---------- */
const CATS=()=>[{id:'all',name:'All',col:'',ic:'♫'},...GENRES,{id:'recent',name:'Recent',col:'#5d6b8f',ic:'🕘'}];
let LIST=[],pos=0;
function buildList(){
  const q=query.toLowerCase();
  let L=SONGS.map((s,i)=>i).filter(i=>{const s=SONGS[i];return(tab!='fav'||favs.has(s.id))&&(cat=='all'||cat=='recent'?1:s.g==cat)&&(!q||(s.title+' '+s.sub).toLowerCase().includes(q))});
  if(cat=='recent')L=recent.map(id=>SONGS.findIndex(s=>s.id==id)).filter(i=>L.includes(i));
  else if(sortMode=='bpm')L.sort((a,b)=>(SONGS[b].dbpm||SONGS[b].bpm)-(SONGS[a].dbpm||SONGS[a].bpm)||a-b);
  else L.sort((a,b)=>LV[SONGS[b].id][diff]-LV[SONGS[a].id][diff]||a-b);
  LIST=L;pos=Math.max(0,L.indexOf(sel));if(L.length&&L.indexOf(sel)<0){sel=L[0];onSel(1)}
}
function renderCats(){
  $('#cats').innerHTML=CATS().map(c=>{const n=c.id=='all'?SONGS.length:c.id=='recent'?recent.length:SONGS.filter(s=>s.g==c.id).length;return`<button class="cat${c.col?' c':''}${cat==c.id?' on':''}" data-c="${c.id}" style="${c.col?'--c:'+c.col:''}"><span>${c.ic}</span><span class="n">${c.name}</span><small>${n}</small></button>`}).join('');
  const C=CATS().find(c=>c.id==cat);$('#gName').textContent=(tab=='fav'?'★ ':'')+C.name;$('#gName').style.setProperty('--g',C.col||'var(--acc)');
  $$('.tab').forEach(b=>b.classList.toggle('on',b.dataset.tab==tab));
  $('#sSort').textContent='⇅ '+(sortMode=='bpm'?'BPM':'Level');
}
function renderList(){
  buildList();
  const box=$('#list');
  if(!LIST.length){box.innerHTML=`<div class="empty">${tab=='fav'?'No favorites yet.<br>Press F or ★ on a song to add it.':'No songs here.'}</div>`;return}
  box.innerHTML=LIST.map(i=>{const s=SONGS[i];return`<button class="row" data-i="${i}" style="--g:${GN[s.g].col}"><img src="${art(s)}" alt=""><span class="tt">${s.title}</span>${favs.has(s.id)?'<span class="fv">★</span>':''}<span class="bp">BPM ${s.dbpm||s.bpm}</span>
<span class="ex"><small>${GN[s.g].ic} ${GN[s.g].name} · ${s.sub}</small><b>${s.title}</b><span class="dch">${DIFFS.map(d=>`<span data-d="${d}" style="--c:${DCOL[d]}">${cap(d)}<b>${LV[s.id][d]}</b></span>`).join('')}</span><span class="meta"><span>BPM ${s.dbpm||s.bpm}</span><span>${mmss(BUILT[s.id].len)}</span><span>${favs.has(s.id)?'★ Favorite':'☆'}</span></span></span></button>`}).join('');
  layoutList();
}
function layoutList(){
  const box=$('#list'),Hc=box.clientHeight,rh=46,gp=8,eh=Math.max(112,Math.min(170,Hc*.4));
  box.querySelectorAll('.row').forEach((r,k)=>{const d=k-pos,on=d==0;r.classList.toggle('on',on);r.style.setProperty('--eh',eh+'px');
    const y=on?-eh/2:d<0?-eh/2+d*(rh+gp):eh/2+gp+(d-1)*(rh+gp);r.style.transform=`translateY(${y}px)`;r.style.opacity=Math.abs(y)>Hc*.75?0:1;r.tabIndex=on?0:-1});
}
function onSel(quiet){
  const s=SONGS[sel];LS.set('selId',s.id);if(!quiet)ui('move');
  layoutList();const say=$('#say');say.textContent=SAY[s.id];say.classList.remove('pop');void say.offsetWidth;say.classList.add('pop');
  $('#sRat')._tap=quiet?0:performance.now()-350;
  $('#hs').innerHTML=DIFFS.map(d=>{const b=LS.get('best_'+s.id+'_'+d,0);return`<div><span><i style="background:${DCOL[d]}"></i>${cap(d)}</span><span>${b?fmt(b)+' '+rankOf(b):'—'}</span></div>`}).join('');
  clearTimeout(pvT);pvT=setTimeout(()=>{if(scr=='select')preview(SONGS[sel])},300);
}
function step(d){if(!LIST.length)return;pos=(pos+d+LIST.length)%LIST.length;sel=LIST[pos];onSel()}
function setCat(c){if(c==cat)return;cat=c;ui('tab');renderCats();renderList();onSel(1)}
function cycleCat(d){const C=CATS().map(c=>c.id);setCat(C[(C.indexOf(cat)+d+C.length)%C.length])}
function goSelect(){stopPreview();go('select',enterSelect)}
function enterSelect(){setNames();renderCats();renderList();onSel(1)}
$('#sBack').onclick=toTitle;
$('#sPlate').onclick=$('#sCustom').onclick=()=>openDress('select');
$('#sRat').onclick=e=>petRat(e.currentTarget,$('#say'));
$('#gPrev').onclick=()=>cycleCat(-1);$('#gNext').onclick=()=>cycleCat(1);
$('#cats').addEventListener('click',e=>{const b=e.target.closest('.cat');if(b)setCat(b.dataset.c)});
$$('.tab').forEach(b=>b.onclick=()=>{if(tab==b.dataset.tab)return;tab=b.dataset.tab;ui('tab');renderCats();renderList();onSel(1)});
let qT=0;$('#q').addEventListener('input',e=>{query=e.target.value.trim();clearTimeout(qT);qT=setTimeout(()=>{renderList();if(LIST.length)onSel(1)},120)});
function cycleSort(){sortMode=sortMode=='bpm'?'level':'bpm';LS.set('sort',sortMode);ui('tab');renderCats();renderList();onSel(1);const b=$('#sSort');b.classList.remove('wig');void b.offsetWidth;b.classList.add('wig')}
$('#sSort').onclick=cycleSort;
function toggleFav(){const id=SONGS[sel].id;favs.has(id)?favs.delete(id):favs.add(id);LS.set('favs',[...favs]);ui(favs.has(id)?'pick':'back');if(scr=='select'){renderList();onSel(1)}$('#dpFav').classList.toggle('on',favs.has(id))}
$('#list').addEventListener('click',e=>{const r=e.target.closest('.row');if(!r||drag.moved)return;const i=+r.dataset.i,ch=e.target.closest('.dch [data-d]');
  if(i!=sel){pos=LIST.indexOf(i);sel=i;onSel();return}
  openDiff(ch?ch.dataset.d:diff)});
let wAcc=0;$('#list').addEventListener('wheel',e=>{e.preventDefault();wAcc+=e.deltaY;if(Math.abs(wAcc)>50){step(Math.sign(wAcc));wAcc=0}},{passive:false});
const drag={y:0,acc:0,moved:0,on:0};
$('#list').addEventListener('pointerdown',e=>{drag.on=1;drag.y=e.clientY;drag.acc=0;drag.moved=0});
$('#list').addEventListener('pointermove',e=>{if(!drag.on)return;const dy=e.clientY-drag.y;drag.y=e.clientY;drag.acc+=dy;if(Math.abs(drag.acc)>8)drag.moved=1;if(Math.abs(drag.acc)>44){step(drag.acc<0?1:-1);drag.acc=0}});
addEventListener('pointerup',()=>{drag.on=0;setTimeout(()=>drag.moved=0,0)});
addEventListener('resize',()=>{if(scr=='select')layoutList()});

/* ---------- difficulty popup ---------- */
const DICON={easy:`<svg viewBox="0 0 100 80"><path d="M10 62 50 14l40 48Z" fill="#ffd23f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M10 62h80v10H10Z" fill="#f0b400" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="46" cy="44" r="6" fill="#f0b400"/><circle cx="62" cy="56" r="4" fill="#f0b400"/><circle cx="34" cy="58" r="3.5" fill="#f0b400"/></svg>`,
 normal:`<svg viewBox="0 0 100 80"><circle cx="26" cy="22" r="16" fill="#c9b8aa" stroke="${INK}" stroke-width="5"/><circle cx="74" cy="22" r="16" fill="#c9b8aa" stroke="${INK}" stroke-width="5"/><circle cx="26" cy="22" r="8" fill="#ff9ab5"/><circle cx="74" cy="22" r="8" fill="#ff9ab5"/><ellipse cx="50" cy="46" rx="30" ry="26" fill="#c9b8aa" stroke="${INK}" stroke-width="5"/><circle cx="40" cy="42" r="4.5" fill="${INK}"/><circle cx="60" cy="42" r="4.5" fill="${INK}"/><circle cx="50" cy="56" r="5" fill="#ff7aa2" stroke="${INK}" stroke-width="3"/></svg>`,
 hard:`<svg viewBox="0 0 100 80"><path d="M18 34 14 4l24 14ZM82 34l4-30-24 14Z" fill="#3b3b4a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="50" cy="46" rx="34" ry="28" fill="#3b3b4a" stroke="${INK}" stroke-width="5"/><path d="M30 40l14 4-14 4ZM70 40l-14 4 14 4Z" fill="#ffd23f"/><path d="M40 60q10-6 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M8 50h20M8 58l20-4M92 50H72M92 58l-20-4" stroke="#fff" stroke-width="2.5"/></svg>`};
let dpi=1,auto=0;
function markAuto(){const b=$('#dpAuto');b.classList.toggle('on',!!auto);b.setAttribute('aria-pressed',auto?'true':'false');b.textContent=auto?'🤖 Auto On':'🤖 Auto';$('#dpGo').textContent=auto?'Watch ▶':'Start ▶'}
function toggleAuto(){auto=auto?0:1;ui('tog');markAuto()}
function openDiff(d){ui('open');dpi=Math.max(0,DIFFS.indexOf(d));const s=SONGS[sel],B=BUILT[s.id];
  $('#dpArt').src=art(s);$('#dpTitle').textContent=s.title;$('#dpSub').textContent=`${GN[s.g].ic} ${s.sub} · BPM ${s.dbpm||s.bpm} · ${mmss(B.len)}`;
  $('#dpRec').innerHTML=DIFFS.map(d=>{const b=LS.get('best_'+s.id+'_'+d,0);return`<div><span style="color:${DCOL[d]}">${cap(d)}</span><b>${b?fmt(b):'—'}</b></div>`}).join('')+`<div><span>Plays</span><b>${plays[s.id]||0}</b></div>`;
  $('#dpFav').classList.toggle('on',favs.has(s.id));
  $('#dpCards').innerHTML=DIFFS.map((d,i)=>{const lv=LV[s.id][d];return`<button class="dc" data-k="${i}" style="--c:${DCOL[d]}">${DICON[d]}<span class="dn">${cap(d)}</span><span class="lv">${lv}</span><span class="st">${'★'.repeat(Math.ceil(lv/1.5))}</span></button>`}).join('');
  openOv('diffp');markDiff();markAuto();$('#dpGo').focus();
}
function markDiff(){$$('#dpCards .dc').forEach((c,i)=>c.classList.toggle('on',i==dpi));$('#dpBack').classList.toggle('on',dpi<0);$('#dpRat').dataset.mood=dpi==2?'cheer':dpi<0?'idle':'happy'}
function moveDiff(d){dpi=Math.max(-1,Math.min(2,dpi+d));ui('move');markDiff()}
function closeDiff(){ui('back');closeOv()}
$('#dpCards').addEventListener('click',e=>{const c=e.target.closest('.dc');if(!c)return;const k=+c.dataset.k;if(k==dpi)startPlay();else{dpi=k;ui('move');markDiff()}});
$('#dpBack').onclick=closeDiff;$('#dpGo').onclick=()=>{if(dpi<0)closeDiff();else startPlay()};$('#dpFav').onclick=toggleFav;$('#dpAuto').onclick=toggleAuto;
$('#diffp').addEventListener('click',e=>{if(e.target.id=='diffp')closeDiff()});
$('#dpRat').onclick=e=>petRat(e.currentTarget);
function startPlay(){if(dpi>=0)diff=DIFFS[dpi];LS.set('diff',diff);const id=SONGS[sel].id;if(!auto){plays[id]=(plays[id]||0)+1;LS.set('plays',plays)}recent=[id,...recent.filter(x=>x!=id)].slice(0,10);LS.set('recent',recent);
  goSfx();stopPreview();go('play',startGame,theme=='xmas'?'🎄 Let\'s go! 🎄':'Let\'s go!')}
