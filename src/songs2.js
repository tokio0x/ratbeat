/* ---------- 44 more public-domain songs (built with a small helper) ---------- */
DR.hab={k:'x.....x.x...x...',s:'....r.......r...',h:'x.x.x.x.x.x.x.x.'};BS.hab='R.....R.R...R...';BS.gym='R-----------';BS.root='R...........';
/* style -> drum / bass / chord-stab keys for the intro, A and B sections */
const STY={
  pop:{i:'popi',a:'pop',b:'dance',bs:'pop',bsb:'dance',k:'stab'},
  cozy:{i:'cozyi',a:'cozy',b:'pop',bs:'cozy',bsb:'pop',k:'cozy'},
  march:{i:'popi',a:'march',b:'pop',bs:'march',bsb:'pop',k:'stab'},
  dance:{i:'dancei',a:'dance',b:'techno',bs:'dance',bsb:'dance',k:'stab'},
  lull:{i:'lull',a:'lull',b:'cozy',bs:'lull',bsb:'cozy',k:'pad'},
  waltz:{i:'waltzi',a:'waltz',b:'waltzx',bs:'waltz',bsb:'waltz',k:'wz'},
  six:{i:'sixi',a:'six',b:'six',bs:'six',bsb:'six',k:'six'},
  hab:{i:'hab',a:'hab',b:'hab',bs:'hab',bsb:'hab',k:'pad'},
  none:{i:'none',a:'none',b:'cozyi',bs:'none',bsb:'lull',k:'pad'}
};
function mk(o){
  const S=STY[o.st||'pop'],tpb=o.tpb||8,rest=Array(tpb).fill('.').join(' '),A=o.A,B=o.B||{c:A.c,m:A.m,alt:1};
  const fc=A.c.split(' ')[0];
  return{id:o.id,pd:1,g:o.g,title:o.t,sub:o.s,bpm:o.bpm,dbpm:o.dbpm,ns:o.ns,beats:o.beats,tpb:o.tpb,steps:o.steps,sw:o.sw,hue:o.hue,preview:o.pv||'A',
    inst:o.inst||{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:o.order||(o.B?'I A B A B O':'I A B A O'),sec:{
    I:{c:o.ic||fc+' '+fc,d:S.i,b:S.bs,k:'pad',m:o.pk?rest+'|'+o.pk:''},
    A:{c:A.c,d:S.a,b:S.bs,k:o.k||S.k,m:A.m},
    B:{c:B.c,d:S.b,b:S.bsb,k:'arp',m:B.m},
    O:{c:o.oc||fc,d:'end',b:'end',k:'pad',m:o.om||rest}}};
}
const SQ={lead:'square',lcut:3000,bass:'triangle',bcut:800},TR={lead:'triangle',lcut:4200,bass:'triangle',bcut:800},SW={lead:'sawtooth',lcut:2400,bass:'sawtooth',bcut:550},SOFT={soft:1,lead:'triangle',bass:'triangle',bcut:700};
const W3={beats:3,tpb:6,steps:12},S68={beats:2,tpb:6,steps:12};
/* Bach's prelude: every half bar is n1 n2 n3 n4 n5 n3 n4 n5 */
const PRE=[['C','c4 e4 g4 c5 e5'],['Dm7/C','c4 d4 a4 d5 f5'],['G7/B','b3 d4 g4 d5 f5'],['C','c4 e4 g4 c5 e5'],['Am/C','c4 e4 a4 e5 a5'],['D7/C','c4 d4 f#4 a4 d5'],['G/B','b3 d4 g4 d5 g5'],['Cmaj7/B','b3 c4 e4 g4 c5'],['Am7','a3 c4 e4 g4 c5'],['D7/A','d3 a3 d4 f#4 c5'],['G','g3 b3 d4 g4 b4'],['C#dim/G','g3 a#3 e4 g4 c#5'],['Dm/F','f3 a3 d4 a4 d5'],['Fdim/F','f3 g#3 d4 f4 b4'],['C/E','e3 g3 c4 g4 c5'],['Fmaj7/E','e3 f3 a3 c4 f4']];
const octUp=s=>s.replace(/([a-g]#?b?)(\d)/g,(m,n,o)=>n+(+o+1));
const preM=PRE.map(([,n])=>{const a=octUp(n).split(' '),h=[...a,a[2],a[3],a[4]].join(' ');return h+'|'+h}).join('|'),preC=PRE.map(([c])=>c+' '+c).join(' ');

SONGS.push(
/* ---------- Xmas ---------- */
mk({id:'joy',g:'xmas',t:'Joy to the World',s:'Handel / Mason, 1839',bpm:112,hue:'#ffd54a',st:'pop',inst:SQ,
  A:{c:'C C F C C C G C G7 C',m:'c6 - b5 a5 g5 - - f5|e5 - d5 - c5 - - g5|a5 - - a5 b5 - - b5|c6 - - - - - - c6|c6 b5 a5 g5 g5 - f5 e5|. e5 e5 e5 e5 f5 g5 -|f5 e5 d5 d5 d5 e5 f5 -|e5 d5 c5 c6 - a5 g5 -|f5 e5 f5 - e5 - d5 -|c5 - - - - - - -'}}),
mk({id:'wenceslas',g:'xmas',t:'Good King Wenceslas',s:'Piae Cantiones, 1582',bpm:120,hue:'#7fd1ff',st:'march',inst:SQ,
  A:{c:'G G C G G G C G',m:'g5 - g5 - g5 - a5 -|g5 - g5 - d5 - - -|e5 - d5 - e5 - f#5 -|g5 - - - g5 - - -|g5 - g5 - g5 - a5 -|g5 - g5 - d5 - - -|e5 - d5 - e5 - f#5 -|g5 - - - g5 - - -'},
  B:{c:'G Em C G G D G C G',m:'d6 - c6 - b5 - a5 -|b5 - a5 - g5 - - -|e5 - d5 - e5 - f#5 -|g5 - - - g5 - - -|d5 - d5 - e5 - f#5 -|g5 - g5 - a5 - - -|d6 - c6 - b5 - a5 -|g5 - - - c6 - - -|g5 - - - - - - -'}}),
mk({id:'angels',g:'xmas',t:'Angels We Have Heard on High',s:'French carol, 1700s',bpm:116,hue:'#ffe9a8',st:'pop',inst:TR,
  A:{c:'F F F F F F F C',m:'a5 - a5 - a5 - c6 -|c6 - - bb5 a5 - - -|a5 - g5 - a5 - c6 -|a5 - - g5 f5 - - -|a5 - a5 - a5 - c6 -|c6 - - bb5 a5 - - -|a5 - g5 - a5 - c6 -|a5 - - g5 f5 - - -'},
  B:{c:'F Bb F C Bb C F F',m:'c6 - - d6 c6 bb5 a5 bb5|c6 - - bb5 a5 g5 a5 bb5|a5 - - bb5 a5 g5 f5 -|g5 - - c5 c5 - - -|f5 - g5 - a5 - bb5 -|a5 - - - g5 - - -|f5 - - - - - - -|. . . . . . . .'}}),
mk({id:'godrest',g:'xmas',t:'God Rest Ye Merry Gentlemen',s:'English carol, 1760',bpm:132,hue:'#ff6b6b',st:'dance',inst:SQ,pk:'. . . . . . e5 -',
  A:{c:'Em D Em B Em D Em B',m:'e5 - b5 - b5 - a5 -|g5 - f#5 - e5 - d5 -|e5 - f#5 - g5 - a5 -|b5 - - - - - e5 -|e5 - b5 - b5 - a5 -|g5 - f#5 - e5 - d5 -|e5 - f#5 - g5 - a5 -|b5 - - - - - b5 -'},
  B:{c:'Am G Em D Em B Em B',m:'c6 - a5 - b5 - c6 -|d6 - e6 - b5 - a5 -|g5 - e5 - f#5 - g5 -|a5 - - - g5 - a5 -|b5 - c6 - d6 - e6 -|b5 - a5 - g5 - f#5 -|e5 - - - - - - -|. . . . . . e5 -'}}),
mk({id:'adeste',g:'xmas',t:'O Come, All Ye Faithful',s:'Wade, 1751',bpm:112,hue:'#ffcf6b',st:'march',inst:SQ,pk:'. . . . . . g5 -',
  A:{c:'G D G D Em D A7 D',m:'g5 - - - d5 - g5 -|a5 - - - d5 - - -|b5 - a5 - b5 - c6 -|b5 - - - a5 - g5 -|g5 - - - f#5 - e5 -|f#5 - g5 - a5 - b5 -|f#5 - - - e5 - - d5|d5 - - - - - g5 -'}}),
mk({id:'hark',g:'xmas',t:'Hark! The Herald Angels Sing',s:'Mendelssohn, 1840',bpm:120,hue:'#ffb347',st:'march',inst:SQ,pk:'. . . . . . d5 -',
  A:{c:'G D G D G D A7 D',m:'g5 - g5 - - f#5 g5 -|b5 - b5 - a5 - - -|d6 - d6 - d6 - c6 -|b5 - a5 - b5 - - d5|g5 - g5 - - f#5 g5 -|b5 - b5 - a5 - - -|d6 - a5 - a5 - - f#5|f#5 - e5 - d5 - - d5'},
  B:{c:'G C G D C C D G',m:'d6 - d6 - d6 - g5 -|c6 - b5 - b5 - a5 -|d6 - d6 - d6 - g5 -|c6 - b5 - b5 - a5 -|e6 - e6 - e6 - d6 -|c6 - b5 - c6 - - -|a5 - b5 - c6 - d6 -|g5 - - g5 a5 - - d5'}}),
mk({id:'noel',g:'xmas',t:'The First Noel',s:'Cornish carol, 1823',bpm:132,...W3,hue:'#fff1a8',st:'waltz',inst:TR,pk:'. . . . e5 d5',
  A:{c:'C G F C F G F C',m:'c5 - - d5 e5 f5|g5 - - - a5 b5|c6 - b5 - a5 -|g5 - - - a5 b5|c6 - b5 - a5 -|g5 - a5 - b5 -|c6 - g5 - f5 -|e5 - - - e5 d5'},
  B:{c:'C G F G F G F C',m:'c5 - - d5 e5 f5|g5 - - - c6 b5|a5 - - - - -|g5 - - - c6 b5|a5 - - - - -|g5 - a5 - b5 -|c6 - g5 - f5 -|e5 - - - e5 d5'},om:'c5 - - - - -'}),
mk({id:'threekings',g:'xmas',t:'We Three Kings',s:'Hopkins, 1857',bpm:138,...W3,hue:'#c99bff',st:'waltz',inst:SW,
  A:{c:'Em Em Em Em G G D Em',m:'b5 - a5 g5 - e5|f#5 g5 f#5 e5 - -|b5 - a5 g5 - e5|f#5 g5 f#5 e5 - -|g5 - g5 a5 - a5|b5 - b5 d6 c6 b5|a5 b5 a5 g5 - f#5|e5 - - - - -'},om:'e5 - - - - -'}),
/* ---------- Classic ---------- */
mk({id:'spring',g:'classic',t:'Spring',s:'Vivaldi, 1725',bpm:200,dbpm:100,ns:1.5,hue:'#9be36b',st:'pop',inst:SW,pk:'. . . . . . e5 -',
  A:{c:'E E E E E B E E E E E B',m:'g#5 - g#5 - g#5 - f#5 e5|b5 - - - - - b5 a5|g#5 - g#5 - g#5 - f#5 e5|b5 - - - - - b5 a5|g#5 - a5 b5 a5 - g#5 -|f#5 - d#5 - b4 - e5 -|g#5 - g#5 - g#5 - f#5 e5|b5 - - - - - b5 a5|g#5 - g#5 - g#5 - f#5 e5|b5 - - - - - b5 a5|g#5 - a5 b5 a5 - g#5 -|f#5 - d#5 - b4 - e5 -'},om:'e5 - - - - - - -'}),
mk({id:'minuet',g:'classic',t:'Minuet in G',s:'Petzold, c.1725',bpm:132,...W3,hue:'#b8f0c8',st:'waltz',inst:TR,
  A:{c:'G G C G C G D D',m:'d6 - g5 a5 b5 c6|d6 - g5 - g5 -|e6 - c6 d6 e6 f#6|g6 - g5 - g5 -|c6 - d6 c6 b5 a5|b5 - c6 b5 a5 g5|f#5 - g5 a5 b5 g5|a5 - - - - -'},
  B:{c:'G G C G C G D G',m:'d6 - g5 a5 b5 c6|d6 - g5 - g5 -|e6 - c6 d6 e6 f#6|g6 - g5 - g5 -|c6 - d6 c6 b5 a5|b5 - c6 b5 a5 g5|a5 - b5 a5 g5 f#5|g5 - - - - -'},om:'g5 - - - - -'}),
mk({id:'fifth',g:'classic',t:'Symphony No. 5',s:'Beethoven, 1808',bpm:216,dbpm:108,ns:1.4,hue:'#ff7b54',st:'dance',inst:SW,
  A:{c:'Cm G Cm Cm G7 G7 Cm Cm',m:'. g5 g5 g5 eb5 - - -|. f5 f5 f5 d5 - - -|. g5 g5 g5 eb5 ab5 ab5 ab5|g5 eb6 eb6 eb6 c6 - - -|. g5 g5 g5 d5 ab5 ab5 ab5|g5 f6 f6 f6 d6 - - -|g6 - g6 f6 eb6 - eb6 d6|c6 - - - - - - -'},om:'c5 - - - - - - -'}),
mk({id:'mozart40',g:'classic',t:'Symphony No. 40',s:'Mozart, 1788',bpm:220,dbpm:110,ns:1.4,hue:'#7aa8ff',st:'pop',inst:SW,
  A:{c:'Gm Gm Gm Cm D7 D7 D7 Gm',m:'eb5 d5 d5 - eb5 d5 d5 -|eb5 d5 d5 - bb5 - - -|bb5 a5 g5 - g5 f5 eb5 -|eb5 d5 c5 - c5 - . .|d5 c5 c5 - d5 c5 c5 -|d5 c5 c5 - a5 - - -|a5 g5 f#5 - f#5 eb5 d5 -|d5 c5 bb4 - a4 - . .'},om:'g4 - - - - - - -'}),
mk({id:'danube',g:'classic',t:'The Blue Danube',s:'Johann Strauss II, 1866',bpm:168,...W3,hue:'#6fc8ff',st:'waltz',inst:TR,
  A:{c:'D D D D D D A7 A7 A7 A7 A7 A7 A7 A7 D D',m:'d5 - f#5 - a5 -|a5 - - - - -|. . a6 - a6 -|. . f#6 - f#6 -|d5 - f#5 - a5 -|a5 - - - - -|. . a6 - a6 -|. . g6 - g6 -|c#5 - e5 - b5 -|b5 - - - - -|. . b6 - b6 -|. . g6 - g6 -|c#5 - e5 - b5 -|b5 - - - - -|. . b6 - b6 -|. . f#6 - f#6 -'},om:'d5 - - - - -'}),
mk({id:'jesu',g:'classic',t:'Jesu, Joy of Man\'s Desiring',s:'Bach, 1723',bpm:72,beats:3,tpb:9,steps:12,hue:'#ffe0a3',st:'six',inst:TR,
  A:{c:'G G D D G G D G',m:'g5 a5 b5 d6 c6 c6 e6 d6 d6|g6 f#6 g6 d6 b5 g5 a5 b5 c6|d6 e6 d6 c6 b5 a5 b5 g5 f#5|g5 a5 d5 f#5 a5 c6 b5 a5 b5|g5 a5 b5 d6 c6 c6 e6 d6 d6|g6 f#6 g6 d6 b5 g5 a5 b5 c6|d6 e6 d6 c6 b5 a5 b5 g5 f#5|g5 - - - - - - - -'},om:'g5 - - - - - - - -'}),
mk({id:'prelude',g:'classic',t:'Prelude in C',s:'Bach, 1722',bpm:132,dbpm:66,ns:1.6,hue:'#d7e3ff',st:'none',inst:TR,order:'I A O',
  A:{c:preC,m:preM},oc:'C',om:'c4 e4 g4 c5 e5 - - -'}),
mk({id:'gymno',g:'classic',t:'Gymnopédie No. 1',s:'Satie, 1888',bpm:96,...W3,hue:'#cfd8e6',st:'waltz',inst:SOFT,ic:'Gmaj7 Dmaj7',order:'I A B O',
  A:{c:'Gmaj7 Dmaj7 Gmaj7 Dmaj7 Gmaj7 Dmaj7 Gmaj7 Dmaj7 Gmaj7 Dmaj7',m:'. . f#6 - a6 -|g6 - f#6 - c#6 -|b5 - c#6 - d6 -|a5 - - - - -|f#5 - - - - -|- - - - - -|. . f#6 - a6 -|g6 - f#6 - c#6 -|b5 - c#6 - d6 -|a5 - - - - -'},
  B:{c:'Gmaj7 Dmaj7 Gmaj7 Dmaj7 Gmaj7 Dmaj7',m:'c#6 - - - - -|f#6 - - - - -|e6 - - - - -|. . a5 - b5 -|c#6 - - - - -|d6 - - - - -'},om:'d6 - - - - -',oc:'Dmaj7',k:'wz'}),
mk({id:'newworld',g:'classic',t:'Largo (Going Home)',s:'Dvořák, 1893',bpm:100,hue:'#f2c48d',st:'lull',inst:SOFT,
  A:{c:'C C G G C C G7 C',m:'e5 - - g5 g5 - - -|e5 - - d5 c5 - - -|d5 - e5 - g5 - e5 -|d5 - - - - - - -|e5 - - g5 g5 - - -|e5 - - d5 c5 - - -|d5 - e5 - d5 - c5 -|c5 - - - - - - -'},om:'c5 - - - - - - -'}),
mk({id:'k545',g:'classic',t:'Sonata facile',s:'Mozart, 1788',bpm:144,hue:'#ffd1e8',st:'pop',inst:TR,
  A:{c:'C G7 F C Am G Dm C',m:'c5 - - - e5 - g5 -|b4 - - c5 d5 c5 - -|a5 - - - g5 - c6 -|g5 - f5 - e5 - - -|a4 b4 c5 d5 e5 f5 g5 a5|g5 f5 e5 d5 c5 b4 a4 g4|f4 g4 a4 b4 c5 d5 e5 f5|e5 d5 c5 b4 a4 g4 f4 e4'},om:'c5 - - - - - - -'}),
/* ---------- Stage ---------- */
mk({id:'tell',g:'stage',t:'William Tell Overture',s:'Rossini, 1829',bpm:300,dbpm:150,ns:2,hue:'#ff9f1c',st:'dance',inst:SQ,
  A:{c:'C C C G7 G7 C C C',m:'g5 g5 g5 - g5 g5 g5 -|g5 g5 g5 - c6 - d6 -|e6 - - - g5 g5 g5 -|g5 g5 g5 - g5 g5 g5 -|c6 - e6 - d6 - - -|g5 g5 g5 - g5 g5 g5 -|g5 g5 g5 - c6 - d6 -|e6 - c6 - e6 - g6 -'},om:'c6 - - - - - - -'}),
mk({id:'habanera',g:'stage',t:'Habanera',s:'Bizet, Carmen, 1875',bpm:144,dbpm:72,ns:1.3,hue:'#e63950',st:'hab',inst:SW,
  A:{c:'Dm Dm A7 A7 Dm Dm A7 Dm',m:'d6 - - - c#6 - - c6|c6 - b5 - bb5 - - a5|ab5 - - - g5 - - f#5|f5 - e5 - - - . .|d6 - - - c#6 - - c6|c6 - b5 - bb5 - - a5|g5 - - - f5 - e5 -|d5 - - - . . . .'},om:'d5 - - - - - - -'}),
mk({id:'bridal',g:'stage',t:'Bridal Chorus',s:'Wagner, Lohengrin, 1850',bpm:100,hue:'#fff5f5',st:'lull',inst:SOFT,pk:'. . . . . . g4 -',
  A:{c:'C C G7 C F C G C',m:'c5 - - c5 c5 - - -|- - - - - - g4 -|d5 - - b4 c5 - - -|- - - - - - g4 -|c5 - f5 - - f5 e5 d5|c5 - - b4 c5 - d5 -|g4 - - - - - - -|. . . . . . g4 -'},om:'c5 - - - - - - -'}),
/* ---------- Folk ---------- */
mk({id:'camptown',g:'folk',t:'Camptown Races',s:'Stephen Foster, 1850',bpm:160,hue:'#ffb86b',st:'pop',inst:SQ,
  A:{c:'C C C G7 C F C G7',m:'g5 g5 e5 g5 a5 g5 e5 -|e5 d5 - - e5 d5 - -|g5 g5 e5 g5 a5 g5 e5 -|d5 - e5 d5 c5 - - -|c5 - c5 e5 g5 - c6 -|a5 - a5 c6 g5 - - -|g5 g5 e5 g5 a5 g5 e5 -|d5 e5 f5 e5 d5 - c5 -'},om:'c5 - - - - - - -'}),
mk({id:'saints',g:'folk',t:'When the Saints Go Marching In',s:'Spiritual',bpm:168,hue:'#ffd23f',st:'march',inst:SQ,
  A:{c:'C C C C C C G7 G7 C C7 F F C G7 C C',m:'. c5 e5 f5 g5 - - -|- - - - . c5 e5 f5|g5 - - - - - - -|- - - - . c5 e5 f5|g5 - - - e5 - - -|c5 - - - e5 - - -|d5 - - - - - - -|- - - - e5 - e5 -|d5 - c5 - - - c5 -|e5 - - - g5 - g5 -|f5 - - - - - - -|- - - - e5 - f5 -|g5 - - - e5 - - -|c5 - - - d5 - - -|c5 - - - - - - -|. . . . . . . .'},om:'c5 - - - - - - -'}),
mk({id:'clementine',g:'folk',t:'Oh My Darling, Clementine',s:'American ballad, 1884',bpm:132,...W3,hue:'#ffc9a1',st:'waltz',inst:SQ,pk:'. . . . c5 c5',
  A:{c:'C C C G G7 C G7 C',m:'c5 - g4 - e5 e5|e5 - c5 - c5 e5|g5 - - g5 f5 e5|d5 - - - d5 e5|f5 - - f5 e5 d5|e5 - c5 - c5 e5|d5 - g4 - b4 d5|c5 - - - c5 c5'},om:'c5 - - - - -'}),
mk({id:'greensleeves',g:'folk',t:'Greensleeves',s:'English ballad, 1580',bpm:150,...W3,hue:'#5fd18b',st:'waltz',inst:TR,pk:'. . . . a5 -',
  A:{c:'Am C G Em Am E E Am Am C G Em Am E Am Am',m:'c6 - - - d6 -|e6 - - f6 e6 -|d6 - - - b5 -|g5 - - a5 b5 -|c6 - - - a5 -|a5 - - g#5 a5 -|b5 - - - g#5 -|e5 - - - a5 -|c6 - - - d6 -|e6 - - f6 e6 -|d6 - - - b5 -|g5 - - a5 b5 -|c6 - - b5 a5 -|g#5 - - f#5 g#5 -|a5 - - - - -|. . . . a5 -'},om:'a5 - - - - -'}),
mk({id:'scarborough',g:'folk',t:'Scarborough Fair',s:'English ballad',bpm:126,...W3,hue:'#a3c4a8',st:'waltz',inst:TR,
  A:{c:'Dm Dm C Dm F Dm G Am Dm Dm C Dm Dm C C Dm',m:'d5 - - - d5 -|a5 - - - a5 -|e5 - - f5 e5 -|d5 - - - - -|. . a5 - c6 -|d6 - - - c6 -|a5 - b5 - g5 -|a5 - - - - -|d6 - - - d6 -|d6 - a5 - a5 -|g5 - f5 - e5 -|d5 - c5 - - -|d5 - a5 - - -|g5 - f5 - - -|e5 - d5 - c5 -|d5 - - - - -'},om:'d5 - - - - -'}),
mk({id:'washerwoman',g:'folk',t:'The Irish Washerwoman',s:'Irish jig, 1700s',bpm:120,...S68,hue:'#3fbf6f',st:'six',inst:SQ,
  A:{c:'G G Am D G G D G',m:'b5 g5 g5 d5 g5 g5|b5 g5 b5 d6 c6 b5|c6 a5 a5 e5 a5 a5|c6 a5 c6 e6 d6 c6|b5 g5 g5 d5 g5 g5|b5 g5 b5 d6 c6 b5|c6 b5 c6 a5 d6 c6|b5 g5 g5 g5 - -'},om:'g5 - - - - -'}),
mk({id:'amazing',g:'folk',t:'Amazing Grace',s:'American hymn, 1835',bpm:96,...W3,hue:'#ffe3b0',st:'waltz',inst:SOFT,pk:'. . . . d5 -',order:'I A B O',
  A:{c:'G G C G G G D D G G C G G D G G',m:'g5 - - - b5 g5|b5 - - - a5 -|g5 - - - e5 -|d5 - - - d5 -|g5 - - - b5 g5|b5 - - - a5 -|d6 - - - - -|d6 - - - b5 -|d6 - - - b5 g5|b5 - - - a5 -|g5 - - - e5 -|d5 - - - d5 -|g5 - - - b5 g5|b5 - - - a5 -|g5 - - - - -|. . . . d5 -'},om:'g5 - - - - -'}),
/* ---------- Kids ---------- */
mk({id:'mary',g:'kids',t:'Mary Had a Little Lamb',s:'Nursery rhyme, 1830',bpm:120,hue:'#ffd6e8',st:'cozy',inst:TR,
  A:{c:'C C G C C C G C',m:'e5 - d5 - c5 - d5 -|e5 - e5 - e5 - - -|d5 - d5 - d5 - - -|e5 - g5 - g5 - - -|e5 - d5 - c5 - d5 -|e5 - e5 - e5 - e5 -|d5 - d5 - e5 - d5 -|c5 - - - - - - -'},om:'c5 - - - - - - -'}),
mk({id:'london',g:'kids',t:'London Bridge',s:'Nursery rhyme, 1744',bpm:120,hue:'#9ad0ff',st:'cozy',inst:SQ,
  A:{c:'C C G C C C G C',m:'g5 - - a5 g5 - f5 -|e5 - f5 - g5 - - -|d5 - e5 - f5 - - -|e5 - f5 - g5 - - -|g5 - - a5 g5 - f5 -|e5 - f5 - g5 - - -|d5 - - - g5 - - -|e5 - c5 - - - - -'},om:'c5 - - - - - - -'}),
mk({id:'rowboat',g:'kids',t:'Row, Row, Row Your Boat',s:'Nursery rhyme, 1852',bpm:100,...S68,hue:'#7fe0ff',st:'six',inst:TR,
  A:{c:'C C C C C C G C',m:'c5 - - c5 - -|c5 - d5 e5 - -|e5 - d5 e5 - f5|g5 - - - - -|c6 c6 c6 g5 g5 g5|e5 e5 e5 c5 c5 c5|g5 - f5 e5 - d5|c5 - - - - -'},om:'c5 - - - - -'}),
mk({id:'frere',g:'kids',t:'Frère Jacques',s:'French round, 1780',bpm:120,hue:'#ffe08a',st:'cozy',inst:TR,
  A:{c:'C C C C C C C C',m:'c5 - d5 - e5 - c5 -|c5 - d5 - e5 - c5 -|e5 - f5 - g5 - - -|e5 - f5 - g5 - - -|g5 a5 g5 f5 e5 - c5 -|g5 a5 g5 f5 e5 - c5 -|c5 - g4 - c5 - - -|c5 - g4 - c5 - - -'},om:'c5 - - - - - - -'}),
mk({id:'oldmac',g:'kids',t:'Old MacDonald',s:'Folk song, 1917',bpm:144,hue:'#ffcc66',st:'pop',inst:SQ,
  A:{c:'C F C C C F G C',m:'c6 - c6 - c6 - g5 -|a5 - a5 - g5 - - -|e6 - e6 - d6 - d6 -|c6 - - - - - g5 -|c6 - c6 - c6 - g5 -|a5 - a5 - g5 - - -|e6 - e6 - d6 - d6 -|c6 - - - - - - -'},
  B:{c:'C C C C C F G C',m:'g5 g5 c6 - c6 - - -|g5 g5 c6 - c6 - - -|c6 c6 c6 - c6 c6 c6 -|c6 c6 c6 c6 c6 - c6 -|c6 - c6 - c6 - g5 -|a5 - a5 - g5 - - -|e6 - e6 - d6 - d6 -|c6 - - - - - - -'},om:'c6 - - - - - - -'}),
mk({id:'weasel',g:'kids',t:'Pop Goes the Weasel',s:'Nursery rhyme, 1850s',bpm:116,...S68,hue:'#ff9ecf',st:'six',inst:SQ,
  A:{c:'C C G7 C C C F C',m:'c5 - c5 d5 - d5|e5 g5 e5 c5 - -|c5 - c5 d5 - d5|e5 - - c5 - -|c5 - c5 d5 - d5|e5 g5 e5 c5 - -|a5 - - d5 - f5|e5 - - c5 - -'},om:'c5 - - - - -'}),
mk({id:'yankee',g:'kids',t:'Yankee Doodle',s:'American song, 1770s',bpm:150,hue:'#ff6b81',st:'march',inst:SQ,
  A:{c:'C G C G F C F C',m:'c6 c6 d6 e6 c6 e6 d6 g5|c6 c6 d6 e6 c6 - b5 -|c6 c6 d6 e6 f6 e6 d6 c6|b5 g5 a5 b5 c6 - c6 -|a5 - b5 a5 g5 a5 b5 c6|g5 a5 g5 f5 e5 - g5 -|a5 - b5 a5 g5 a5 b5 c6|a5 g5 c6 b5 c6 - c6 -'},om:'c6 - - - - - - -'}),
mk({id:'hotcross',g:'kids',t:'Hot Cross Buns',s:'Street cry, 1700s',bpm:132,hue:'#e8b07a',st:'cozy',inst:TR,order:'I A B A B A O',
  A:{c:'C C C C',m:'e5 - d5 - c5 - - -|e5 - d5 - c5 - - -|c5 c5 c5 c5 d5 d5 d5 d5|e5 - d5 - c5 - - -'},
  B:{c:'C C C C',m:'e6 - d6 - c6 - - -|e6 - d6 - c6 - - -|c6 c6 c6 c6 d6 d6 d6 d6|e6 - d6 - c6 - - -'},om:'c5 - - - - - - -'}),
mk({id:'itsy',g:'kids',t:'Itsy Bitsy Spider',s:'Nursery rhyme, 1910',bpm:108,...S68,hue:'#b5a1ff',st:'six',inst:TR,pk:'. . . . g4 -',
  A:{c:'C C G7 C C C G7 C C C G7 C G7 C G7 C',m:'c5 - c5 c5 - d5|e5 - - e5 - -|e5 - d5 c5 - d5|e5 - - c5 - -|e5 - - e5 - f5|g5 - - g5 - -|f5 - e5 f5 - g5|e5 - - - - -|c5 - - c5 - d5|e5 - - e5 - -|d5 - c5 d5 - e5|c5 - - g4 - -|g4 - g4 c5 - c5|c5 - d5 e5 - -|e5 - d5 c5 - d5|e5 - c5 - - -'},order:'I A B O',om:'c5 - - - - -'}),
mk({id:'lullaby',g:'kids',t:'Lullaby',s:'Brahms, 1868',bpm:120,...W3,hue:'#b9c8ff',st:'waltz',inst:SOFT,pk:'. . . . e5 e5',order:'I A B O',
  A:{c:'C C G7 G7 G7 G7 G7 C',m:'g5 - - - e5 e5|g5 - - - e5 g5|c6 - b5 - - a5|a5 - g5 - d5 e5|f5 - - - d5 e5|f5 - - - d5 f5|b5 a5 g5 - b5 -|c6 - - - e5 e5'},om:'c6 - - - - -'}),
mk({id:'thisoldman',g:'kids',t:'This Old Man',s:'Counting song, 1870s',bpm:132,hue:'#ffd166',st:'cozy',inst:SQ,
  A:{c:'C C G7 C C G7 C C',m:'g5 - e5 - g5 - - -|g5 - e5 - g5 - - -|a5 g5 f5 e5 d5 e5 f5 -|e5 f5 g5 - c5 c5 c5 -|c5 d5 e5 f5 g5 - - -|g5 - d5 - d5 - f5 -|e5 - d5 - c5 - - -|. . . . . . . .'},om:'c5 - - - - - - -'}),
/* ---------- Japan ---------- */
mk({id:'kojo',g:'japan',t:'Kōjō no Tsuki',s:'Taki Rentarō, 1901',bpm:110,hue:'#c9b6ff',st:'lull',inst:SOFT,order:'I A B O',
  A:{c:'Am Am Dm E Am Am E Am',m:'e5 - e5 - a5 - b5 -|c6 - b5 - a5 - - -|f5 - f5 - e5 - d5 -|e5 - - - - - - -|e5 - e5 - a5 - b5 -|c6 - b5 - a5 - - -|f5 - d5 - e5 - - -|- - - - - - - -'},om:'a5 - - - - - - -'}),
mk({id:'furusato',g:'japan',t:'Furusato',s:'Okano Teiichi, 1914',bpm:100,...W3,hue:'#9fe0b5',st:'waltz',inst:SOFT,order:'I A B O',
  A:{c:'C G C C C F G C',m:'c5 - c5 - c5 -|d5 - - e5 d5 -|e5 - e5 - f5 -|g5 - - - - -|e5 - f5 - g5 -|a5 - - g5 f5 -|e5 - f5 - d5 -|c5 - - - - -'},om:'c5 - - - - -'}),
mk({id:'chocho',g:'japan',t:'Chōchō',s:'School song, 1881',bpm:132,hue:'#ffe066',st:'cozy',inst:TR,
  A:{c:'C G7 C C G7 C C C',m:'g5 e5 e5 - f5 d5 d5 -|c5 d5 e5 f5 g5 g5 g5 -|g5 e5 e5 - f5 d5 d5 -|c5 e5 g5 g5 c5 - - -|d5 d5 d5 d5 d5 e5 f5 -|e5 e5 e5 e5 e5 f5 g5 -|g5 e5 e5 - f5 d5 d5 -|c5 e5 g5 g5 c5 - - -'},om:'c5 - - - - - - -'}),
/* ---------- Variety ---------- */
mk({id:'chopsticks',g:'meme',t:'Chopsticks',s:'Euphemia Allen, 1877',bpm:132,...W3,hue:'#ffa6c9',st:'waltz',inst:SQ,
  A:{c:'G7 G7 C C G7 G7 C C',m:'f5 g5 f5 g5 f5 g5|f5 g5 f5 g5 f5 g5|e5 g5 e5 g5 e5 g5|e5 g5 e5 g5 e5 g5|d5 b5 d5 b5 d5 b5|d5 b5 d5 b5 c5 c6|c6 - b5 - a5 -|b5 - c6 - - -'},om:'c6 - - - - -'}),
mk({id:'hatdance',g:'meme',t:'Mexican Hat Dance',s:'Jarabe Tapatío, 1800s',bpm:160,hue:'#ff7f3f',st:'pop',inst:SQ,
  A:{c:'C C G G C C G C',m:'g5 c6 g5 c6 g5 c6 . .|g5 c6 d6 c6 b5 c6 d6 .|g5 b5 g5 b5 g5 b5 . .|g5 b5 c6 b5 a5 b5 c6 .|g5 c6 g5 c6 g5 c6 . .|g5 c6 d6 c6 b5 c6 d6 .|g5 b5 g5 b5 g5 b5 . .|g5 b5 c6 b5 a5 b5 c6 .'},om:'c6 - - - - - - -'})
);
/* short tunes repeat more so every song runs at least ~40 s */
{const ORD={tell:'I A B A B A B A O',washerwoman:'I A B A B A B O',weasel:'I A B A B A B O',rowboat:'I A B A B A B O',fifth:'I A B A B A O',mozart40:'I A B A B A O',lullaby:'I A B A B O',itsy:'I A B A O',threekings:'I A B A B O',furusato:'I A B A B O',gymno:'I A B A B O',clementine:'I A B A B O',kojo:'I A B A O',chopsticks:'I A B A B O'};for(const s of SONGS)if(ORD[s.id])s.order=ORD[s.id]}
