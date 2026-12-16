const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* 1MBgame runs entries in a sandbox with an opaque origin, so localStorage throws there: keep an in-memory copy */
let STORE=false;try{localStorage.setItem('mb.t','1');localStorage.removeItem('mb.t');STORE=true}catch(e){}
const MEM={};
const LS={get(k,d){if(k in MEM)return MEM[k];try{const v=localStorage.getItem('mb.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){MEM[k]=v;try{localStorage.setItem('mb.'+k,JSON.stringify(v))}catch(e){}}};
const D0=new Date(),SEASON=D0.getMonth()==11||(D0.getMonth()==0&&D0.getDate()<=6);
let scr='title',theme=LS.get('theme2',SEASON?'xmas':'normal'),bgm=LS.get('bgm',true),se=LS.get('se',true),hitv=LS.get('hitv',100),rev=LS.get('rev',true),hitSnd=LS.get('hit','tamb').replace('drum','snare'),speed=LS.get('speed',3),off=LS.get('off',0),diff=LS.get('diff','normal'),instm=LS.get('inst','real');
let favs=new Set(LS.get('favs',[])),recent=LS.get('recent',[]),plays=LS.get('plays',{}),sortMode=LS.get('sort','level')=='bpm'?'bpm':'level',cat='all',tab='lib',query='';
const cap=s=>s[0].toUpperCase()+s.slice(1).toLowerCase();
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const rankOf=s=>s>=990000?'S+':s>=950000?'S':s>=900000?'A':s>=800000?'B':s>=700000?'C':'D';
const DCOL={easy:'#2fbf6b',normal:'#2f7bff',hard:'#e0264f'};
