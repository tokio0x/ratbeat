const NT={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const QL={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],sus4:[0,5,7],dim:[0,3,6]};
function midi(t){const m=/^([a-g])([#b]?)(\d)$/.exec(t);return m?12*(+m[3]+1)+NT[m[1]]+(m[2]=='#'?1:m[2]=='b'?-1:0):null}
function root(s){const m=/^([A-G])([#b]?)(.*)$/.exec(s);return{r:(NT[m[1].toLowerCase()]+(m[2]=='#'?1:m[2]=='b'?-1:0)+12)%12,q:m[3]}}
/* "Gm/F#" = G minor voicing over an F# bass */
function chord(s){const[a,b]=s.split('/'),o=root(a);return{r:o.r,iv:QL[o.q]||QL[''],br:b?root(b).r:o.r}}

function build(song){
  const spb=60/song.bpm,bar=spb*(song.beats||4),N=song.steps||16,tpb=song.tpb||8,st=bar/N,ev=[],mel=[],start={},sw=(song.sw||0)*spb/2,m8=tpb==2*(song.beats||4);let b=0;
  for(const nm of song.order.split(' ')){
    const S=song.sec[nm],chs=S.c.split(' '),mb=S.m?S.m.split('|'):[],flat=[],D=DR[S.d],B=BS[S.b]||'',K=CS[S.k];
    if(!(nm in start))start[nm]=b;
    chs.forEach((cs,i)=>{
      const t0=(b+i)*bar,ch=chord(cs),voi=ch.iv.map(v=>55+(ch.r+v-7+24)%12).sort((x,y)=>x-y);
      if(i==0&&nm!='I')ev.push({t:t0,k:'crash'});
      const fill=i==chs.length-1&&nm!='I'&&nm!='O';
      for(let s=0;s<N;s++){const t=t0+s*st+(sw&&s%4==2?sw:0);
        if(D.k[s]=='x')ev.push({t,k:'kick'});
        const sn=D.s[s];if(fill&&s>=N*.75)ev.push({t,k:'snare',v:.45+.6*(s/N-.75)*4});else if(sn=='x')ev.push({t,k:'snare',v:1});else if(sn=='r')ev.push({t,k:'snare',v:.3});
        const h=D.h[s];if(h=='x')ev.push({t,k:'hat',v:s%(N/4)==0?.9:.55});else if(h=='o')ev.push({t,k:'ohat'});
        const c=B[s];if(c=='R'||c=='5'||c=='O'){let l=1;while(B[s+l]=='-')l++;const br=c=='R'?ch.br:ch.r;ev.push({t,k:'bass',n:36+br+(c=='5'?7:c=='O'?12:0)+(br>7?-12:0),d:l*st*.9})}
        if(K=='A')ev.push({t,k:'arp',n:voi[s%voi.length]+12,d:st*.9});
        else if(K!='P'&&K[s]=='x')ev.push({t,k:'stab',ns:voi,d:st*1.4});
      }
      if(K=='P')ev.push({t:t0,k:'pad',ns:voi,d:bar*.98});
      (mb[i]||'').trim().split(/\s+/).filter(Boolean).forEach((x,j)=>flat.push({x,t:t0+j*bar/tpb+(sw&&m8&&j%2?sw:0),j}));
    });
    flat.forEach((f,q)=>{const n=midi(f.x);if(n==null)return;let l=1;while(flat[q+l]&&flat[q+l].x=='-')l++;mel.push({t:f.t,d:l*bar/tpb,n,step:f.j})});
    b+=chs.length;
  }
  ev.sort((x,y)=>x.t-y.t);
  return{ev,mel,bar,spb,dspb:60/(song.dbpm||song.bpm),len:b*bar,start,ns:song.ns||1};
}
/* easy: on-beat notes, thinned until it has about 60% of normal; normal: 8th grid thinned; hard: everything + some two-lane chords */
function pick(B,diff,gap){
  const out=[];let last=-9;
  B.mel.forEach((m,i)=>{
    let ok;
    if(diff=='hard')ok=1;
    else if(diff=='easy'){const q=m.t/B.dspb;ok=(Math.abs(q-Math.round(q))<.02||m.d>=B.dspb*1.5)&&m.t-last>=gap}
    else ok=(m.step%2==0||m.d>=B.spb)&&m.t-last>=B.spb*.9*B.ns;
    if(ok){const n={t:m.t,d:m.d,n:m.n,id:i},hl=diff=='easy'?Math.max(B.spb*1.5,B.dspb*1.4):B.spb*1.5;if(m.d>=hl)n.e=m.t+m.d-B.spb*.25;out.push(n);last=m.t}
  });
  return out;
}
function chart(B,diff){
  let out;
  if(diff=='easy'){const nn=pick(B,'normal').length;let g=Math.max(B.dspb*.95,.42);out=pick(B,'easy',g);while(out.length>nn*.62&&g<B.dspb*4){g*=1.12;out=pick(B,'easy',g)}}
  else out=pick(B,diff);
  const P=out.map(n=>n.n).sort((a,b)=>a-b),busy=[-9,-9,-9,-9];let pv=null,alt=0;
  out.forEach(n=>{let l=Math.min(3,Math.floor((P.indexOf(n.n)+P.lastIndexOf(n.n))/2/P.length*4));
    if(pv&&pv.n==n.n&&n.t-pv.t<B.spb*1.6){alt^=1;if(alt)l=l<2?l+1:l-1}else alt=0;
    if(busy[l]>n.t-.05)for(const d of[1,-1,2,-2,3,-3]){const k=l+d;if(k>=0&&k<4&&busy[k]<=n.t-.05){l=k;break}}
    n.l=l;busy[l]=n.e||n.t;pv=n});
  const free=(L,n)=>!out.some(o=>o!==n&&o.l==L&&o.t<=(n.e||n.t)+.06&&(o.e||o.t)>=n.t-.06);
  /* no lane may be nearly empty: move every 3rd note of the fullest neighbour over */
  for(let pass=0;pass<2;pass++){const cnt=[0,0,0,0];out.forEach(n=>cnt[n.l]++);
    for(let L=0;L<4;L++)if(cnt[L]<out.length*.14){const A=[L-1,L+1].filter(k=>k>=0&&k<4).sort((a,b)=>cnt[b]-cnt[a])[0];let c=0;for(const n of out)if(n.l==A&&++c%3==0&&free(L,n)){n.l=L;cnt[L]++;cnt[A]--}}}
  if(diff=='hard'){const add=[];out.forEach(n=>{const m=B.mel[n.id];if(!(n.d>=B.spb*1.9||m.step==0&&Math.round(n.t/B.bar)%2==0))return;const x={t:n.t,d:B.spb*.5,n:n.n,id:-1,l:(n.l+2)%4,x:1};if(free(x.l,x)&&!add.some(a=>a.l==x.l&&Math.abs(a.t-x.t)<.06))add.push(x)});out.push(...add);out.sort((a,b)=>a.t-b.t||a.l-b.l)}
  return out;
}
const DIFFS=['easy','normal','hard'];
/* gentle leads get real instruments: piano for the concert genres, a music box for the rest (square and saw leads stay chiptune) */
for(const s of SONGS){const i=s.inst;if(i&&(i.soft||i.lead=='triangle'))s.inst=Object.assign({},i,{smp:['classic','stage','folk'].includes(s.g)?'pno':'box'})}
const level=(c,len)=>Math.max(1,Math.min(15,Math.round((c.length+c.filter(n=>n.e).length*.5)/len*3.4)));
const BUILT={},LV={};
for(const s of SONGS){const B=build(s);BUILT[s.id]=B;LV[s.id]={};for(const d of DIFFS)LV[s.id][d]=level(chart(B,d),B.len)}
const GENRES=[{id:'xmas',name:'Xmas',col:'#e5384a',ic:'🎄'},{id:'classic',name:'Classic',col:'#7c5cff',ic:'🎻'},{id:'stage',name:'Stage',col:'#c2185b',ic:'🎭'},{id:'folk',name:'Folk',col:'#ff8a1f',ic:'🪕'},{id:'kids',name:'Kids',col:'#2bb673',ic:'🧸'},{id:'japan',name:'Japan',col:'#e85a8a',ic:'🌸'},{id:'meme',name:'Variety',col:'#ff4fa3',ic:'🎪'}];
const GN={};GENRES.forEach((g,i)=>{g.i=i;GN[g.id]=g});
const SAY={twinkle:"Warm-up time! Little star, little packets.",korobeiniki:"An old peddler's song. Everyone hums this one!",turkish:"The famous panic song! It's over… unless you hit it all!",jingle:"Sleigh bells on the mesh! Hold the long notes!",cancan:"Sports-day dash! Kick those legs!",ode:"Beethoven, rat-mesh remix. Feel the joy!",mountain:"Sneaky trolls… it only gets louder!",canon:"That chord loop everyone knows. Rock it!",nacht:"Mozart in a hurry! Tiny night music, big beat.",elise:"Dear Elise… in waltz-y three. Count 1-2-3!",entertainer:"Silent-film piano time! Mind the swing.",cucaracha:"Honk honk! The car-horn classic!",sailor:"Way hay! Hold those long notes, sailor!",toccata:"Spooky organ… dun dun DUNNN!",funeral:"The 'you died' song. Don't let the signal die!",
wewish:"Figgy pudding for every rat! Waltz in three!",deck:"Fa-la-la-la-la! Deck the mesh with packets!",carol:"Ding dong! The bell loop everyone knows.",silent:"Shh… a calm one. Hold the long notes gently.",auld:"Countdown to the new year! Sing along, old friends.",swan:"Ballet time! Graceful… then dramatic!",susanna:"Banjo on my knee! Yee-haw, little rat!",sakura:"Cherry blossoms on the mesh. Festival drums!",bumblebee:"BZZZZ! The fastest song on the mesh. Good luck!",morning:"The cartoon sunrise song. Rise and shine!"};
