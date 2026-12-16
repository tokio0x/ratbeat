/* ---------- songs: 1 token = 8th note, 8 per bar, "-" hold, "." rest ---------- */
const DR={
cozyw:{k:'x...........',s:'....r...r...',h:'x.x.x.x.x.x.'},
cozywi:{k:'x...........',s:'............',h:'x...x...x...'},
cozy:{k:'x.......x.....x.',s:'....r.......r...',h:'x.x.x.x.x.x.x.x.'},
cozyi:{k:'x.......x.......',s:'................',h:'x...x...x...x...'},
pop:{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'},
popi:{k:'x.......x.......',s:'................',h:'x.x.x.x.x.x.x.x.'},
dance:{k:'x...x...x...x...',s:'....x.......x...',h:'..o...o...o...o.'},
dancei:{k:'x...x...x...x...',s:'................',h:'..x...x...x...x.'},
lull:{k:'x.........x.....',s:'............r...',h:'x...x...x...x...'},
dnb:{k:'x.........x.....',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'},
dnbi:{k:'x.........x.....',s:'................',h:'x.x.x.x.x.x.x.x.'},
funk:{k:'x..x..x...x..x..',s:'....x..r.r..x...',h:'x.xxx.xxx.xxx.xx'},
march:{k:'x.......x.......',s:'....x.......x...',h:'x...x...x...x...'},
elise:{k:'x.....',s:'....x.',h:'x.x.x.'},
sleigh:{k:'x.......x.......',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'},
waltz:{k:'x...........',s:'....r...r...',h:'x.x.x.x.x.x.'},
waltzi:{k:'x...........',s:'',h:'x...x...x...'},
waltzx:{k:'x.....x.....',s:'....x...x...',h:'xxxxxxxxxxxx'},
six:{k:'x.....x.....',s:'......r.....',h:'x.x.x.x.x.x.'},
sixi:{k:'x...........',s:'',h:'x.....x.....'},
taiko:{k:'x..x..x...x.x...',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.'},
techno:{k:'x...x...x...x...',s:'....r.......r...',h:'..o...o...o...o.'},
technoi:{k:'x...x...x...x...',s:'',h:'..x...x...x...x.'},
technox:{k:'x...x...x...x...',s:'....x.......x...',h:'xxoxxxoxxxoxxxox'},
end:{k:'x...............',s:'',h:''},none:{k:'',s:'',h:''}};
const BS={cozyw:'R.......5.O.',cozy:'R.....5.R...O...',pop:'R...R.R.R...R.5.',dance:'R.O.R.O.R.O.R.O.',lull:'R-------5-------',dnb:'R-----R---5-----',funk:'R..R..O.R.5..R.O',end:'R---------------',march:'R.......5.......',elise:'R.....',waltz:'R.......5...',six:'R.....5.....',taiko:'R..R..R.R...5...',techno:'..RR..RR..RR..RO',none:''};
const CS={cozy:'..x...x...x..x..',pad:'P',arp:'A',pop:'x.....x.x.......',stab:'..x...x...x...x.',funk:'..x..x....x..x..',wz:'....x...x...',six:'......x.....'};
const SONGS=[
{id:'twinkle',pd:1,g:'kids',title:'Twinkle Twinkle',sub:'French folk tune, 1761',bpm:100,hue:'#ffe66b',preview:'A',inst:{lead:'triangle',lcut:4000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'C G',d:'lull',b:'lull',k:'pad',m:''},
A:{c:'C C F C C G C G',d:'lull',b:'pop',k:'arp',m:'c5 - c5 - g5 - g5 -|a5 - a5 - g5 - - -|f5 - f5 - e5 - e5 -|d5 - d5 - c5 - - -|g5 - g5 - f5 - f5 -|e5 - e5 - d5 - - -|g5 - g5 - f5 - f5 -|e5 - e5 - d5 - - -'},
B:{c:'C C F C',d:'popi',b:'pop',k:'pad',m:'c5 - c5 - g5 - g5 -|a5 - a5 - g5 - - -|f5 - f5 - e5 - e5 -|d5 - d5 - c5 - - -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - - - -'}}},
{id:'korobeiniki',pd:1,g:'folk',title:'Korobeiniki',sub:'Russian folk song, 1861',bpm:144,hue:'#ff5a4f',preview:'A',inst:{lead:'square',lcut:2800,bass:'triangle',bcut:800},order:'I A B A B A O',sec:{
I:{c:'Am E',d:'dancei',b:'dance',k:'stab',m:''},
A:{c:'Am Am E Am Dm C E Am',d:'dance',b:'dance',k:'stab',m:'e5 - b4 c5 d5 - c5 b4|a4 - a4 c5 e5 - d5 c5|b4 - - c5 d5 - e5 -|c5 - a4 - a4 - . .|. d5 - f5 a5 - g5 f5|e5 - - c5 e5 - d5 c5|b4 - b4 c5 d5 - e5 -|c5 - a4 - a4 - . .'},
B:{c:'Am E Am E Am E Am E',d:'pop',b:'pop',k:'pad',m:'e5 - - - c5 - - -|d5 - - - b4 - - -|c5 - - - a4 - - -|g#4 - - - b4 - . .|e5 - - - c5 - - -|d5 - - - b4 - - -|c5 - e5 - a5 - - -|g#5 - - - - - . .'},
O:{c:'Am',d:'end',b:'end',k:'pad',m:'a4 - - - - - - -'}}},
{id:'turkish',pd:1,g:'meme',title:'Turkish March',sub:'Mozart, 1783',bpm:232,dbpm:116,ns:1.8,hue:'#ffd23f',preview:'A',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A C B D A C O',sec:{
I:{c:'Am E',d:'march',b:'march',k:'stab',m:''},
A:{c:'Am Am E Am Am G Em Em',d:'march',b:'march',k:'stab',m:'b4 a4 g#4 a4 c5 - . .|d5 c5 b4 c5 e5 - . .|f5 e5 d#5 e5 b5 a5 g#5 a5|b5 a5 g#5 a5 c6 - - -|a5 - c6 - b5 - a5 -|g5 - a5 - b5 - a5 -|g5 - a5 - b5 - a5 -|g5 - f#5 - e5 - - -'},
C:{c:'Am Am E Am Am G E Am',d:'march',b:'march',k:'stab',m:'b4 a4 g#4 a4 c5 - . .|d5 c5 b4 c5 e5 - . .|f5 e5 d#5 e5 b5 a5 g#5 a5|b5 a5 g#5 a5 c6 - - -|a5 - c6 - b5 - a5 -|g5 - a5 - b5 - a5 -|g5 - a5 - b5 - g#5 -|a5 - - - . . . .'},
B:{c:'Am Am E Am Am G Em Em',d:'pop',b:'march',k:'pad',m:'b3 a3 g#3 a3 c4 - . .|d4 c4 b3 c4 e4 - . .|f4 e4 d#4 e4 b4 a4 g#4 a4|b4 a4 g#4 a4 c5 - - -|a4 - c5 - b4 - a4 -|g4 - a4 - b4 - a4 -|g4 - a4 - b4 - a4 -|g4 - f#4 - e4 - - -'},
D:{c:'Am Am E Am Am G E Am',d:'pop',b:'march',k:'pad',m:'b3 a3 g#3 a3 c4 - . .|d4 c4 b3 c4 e4 - . .|f4 e4 d#4 e4 b4 a4 g#4 a4|b4 a4 g#4 a4 c5 - - -|a4 - c5 - b4 - a4 -|g4 - a4 - b4 - a4 -|g4 - a4 - b4 - g#4 -|a4 - - - . . . .'},
O:{c:'Am',d:'end',b:'end',k:'pad',m:'a4 - - - - - - -'}}},
{id:'jingle',pd:1,g:'xmas',title:'Jingle Bells',sub:'Winter classic, 1857',bpm:132,hue:'#7dffb0',preview:'A',inst:{lead:'square',lcut:3200,bass:'triangle',bcut:900},order:'I A B A B O',sec:{
I:{c:'C G7',d:'sleigh',b:'pop',k:'pop',m:''},
A:{c:'C C C C F C D7 G7',d:'sleigh',b:'pop',k:'pop',m:'e5 - e5 - e5 - - -|e5 - e5 - e5 - - -|e5 - g5 - c5 - - d5|e5 - - - - - - -|f5 - f5 - f5 - - f5|f5 - e5 - e5 - e5 e5|e5 - d5 - d5 - e5 -|d5 - - - g5 - - -'},
B:{c:'C C C C F C G7 C',d:'sleigh',b:'pop',k:'stab',m:'e5 - e5 - e5 - - -|e5 - e5 - e5 - - -|e5 - g5 - c5 - - d5|e5 - - - - - - -|f5 - f5 - f5 - - f5|f5 - e5 - e5 - e5 e5|g5 - g5 - f5 - d5 -|c5 - - - - - - -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c6 - - - - - - -'}}},
{id:'cancan',pd:1,g:'stage',title:'Can-Can',sub:'Offenbach, 1858',bpm:152,hue:'#ff7aa2',preview:'A',inst:{lead:'square',lcut:3600,bass:'triangle',bcut:900},order:'I A B C A O',sec:{
I:{c:'G D7',d:'dancei',b:'dance',k:'stab',m:''},
A:{c:'G G D7 G G G D7 G',d:'pop',b:'pop',k:'stab',m:'g4 - - - a4 c5 b4 a4|d5 - d5 - d5 e5 b4 c5|a4 - a4 - a4 c5 b4 a4|g4 g5 f#5 e5 d5 c5 b4 a4|g4 - - - a4 c5 b4 a4|d5 - d5 - d5 e5 b4 c5|a4 - a4 - a4 c5 b4 a4|g4 d5 b4 a4 g4 - . .'},
B:{c:'G G D7 G G G D7 G',d:'dance',b:'dance',k:'arp',m:'g4 - - - a4 c5 b4 a4|d5 - d5 - d5 e5 b4 c5|a4 - a4 - a4 c5 b4 a4|g4 g5 f#5 e5 d5 c5 b4 a4|g4 - - - a4 c5 b4 a4|d5 - d5 - d5 e5 b4 c5|a4 - a4 - a4 c5 b4 a4|g4 d5 b4 a4 g4 - . .'},
C:{c:'G G D7 G G G D7 G',d:'dnb',b:'dnb',k:'stab',m:'g5 - - - a5 c6 b5 a5|d6 - d6 - d6 e6 b5 c6|a5 - a5 - a5 c6 b5 a5|g5 g6 f#6 e6 d6 c6 b5 a5|g5 - - - a5 c6 b5 a5|d6 - d6 - d6 e6 b5 c6|a5 - a5 - a5 c6 b5 a5|g5 d6 b5 a5 g5 - . .'},
O:{c:'G',d:'end',b:'end',k:'pad',m:'g5 - - - - - - -'}}},
{id:'ode',pd:1,g:'classic',title:'Ode to Joy',sub:'Beethoven, 1824',bpm:116,hue:'#c9a6ff',preview:'A',inst:{lead:'triangle',lcut:4200,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'C G',d:'popi',b:'pop',k:'arp',m:''},
A:{c:'C G C G C G C C',d:'pop',b:'pop',k:'arp',m:'e5 - e5 - f5 - g5 -|g5 - f5 - e5 - d5 -|c5 - c5 - d5 - e5 -|e5 - - d5 d5 - - -|e5 - e5 - f5 - g5 -|g5 - f5 - e5 - d5 -|c5 - c5 - d5 - e5 -|d5 - - c5 c5 - - -'},
B:{c:'G G7 G7 G C G C C',d:'pop',b:'pop',k:'pad',m:'d5 - d5 - e5 - c5 -|d5 - e5 f5 e5 - c5 -|d5 - e5 f5 e5 - d5 -|c5 - d5 - g4 - - -|e5 - e5 - f5 - g5 -|g5 - f5 - e5 - d5 -|c5 - c5 - d5 - e5 -|d5 - - c5 c5 - - -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - - - -'}}},
{id:'mountain',pd:1,g:'stage',title:'Hall of the Mountain King',sub:'Grieg, 1875',bpm:140,hue:'#5fe3ff',preview:'B',inst:{lead:'sawtooth',lcut:2000,bass:'sawtooth',bcut:500},order:'I A B A B O',sec:{
I:{c:'Bm Bm',d:'dnbi',b:'dnb',k:'stab',m:''},
A:{c:'Bm C# Bm Bm Bm C# Bm Bm',d:'pop',b:'pop',k:'stab',m:'b4 c#5 d5 e5 f#5 d5 f#5 -|e#5 c#5 e#5 - e5 c5 e5 -|b4 c#5 d5 e5 f#5 d5 f#5 b5|a5 f#5 d5 f#5 a5 - - -|b4 c#5 d5 e5 f#5 d5 f#5 -|e#5 c#5 e#5 - e5 c5 e5 -|b4 c#5 d5 e5 f#5 d5 f#5 b5|a5 f#5 d5 f#5 a5 - - -'},
B:{c:'F#m G# F#m F#m Bm C# Bm Bm',d:'dnb',b:'dnb',k:'arp',m:'f#5 g#5 a5 b5 c#6 a5 c#6 -|c6 g#5 c6 - b5 g5 b5 -|f#5 g#5 a5 b5 c#6 a5 c#6 f#6|e6 c#6 a5 c#6 e6 - - -|b4 c#5 d5 e5 f#5 d5 f#5 -|e#5 c#5 e#5 - e5 c5 e5 -|b4 c#5 d5 e5 f#5 d5 f#5 b5|a5 f#5 d5 f#5 a5 - - -'},
O:{c:'Bm',d:'end',b:'end',k:'pad',m:'b4 - - - - - - -'}}},
{id:'canon',pd:1,g:'classic',title:'Canon in D',sub:'Pachelbel, c.1680',bpm:176,dbpm:88,ns:1.2,hue:'#9ef0ff',preview:'A',inst:{lead:'sawtooth',lcut:2600,bass:'sawtooth',bcut:600},order:'I A B C B C O',sec:{
I:{c:'D A',d:'popi',b:'pop',k:'pad',m:''},
A:{c:'D A Bm F#m G D G A',d:'popi',b:'pop',k:'pad',m:'f#5 - - - - - - -|e5 - - - - - - -|d5 - - - - - - -|c#5 - - - - - - -|b4 - - - - - - -|a4 - - - - - - -|b4 - - - - - - -|c#5 - - - - - - -'},
B:{c:'D A Bm F#m G D G A',d:'pop',b:'pop',k:'pad',m:'d6 - - - - - - -|c#6 - - - - - - -|b5 - - - - - - -|a5 - - - - - - -|g5 - - - - - - -|f#5 - - - - - - -|g5 - - - - - - -|e5 - - - - - - -'},
C:{c:'D A Bm F#m G D G A',d:'dnb',b:'dnb',k:'stab',m:'d5 f#5 a5 d6 a5 f#5 d5 f#5|c#5 e5 a5 c#6 a5 e5 c#5 e5|d5 f#5 b5 d6 b5 f#5 d5 f#5|c#5 f#5 a5 c#6 a5 f#5 c#5 f#5|d5 g5 b5 d6 b5 g5 d5 g5|d5 f#5 a5 d6 a5 f#5 d5 f#5|d5 g5 b5 d6 b5 g5 d5 g5|c#5 e5 a5 c#6 a5 e5 c#5 e5'},
O:{c:'D',d:'end',b:'end',k:'pad',m:'d5 - - - - - - -'}}},
{id:'nacht',pd:1,g:'classic',title:'Eine kleine Nachtmusik',sub:'Mozart, 1787',bpm:132,hue:'#ffb0d9',preview:'A',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'G D7',d:'popi',b:'pop',k:'stab',m:''},
A:{c:'G G D7 D7 G D7 G G',d:'pop',b:'pop',k:'stab',m:'g5 - . d5 g5 - . d5|g5 d5 g5 b5 d6 - . .|c6 - . a5 c6 - . a5|c6 a5 f#5 a5 d5 - . .|b5 - g5 - d5 - g5 -|a5 - f#5 - d5 - f#5 -|g5 a5 b5 c6 d6 - b5 -|g5 - - - . . . .'},
B:{c:'G G D7 D7 G D7 G G',d:'dance',b:'dance',k:'arp',m:'g5 - . d5 g5 - . d5|g5 d5 g5 b5 d6 - . .|c6 - . a5 c6 - . a5|c6 a5 f#5 a5 d5 - . .|b5 - g5 - d5 - g5 -|a5 - f#5 - d5 - f#5 -|g5 a5 b5 c6 d6 - b5 -|g5 - - - . . . .'},
O:{c:'G',d:'end',b:'end',k:'pad',m:'g5 - - - - - - -'}}},
{id:'elise',pd:1,g:'classic',title:'Für Elise',sub:'Beethoven, 1810',bpm:76,beats:1.5,tpb:6,steps:6,ns:.6,hue:'#d9c2ff',preview:'A',inst:{lead:'triangle',lcut:4200,bass:'triangle',bcut:800},order:'I A B A B A B A O',sec:{
I:{c:'Am E',d:'elise',b:'elise',k:'arp',m:'. . . . . .|. . . . e5 d#5'},
A:{c:'Am Am E Am Am Am E',d:'elise',b:'elise',k:'arp',m:'e5 d#5 e5 b4 d5 c5|a4 - . c4 e4 a4|b4 - . e4 g#4 b4|c5 - . e4 e5 d#5|e5 d#5 e5 b4 d5 c5|a4 - . c4 e4 a4|b4 - . e4 c5 b4'},
B:{c:'Am C G Am E',d:'elise',b:'elise',k:'arp',m:'a4 - . b4 c5 d5|e5 - - g4 f5 e5|d5 - - f4 e5 d5|c5 - - e4 d5 c5|b4 - . . e5 d#5'},
O:{c:'Am',d:'end',b:'end',k:'pad',m:'a4 - - - - -'}}},
{id:'entertainer',pd:1,g:'meme',title:'The Entertainer',sub:'Joplin, 1902',bpm:180,dbpm:90,ns:1.5,hue:'#ffc46b',preview:'A',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'C G7',d:'march',b:'march',k:'stab',m:''},
A:{c:'C C C G7 C C C D7 G',d:'march',b:'march',k:'stab',m:'. . . . . . d5 d#5|e5 c6 - e5 c6 - e5 c6|- - - - c6 d6 d#6 e6|c6 d6 e6 - b5 d6 - c6|- - - - . . d5 d#5|e5 c6 - e5 c6 - e5 c6|- - - - . . a5 g5|f#5 a5 c6 e6 - d6 c6 a5|d6 - - - - - . .'},
B:{c:'C C C G7 C C C D7 G',d:'pop',b:'march',k:'stab',m:'. . . . . . d5 d#5|e5 c6 - e5 c6 - e5 c6|- - - - c6 d6 d#6 e6|c6 d6 e6 - b5 d6 - c6|- - - - . . d5 d#5|e5 c6 - e5 c6 - e5 c6|- - - - . . a5 g5|f#5 a5 c6 e6 - d6 c6 a5|d6 - - - - - . .'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c6 - - - - - - -'}}},
{id:'cucaracha',pd:1,g:'folk',title:'La Cucaracha',sub:'Mexican folk song',bpm:168,hue:'#ff9a3c',preview:'A',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'F C7',d:'dancei',b:'dance',k:'stab',m:''},
A:{c:'F F C7 C7 C7 C7 C7 F',d:'pop',b:'pop',k:'stab',m:'c5 c5 c5 f5 - - a5 -|c5 c5 c5 f5 - - a5 -|f5 - f5 - e5 e5 d5 d5|c5 - - - - - . .|c5 c5 c5 e5 - - g5 -|c5 c5 c5 e5 - - g5 -|c6 - d6 c6 bb5 a5 g5 -|f5 - - - - - . .'},
B:{c:'F F C7 C7 C7 C7 C7 F',d:'dance',b:'dance',k:'arp',m:'c6 c6 c6 f6 - - a6 -|c6 c6 c6 f6 - - a6 -|f6 - f6 - e6 e6 d6 d6|c6 - - - - - . .|c6 c6 c6 e6 - - g6 -|c6 c6 c6 e6 - - g6 -|c7 - d7 c7 bb6 a6 g6 -|f6 - - - - - . .'},
O:{c:'F',d:'end',b:'end',k:'pad',m:'f5 - - - - - - -'}}},
{id:'sailor',pd:1,g:'folk',title:'Drunken Sailor',sub:'Sea shanty',bpm:150,hue:'#6bd0ff',preview:'A',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'Dm C',d:'dancei',b:'dance',k:'stab',m:''},
A:{c:'Dm Dm C C Dm Dm C Dm',d:'pop',b:'pop',k:'stab',m:'a5 - a5 a5 a5 - a5 a5|a5 - d5 - f5 - a5 -|g5 - g5 g5 g5 - g5 g5|g5 - c5 - e5 - g5 -|a5 - a5 a5 a5 - a5 a5|a5 - b5 - c6 - d6 -|c6 - a5 - g5 - e5 -|d5 - - - d5 - - -'},
B:{c:'Dm Dm C C Dm Dm C Dm',d:'dance',b:'dance',k:'arp',m:'a5 - - - a5 - - -|a5 - a5 a5 d5 - f5 a5|g5 - - - g5 - - -|g5 - g5 g5 c5 - e5 g5|a5 - - - a5 - - -|a5 - a5 a5 b5 - c6 d6|c6 - a5 - g5 - e5 -|d5 - - - d5 - - -'},
O:{c:'Dm',d:'end',b:'end',k:'pad',m:'d5 - - - - - - -'}}},
{id:'toccata',pd:1,g:'meme',title:'Toccata and Fugue',sub:'Bach, c.1704',bpm:120,hue:'#b48cff',preview:'B',inst:{lead:'sawtooth',lcut:2400,bass:'sawtooth',bcut:500},order:'A B A B O',sec:{
A:{c:'Dm A7 Dm Dm Dm A7 Dm Dm',d:'none',b:'end',k:'pad',m:'a5 g5 a5 - - - - -|. . g5 f5 e5 d5 c#5 -|- - d5 - - - - -|. . . . . . . .|a4 g4 a4 - - - - -|. . e4 f4 c#4 - - -|d4 - - - - - - -|. . . . . . . .'},
B:{c:'Dm A7 Dm A7 Gm Dm A7 Dm',d:'dnb',b:'dnb',k:'stab',m:'a4 d5 f5 a5 d6 a5 f5 d5|a4 c#5 e5 g5 c#6 g5 e5 c#5|a4 d5 f5 a5 d6 a5 f5 d5|a4 c#5 e5 g5 a5 - - -|bb4 d5 g5 bb5 d6 bb5 g5 d5|a4 d5 f5 a5 d6 a5 f5 d5|e5 g5 a5 c#6 e6 c#6 a5 g5|d5 - - - - - . .'},
O:{c:'Dm',d:'end',b:'end',k:'pad',m:'d4 - - - - - - -'}}},
{id:'funeral',pd:1,g:'meme',title:'Funeral March',sub:'Chopin, 1839',bpm:168,dbpm:84,hue:'#8fa3c7',preview:'A',inst:{lead:'sawtooth',lcut:1800,bass:'sawtooth',bcut:450},order:'I A B A B O',sec:{
I:{c:'Bbm Bbm',d:'dnbi',b:'dnb',k:'pad',m:''},
A:{c:'Bbm Bbm Bbm F7 Bbm Bbm Bbm Bbm',d:'pop',b:'pop',k:'pad',m:'bb4 - - - bb4 - - bb4|bb4 - - - - - - -|db5 - - c5 c5 - - bb4|bb4 - - a4 bb4 - - -|bb4 - - - bb4 - - bb4|bb4 - - - - - - -|db5 - - c5 c5 - - bb4|bb4 - - a4 bb4 - - -'},
B:{c:'Bbm Bbm Bbm F7 Bbm Bbm Bbm Bbm',d:'dnb',b:'dnb',k:'stab',m:'bb5 - - - bb5 - - bb5|bb5 - - - - - - -|db6 - - c6 c6 - - bb5|bb5 - - a5 bb5 - - -|bb5 - - - bb5 - - bb5|bb5 - - - - - - -|db6 - - c6 c6 - - bb5|bb5 - - a5 bb5 - - -'},
O:{c:'Bbm',d:'end',b:'end',k:'pad',m:'bb4 - - - - - - -'}}},
{id:'wewish',pd:1,g:'xmas',title:'We Wish You a Merry Christmas',sub:'English carol, 1500s',bpm:152,beats:3,tpb:6,steps:12,hue:'#ff5468',preview:'B',inst:{lead:'square',lcut:3400,bass:'triangle',bcut:900},order:'I A B C A B O',sec:{
I:{c:'C G7',d:'waltzi',b:'waltz',k:'wz',m:'. . . . . .|. . . . g4 -'},
A:{c:'C F D7 G E7 Am G7 C',d:'waltz',b:'waltz',k:'wz',m:'c5 - c5 d5 c5 b4|a4 - f4 - f4 -|d5 - d5 e5 d5 c5|b4 - g4 - g4 -|e5 - e5 f5 e5 d5|c5 - a4 - g4 g4|a4 - d5 - b4 -|c5 - - - g5 -'},
B:{c:'C F D7 G E7 Am G7 C',d:'waltzx',b:'waltz',k:'arp',m:'c6 - c6 d6 c6 b5|a5 - f5 - f5 -|d6 - d6 e6 d6 c6|b5 - g5 - g5 -|e6 - e6 f6 e6 d6|c6 - a5 - g5 g5|a5 - d6 - b5 -|c6 - - - g4 -'},
C:{c:'C F D7 G E7 Am G7 C',d:'waltzi',b:'waltz',k:'pad',m:'e5 - - - - -|f5 - - - - -|f#5 - - - - -|g5 - - - - -|g#5 - - - - -|a5 - - - - -|b5 - - - - -|c6 - - - g4 -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - -'}}},
{id:'deck',pd:1,g:'xmas',title:'Deck the Halls',sub:'Welsh carol, 1700s',bpm:138,hue:'#38c776',preview:'B',inst:{lead:'square',lcut:3200,bass:'triangle',bcut:900},order:'I A B C B O',sec:{
I:{c:'C G7',d:'popi',b:'pop',k:'pop',m:''},
A:{c:'C C G7 C C C G7 C',d:'pop',b:'pop',k:'pop',m:'g5 - - f5 e5 - d5 -|c5 - d5 - e5 - c5 -|d5 e5 f5 d5 e5 - - d5|c5 - b4 - c5 - - -|g5 - - f5 e5 - d5 -|c5 - d5 - e5 - c5 -|d5 e5 f5 d5 e5 - - d5|c5 - b4 - c5 - - -'},
B:{c:'G7 C D7 G C Am F C',d:'sleigh',b:'pop',k:'stab',m:'d5 - - e5 f5 - d5 -|e5 - - f5 g5 - d5 -|e5 f#5 g5 - a5 b5 c6 -|b5 - a5 - g5 - - -|g5 - - f5 e5 - d5 -|c5 - d5 - e5 - c5 -|a5 a5 a5 a5 g5 - - f5|e5 - d5 - c5 - - -'},
C:{c:'C C G7 C C C G7 C',d:'dance',b:'dance',k:'arp',m:'g5 - - f5 e5 - d5 -|c5 - d5 - e5 - c5 -|d5 e5 f5 d5 e5 - - d5|c5 - b4 - c5 - - -|g5 - - f5 e5 - d5 -|c5 - d5 - e5 - c5 -|d5 e5 f5 d5 e5 - - d5|c5 - b4 - c5 - - -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - - - -'}}},
{id:'carol',pd:1,g:'xmas',title:'Carol of the Bells',sub:'Leontovych, 1914',bpm:168,beats:3,tpb:6,steps:12,hue:'#9fb6ff',preview:'B',inst:{lead:'triangle',lcut:5200,bass:'sawtooth',bcut:600},order:'A B C B C A O',sec:{
A:{c:'Gm Gm/F# Gm/F Gm/E Gm Gm/F# Gm/F Gm/E',d:'waltzi',b:'waltz',k:'pad',m:'bb4 - a4 bb4 g4 -|bb4 - a4 bb4 g4 -|bb4 - a4 bb4 g4 -|bb4 - a4 bb4 g4 -|bb5 - a5 bb5 g5 -|bb5 - a5 bb5 g5 -|bb5 - a5 bb5 g5 -|bb5 - a5 bb5 g5 -'},
B:{c:'Gm Gm/F# Gm/F Gm/E Cm Bb Ab D',d:'waltz',b:'waltz',k:'wz',m:'d6 - c6 d6 bb5 -|d6 - c6 d6 bb5 -|d6 - c6 d6 bb5 -|d6 - c6 d6 bb5 -|g5 - f5 g5 eb5 -|f5 - eb5 f5 d5 -|eb5 - d5 eb5 c5 -|d5 - - - - -'},
C:{c:'Gm Cm D Gm Gm Cm D Gm',d:'waltzx',b:'waltz',k:'arp',m:'g5 g5 g5 f5 eb5 d5|c5 c5 c5 bb4 a4 g4|a4 a4 a4 bb4 c5 a4|g4 - - - d5 -|g5 g5 g5 f5 eb5 d5|c5 c5 c5 bb4 a4 g4|a4 a4 a4 bb4 c5 a4|g4 - - - - -'},
O:{c:'Gm',d:'end',b:'end',k:'pad',m:'g4 - - - - -'}}},
{id:'silent',pd:1,g:'xmas',title:'Silent Night',sub:'Gruber, 1818',bpm:126,beats:3,tpb:6,steps:12,hue:'#86a9ff',preview:'A',inst:{lead:'triangle',lcut:4200,bass:'triangle',bcut:700},order:'I A B A O',sec:{
I:{c:'C G7',d:'sixi',b:'six',k:'pad',m:''},
A:{c:'C C G7 C F C F C G7 C G7 C',d:'sixi',b:'six',k:'arp',m:'g5 a5 g5 e5 - -|g5 a5 g5 e5 - -|d6 - d6 b5 - -|c6 - c6 g5 - -|a5 - a5 c6 b5 a5|g5 a5 g5 e5 - -|a5 - a5 c6 b5 a5|g5 a5 g5 e5 - -|d6 - d6 f6 d6 b5|c6 - - e6 - -|c6 g5 e5 g5 f5 d5|c5 - - - - -'},
B:{c:'C C G7 C F C F C G7 C G7 C',d:'six',b:'six',k:'six',m:'g5 a5 g5 e5 - -|g5 a5 g5 e5 - -|d6 - d6 b5 - -|c6 - c6 g5 - -|a5 - a5 c6 b5 a5|g5 a5 g5 e5 - -|a5 - a5 c6 b5 a5|g5 a5 g5 e5 - -|d6 - d6 f6 d6 b5|c6 - - e6 - -|c6 g5 e5 g5 f5 d5|c5 - - - - -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - -'}}},
{id:'auld',pd:1,g:'xmas',title:'Auld Lang Syne',sub:'Scottish song, 1788',bpm:120,hue:'#ffcf3f',preview:'B',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'C G7',d:'popi',b:'pop',k:'pad',m:'. . . . . . . .|. . . . . . g4 -'},
A:{c:'C G7 C F C G7 Am C',d:'pop',b:'pop',k:'stab',m:'c5 - - b4 c5 - e5 -|d5 - - c5 d5 - e5 -|c5 - - c5 e5 - g5 -|a5 - - - - - a5 -|g5 - - e5 e5 - c5 -|d5 - - c5 d5 - e5 -|c5 - - a4 a4 - g4 -|c5 - - - - - a5 -'},
B:{c:'C G7 C F C G7 Am C',d:'dance',b:'dance',k:'arp',m:'g5 - - e5 e5 - c5 -|d5 - - c5 d5 - a5 -|g5 - - e5 e5 - g5 -|a5 - - - - - c6 -|g5 - - e5 e5 - c5 -|d5 - - c5 d5 - e5 -|c5 - - a4 a4 - g4 -|c5 - - - - - g4 -'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - - - -'}}},
{id:'swan',pd:1,g:'stage',title:'Swan Lake',sub:'Tchaikovsky, 1876',bpm:132,hue:'#c3c9ff',preview:'B',inst:{lead:'sawtooth',lcut:2200,bass:'sawtooth',bcut:500},order:'I A B C B O',sec:{
I:{c:'Bm F#',d:'none',b:'lull',k:'pad',m:''},
A:{c:'Bm Bm Bm G Bm G Bm F#',d:'lull',b:'lull',k:'pad',m:'f#5 - - - - - - -|b4 - c#5 - d5 - e5 -|f#5 - - - - - d5 -|f#5 - - - - - d5 -|f#5 - - - - - b4 -|d5 - b4 - g4 - d5 -|b4 - - - - - - -|. . . . . . . .'},
B:{c:'Bm Bm Bm G Bm G Bm F#',d:'dnb',b:'dnb',k:'stab',m:'f#6 - - - - - - -|b5 - c#6 - d6 - e6 -|f#6 - - - - - d6 -|f#6 - - - - - d6 -|f#6 - - - - - b5 -|d6 - b5 - g5 - d6 -|b5 - - - - - - -|. . . . f#5 g5 a5 a#5'},
C:{c:'Em Bm F# Bm Em Bm C# F#',d:'pop',b:'pop',k:'arp',m:'e5 - f#5 - g5 - a5 -|b5 - - - f#5 - - -|e5 - d5 - c#5 - d5 -|b4 - - - - - - -|e5 - f#5 - g5 - a5 -|b5 - - - d6 - - -|c#6 - b5 - a#5 - b5 -|c#6 - - - - - - -'},
O:{c:'Bm',d:'end',b:'end',k:'pad',m:'b4 - - - - - - -'}}},
{id:'susanna',pd:1,g:'folk',title:'Oh! Susanna',sub:'Stephen Foster, 1848',bpm:152,hue:'#ffa64d',preview:'B',inst:{lead:'square',lcut:3000,bass:'triangle',bcut:800},order:'I A B A B O',sec:{
I:{c:'C G7',d:'dancei',b:'dance',k:'stab',m:'. . . . . . . .|. . . . . . c5 d5'},
A:{c:'C G7 C C C G7 C C',d:'pop',b:'pop',k:'stab',m:'e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 c5 d5 - c5 d5|e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 d5 c5 - c5 d5|e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 c5 d5 - c5 d5|e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 d5 c5 - - -'},
B:{c:'F C C G7 F C C G7',d:'dance',b:'dance',k:'arp',m:'f5 - f5 - a5 - a5 -|g5 - g5 e5 c5 - d5 -|e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 d5 c5 - c5 d5|f5 - f5 - a5 - a5 -|g5 - g5 e5 c5 - d5 -|e5 g5 g5 a5 g5 e5 c5 d5|e5 e5 d5 d5 c5 - c5 d5'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - - - -'}}},
{id:'sakura',pd:1,g:'japan',title:'Sakura Sakura',sub:'Japanese folk song, Edo era',bpm:132,hue:'#ffa8cf',preview:'B',inst:{lead:'triangle',lcut:4400,bass:'triangle',bcut:700},order:'I A B O',sec:{
I:{c:'Am Esus4',d:'none',b:'lull',k:'arp',m:''},
A:{c:'Am Am Am F Am Esus4 Am F Am Esus4 Am Am F Esus4',d:'lull',b:'lull',k:'arp',m:'a5 - a5 - b5 - - -|a5 - a5 - b5 - - -|a5 - b5 - c6 - b5 -|a5 - b5 a5 f5 - - -|e5 - c5 - e5 - f5 -|e5 - e5 c5 b4 - - -|a5 - b5 - c6 - b5 -|a5 - b5 a5 f5 - - -|e5 - c5 - e5 - f5 -|e5 - e5 c5 b4 - - -|a5 - a5 - b5 - - -|a5 - a5 - b5 - - -|e5 - f5 - b5 a5 f5 -|e5 - - - - - - -'},
B:{c:'Am Am Am F Am Esus4 Am F Am Esus4 Am Am F Esus4',d:'taiko',b:'taiko',k:'stab',m:'a5 - a5 - b5 - - -|a5 - a5 - b5 - - -|a5 - b5 - c6 - b5 -|a5 - b5 a5 f5 - - -|e5 - c5 - e5 - f5 -|e5 - e5 c5 b4 - - -|a5 - b5 - c6 - b5 -|a5 - b5 a5 f5 - - -|e5 - c5 - e5 - f5 -|e5 - e5 c5 b4 - - -|a5 - a5 - b5 - - -|a5 - a5 - b5 - - -|e5 - f5 - b5 a5 f5 -|e5 - - - - - - -'},
O:{c:'Esus4',d:'end',b:'end',k:'pad',m:'e5 - - - - - - -'}}},
{id:'bumblebee',pd:1,g:'meme',title:'Flight of the Bumblebee',sub:'Rimsky-Korsakov, 1900',bpm:320,dbpm:160,ns:2.2,hue:'#ffcc1f',preview:'A',inst:{lead:'sawtooth',lcut:2600,bass:'sawtooth',bcut:600},order:'I A B C A B C A B O',sec:{
I:{c:'Am E7',d:'dnbi',b:'dnb',k:'stab',m:''},
A:{c:'Am Am E7 E7 Am Am E7 Am',d:'dnb',b:'dnb',k:'stab',m:'e6 d#6 d6 c#6 d6 c#6 c6 b5|c6 b5 a#5 a5 g#5 g5 f#5 f5|e5 f5 e5 d#5 e5 f5 f#5 g5|g#5 a5 g#5 g5 g#5 a5 a#5 b5|e6 d#6 d6 c#6 d6 c#6 c6 b5|c6 b5 a#5 a5 g#5 g5 f#5 f5|e5 f5 e5 d#5 d5 c#5 c5 b4|a4 - - - . . . .'},
B:{c:'Dm Dm A7 A7 Am Am E7 Am',d:'dnb',b:'dnb',k:'arp',m:'a5 g#5 g5 f#5 g5 f#5 f5 e5|f5 e5 d#5 d5 c#5 c5 b4 a#4|a4 a#4 a4 g#4 a4 a#4 b4 c5|c#5 d5 c#5 c5 c#5 d5 d#5 e5|e6 d#6 d6 c#6 d6 c#6 c6 b5|c6 b5 a#5 a5 g#5 g5 f#5 f5|e5 f5 e5 d#5 d5 c#5 c5 b4|a4 - - - . . . .'},
C:{c:'Am Am Am Am Dm Am E7 E7',d:'pop',b:'pop',k:'pad',m:'a4 - - - e5 - - -|a5 - - - g#5 - - -|g5 - - - f#5 - - -|f5 - - - e5 - - -|d5 - - - c5 - - -|b4 - - - c5 - - -|d5 - - - d#5 - - -|e5 - - - - - - -'},
O:{c:'Am',d:'end',b:'end',k:'pad',m:'a4 - - - - - - -'}}},
{id:'morning',pd:1,g:'stage',title:'Morning Mood',sub:'Grieg, 1875',bpm:150,beats:3,tpb:6,steps:12,hue:'#ffb86b',preview:'A',inst:{lead:'triangle',lcut:4600,bass:'triangle',bcut:800},order:'I A B C A B O',sec:{
I:{c:'C G',d:'sixi',b:'six',k:'pad',m:''},
A:{c:'C G G C Am C C C',d:'six',b:'six',k:'arp',m:'g5 - e5 d5 - c5|d5 - e5 g5 - e5|d5 - c5 d5 e5 d5|e5 - g5 e5 - g5|a5 - e5 a5 - g5|e5 - d5 c5 - -|c5 - - - - -|. . . . . .'},
B:{c:'E B B E C#m E E G',d:'six',b:'six',k:'arp',m:'b5 - g#5 f#5 - e5|f#5 - g#5 b5 - g#5|f#5 - e5 f#5 g#5 f#5|g#5 - b5 g#5 - b5|c#6 - g#5 c#6 - b5|g#5 - f#5 e5 - -|e5 - - - - -|. . . . . .'},
C:{c:'C G G C Am C C C',d:'sixi',b:'six',k:'pad',m:'g4 - e4 d4 - c4|d4 - e4 g4 - e4|d4 - c4 d4 e4 d4|e4 - g4 e4 - g4|a4 - e4 a4 - g4|e4 - d4 c4 - -|c4 - - - - -|. . . . . .'},
O:{c:'C',d:'end',b:'end',k:'pad',m:'c5 - - - - -'}}}];

