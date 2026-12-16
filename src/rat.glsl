precision highp float;
uniform float T,Y,B,A,E,S,R,F,Z,N,G,H,K,J,Q,P,O,W;
uniform vec3 FC,SC,NC,EC;
varying vec2 v;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float el(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float rc(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec3 loc(vec3 p){p.y-=B;p.x-=O;p.xz=rot(Y)*p.xz;p.yz=rot(P)*p.yz;return p;}
vec3 wld(vec3 l){l.yz=rot(-P)*l.yz;l.xz=rot(-Y)*l.xz;l.y+=B;l.x+=O;return l;}
float hy(){return .3-.1*S;}
vec2 map(vec3 w){
  vec3 p=loc(w),q=p;q.x=abs(q.x);float h=hy();
  float d=smin(smin(el(p-vec3(0,0,-.15),vec3(.55*F,.47*F,.72)),el(p-vec3(0,h,.47),vec3(.37,.33,.4)),.16),el(p-vec3(0,h-.07,.8),vec3(.19,.16,.25)),.1);
  vec2 r=vec2(d,1.);
  r=U(r,vec2(length(p-vec3(0,h-.04,1.04))-.068,2.));
  vec3 ep=q-vec3(.155,h+.1,.77);
  float ey=E<.5?length(ep)-.064:E<1.5?el(ep-vec3(0,.025,.01),vec3(.075,.024,.05)):el(ep+vec3(0,.015,0),vec3(.052,.06,.05));
  r=U(r,vec2(ey,3.));
  vec3 a=q-vec3(.19,h+.24,.33);a.xy=rot(A)*a.xy;
  r=U(r,vec2(el(a-vec3(.09,.19,0)*Z,vec3(.25,.25,.055)*Z),1.));
  r=U(r,vec2(el(a-vec3(.09,.19,.04)*Z,vec3(.17,.17,.03)*Z),2.));
  float sd=p.x>0.?1.:-1.,ph=T*15.+sd*1.6;
  float ft=min(el(q-vec3(.24*F,-.45+R*.07*max(0.,cos(ph)),.3+R*.15*sin(ph)),vec3(.12,.06,.17)),el(q-vec3(.3*F,-.44+R*.07*max(0.,-cos(ph)),-.45-R*.15*sin(ph)),vec3(.13,.06,.19)));
  r=U(r,vec2(ft,2.));
  float wg=sin(T*3.)*.16+R*sin(T*15.)*.12;
  vec3 tc=p-vec3(wg*.25,-.1,-1.1);
  r=U(r,vec2(min(cap(p,vec3(0,-.28,-.8),vec3(wg*.12,-.3,-.98),.05),max(length(vec2(length(tc.yz)-.17,tc.x))-.045,-(tc.y+tc.z*.2)-.18)),2.));
  if(N>.5){vec3 tp=vec3(.16,1.2,-.26);r=U(r,vec2(cap(p,vec3(.07,.4,-.1),tp,.024),5.));r=U(r,vec2(length(p-tp)-.095,6.));}
  /* neck pieces with a shape (scarves are painted in main) */
  if(abs(Q-3.)<.5)r=U(r,vec2(length(p-vec3(0,h-.37,.66))-.07,9.));
  if(abs(Q-7.)<.5){vec3 bq=p-vec3(0,h-.36,.69);vec3 bb=vec3(abs(bq.x),bq.yz);bb.xy=rot(.25)*bb.xy;r=U(r,vec2(min(el(bb-vec3(.08,0,0),vec3(.08,.055,.035)),length(bq)-.038),10.));}
  if(abs(Q-8.)<.5)r=U(r,vec2(min(rc(p,vec3(0,h-.4,.66),vec3(0,h-.62,.47),.035,.06),length(p-vec3(0,h-.37,.67))-.045),7.));
  if(abs(Q-10.)<.5)r=U(r,vec2(el(p-vec3(0,h-.52,.6),vec3(.09,.09,.025)),9.));
  vec3 hp=p-vec3(0,h,.47);
  if(H>.5){
    if(H<1.5){
      float br=el(hp-vec3(0,.25,-.02),vec3(.34,.09,.37));
      float cn=min(rc(hp,vec3(0,.3,-.02),vec3(0,.58,-.16),.28,.13),rc(hp,vec3(0,.58,-.16),vec3(.05,.6,-.46),.13,.045));
      r=U(r,vec2(cn,7.));r=U(r,vec2(min(br,length(hp-vec3(.06,.57,-.53))-.09),8.));
    }else if(H<2.5){
      float bn=max(el(hp-vec3(0,.1,0),vec3(.4,.37,.43)),.13-hp.y);
      r=U(r,vec2(min(bn,el(hp-vec3(0,.15,0),vec3(.415,.07,.445))),13.));r=U(r,vec2(length(hp-vec3(0,.49,-.02))-.1,8.));
    }else if(H<3.5){
      vec3 b=hp;float bd=max(max(abs(length(b.xy-vec2(0,.02))-.44)-.035,abs(b.z)-.05),-b.y-.02);
      r=U(r,vec2(bd,14.));r=U(r,vec2(el(q-vec3(.43,h-.01,.47),vec3(.08,.15,.15)),15.));
    }else if(H<4.5){
      vec3 c=hp-vec3(0,.37,-.02);float ring=max(abs(length(c.xz)-.17)-.028,abs(c.y)-.07);
      for(int i=0;i<5;i++){float an=float(i)*1.2566+T*.6;ring=min(ring,length(c-vec3(cos(an)*.17,.11,sin(an)*.17))-.045);}
      r=U(r,vec2(ring,9.));
    }else if(H<5.5){
      vec3 bq=hp-vec3(0,.3,.1);bq.x=abs(bq.x);bq.xy=rot(-.35)*bq.xy;
      r=U(r,vec2(min(el(bq-vec3(.12,0,0),vec3(.12,.08,.05)),length(hp-vec3(0,.3,.1))-.05),7.));
    }else if(H<6.5){
      vec3 aq=vec3(abs(hp.x),hp.y,hp.z);
      float an=min(min(cap(aq,vec3(.12,.26,-.05),vec3(.26,.64,-.12),.038),cap(aq,vec3(.2,.47,-.09),vec3(.08,.64,-.02),.03)),cap(aq,vec3(.24,.56,-.11),vec3(.4,.68,-.05),.028));
      r=U(r,vec2(an,12.));
    }else if(H<7.5){
      r=U(r,vec2(rc(hp,vec3(0,.24,-.02),vec3(.03,.8,-.1),.22,.012),16.));r=U(r,vec2(length(hp-vec3(.03,.82,-.1))-.07,14.));
    }else if(H<8.5){
      vec2 rq=vec2(length(hp.xz-vec2(0,-.02)),hp.y);
      r=U(r,vec2(min(max(rq.x-.37,abs(rq.y-.28)-.02)-.008,max(rq.x-.21,abs(rq.y-.5)-.21)-.01),20.));
      r=U(r,vec2(max(rq.x-.222,abs(rq.y-.36)-.045),7.));
    }else if(H<9.5){
      r=U(r,vec2(min(max(el(hp-vec3(0,.1,0),vec3(.39,.36,.42)),.17-hp.y),max(el(hp-vec3(0,.2,.3),vec3(.28,.03,.3)),.08-hp.z)),15.));
      r=U(r,vec2(length(hp-vec3(0,.46,-.01))-.045,14.));
    }else if(H<10.5){
      vec3 c=hp-vec3(0,.8,-.04);r=U(r,vec2(length(vec2(length(c.xz)-.21,c.y))-.034,21.));
    }else{
      vec3 f=hp-vec3(-.31,.27,.14);f.xz=rot(-.6)*f.xz;float fp=1e3;
      for(int i=0;i<5;i++){float an=float(i)*1.2566;fp=min(fp,el(f-vec3(0,cos(an),sin(an))*.11,vec3(.04,.075,.075)));}
      r=U(r,vec2(fp,22.));r=U(r,vec2(length(f+vec3(.02,0,0))-.065,9.));
    }
  }
  if(K>.5){
    vec3 lq=q-vec3(.15,h+.11,.865);
    float tb=min(cap(p,vec3(-.06,h+.14,.9),vec3(.06,h+.14,.9),.016),cap(q,vec3(.245,h+.13,.83),vec3(.31,h+.14,.5),.016));
    if(K<2.5){
      r=U(r,vec2(min(el(lq,vec3(.108,.078,.03)),tb),10.));
      if(K>1.5)r=U(r,vec2(cap(p,vec3(.06,h-.17,.94),vec3(.27,h-.23,1.13),.024),8.));
    }else if(K<3.5){
      vec3 gq=q-vec3(.15,h+.11,.875);
      r=U(r,vec2(min(length(vec2(length(gq.xy)-.088,gq.z))-.014,cap(p,vec3(-.065,h+.13,.9),vec3(.065,h+.13,.9),.012)),10.));
    }else if(K<4.5){
      r=U(r,vec2(max(max(abs(lq.x)-.098,abs(lq.y)-.058),abs(lq.z)-.022)-.012,17.));
      r=U(r,vec2(min(tb,max(max(abs(lq.x)-.122,abs(lq.y)-.082),abs(lq.z+.014)-.014)-.008),14.));
    }else if(K<5.5){
      vec3 hq=vec3(abs(lq.x),lq.yz);
      r=U(r,vec2(min(el(hq-vec3(.048,.022,0),vec3(.062,.056,.026)),cap(hq,vec3(.05,.01,0),vec3(0,-.08,0),.034)),18.));
      r=U(r,vec2(tb,10.));
    }else if(K<6.5){
      vec3 gq=p-vec3(-.15,h+.11,.875);
      r=U(r,vec2(min(length(vec2(length(gq.xy)-.09,gq.z))-.018,cap(p,vec3(-.235,h+.06,.86),vec3(-.34,h-.22,.6),.009)),9.));
    }else if(K<7.5){
      r=U(r,vec2(min(cap(q,vec3(.02,h-.13,1.03),vec3(.15,h-.11,.96),.034),length(q-vec3(.175,h-.065,.935))-.032),19.));
    }else if(K<8.5){
    }else if(K<9.5){
      r=U(r,vec2(min(el(p-vec3(-.155,h+.1,.85),vec3(.098,.088,.03)),min(cap(p,vec3(-.11,h+.17,.86),vec3(.12,h+.36,.66),.015),cap(p,vec3(-.24,h+.09,.81),vec3(-.37,h+.1,.47),.015))),10.));
    }else if(K<10.5){
      r=U(r,vec2(el(p-vec3(0,h+.11,.84),vec3(.31,.08,.07)),6.));
    }else{
      r=U(r,vec2(length(p-vec3(0,h-.04,1.05))-.1,7.));
    }
  }
  return r;
}
vec3 nor(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
void main(){
  vec2 uv=v*2.-1.;
  vec3 ro=vec3(0,.5,5.4),ww=normalize(vec3(0,.36,0)-ro),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww),rd=normalize(uv.x*uu+uv.y*vv+3.9*ww);
  float t=2.;vec2 h=vec2(1);
  for(int i=0;i<90;i++){h=map(ro+rd*t);if(h.x<.0015||t>9.)break;t+=h.x*.9;}
  if(t>9.){
    float tg=(-.52-ro.y)/rd.y;vec3 g=ro+rd*tg;float sh=.3*smoothstep(1.,.15,length((g.xz-vec2(O,0))*vec2(.95,.6)-vec2(0,-.1)))*(1.-clamp(B*2.2,0.,.7));
    float sm=0.;
    if(K>1.5){
      vec3 tw=wld(vec3(.29,hy()-.24,1.15))-ro;vec2 tu=vec2(dot(tw,uu),dot(tw,vv))*3.9/dot(tw,ww);
      for(int i=0;i<4;i++){float ag=fract(T*.45+float(i)*.25);vec2 c=tu+vec2(.035*sin(T*1.7+float(i)*2.1)+ag*.06,ag*.42);sm+=smoothstep(.03+ag*.07,0.,length(uv-c))*(1.-ag)*.5;}
      sm=min(sm,.7);
    }
    gl_FragColor=vec4(vec3(.9)*sm,sh+sm);return;
  }
  vec3 p=ro+rd*t,n=nor(p),l=loc(p),c;float m=h.y,hh=hy(),em=0.,spk=.18;
  if(m<1.5){
    c=FC;vec3 bc=mix(FC,vec3(1.),.42);
    float bl=smoothstep(-.02,-.18,l.y-.18*l.z)*step(-.5,l.z);c=mix(c,bc,bl*.85);c=mix(c,bc,smoothstep(.78,.95,l.z)*.7);
    if(W>.5){vec2 f=abs(fract(vec2(l.y*4.2,l.z*3.2+.5))-.5);c=mix(vec3(.76,.81,.9),vec3(.28,.32,.4),smoothstep(.465,.49,max(f.x,f.y)));spk=1.7;if(length(l-vec3(0,hh-.62,.86))<.07){c=vec3(1.,.25,.2);em=.6+.4*sin(T*6.);}}
    if(abs(K-8.)<.5)c=mix(c,vec3(1.,.42,.55),smoothstep(.08,.03,length(vec3(abs(l.x),l.y,l.z)-vec3(.21,hh-.05,.8)))*.85);
    if(J>.5&&l.z<.2&&l.z>-.68&&l.y>-.38){
      if(J<1.5)c=SC*(l.y<-.33?.8:1.);
      else if(J<2.5){c=vec3(.86,.09,.13);if(l.z>.1||l.z<-.6||l.y<-.3)c=vec3(.97);else if(abs(l.z+.18)<.05){c=vec3(.05);if(abs(l.x)<.09&&l.y>.25){c=vec3(1.,.78,.2);spk=1.;}}}
      else if(J<3.5)c=mod(floor((l.z+2.)*11.),2.)<1.?SC:vec3(.97);
      else c=mix(.5+.5*cos(6.283*(l.z*.9+vec3(0,.33,.67))),vec3(1.),.25);
      m=4.5;
    }
    float cb=dot(l-vec3(0,hh-.12,.27),normalize(vec3(0,.5,1.)));
    if(Q>.5&&abs(Q-7.)>.5&&abs(cb)<(Q<1.5||abs(Q-6.)<.5?.075:.045)&&l.y>hh-.62&&length(l.xy-vec2(0,hh-.1))<.62){
      c=NC;m=4.;
      if(abs(Q-6.)<.5)c=mod(floor((l.x*1.3+l.y)*13.),2.)<1.?NC:vec3(.97);
      else if(abs(Q-9.)<.5){c=vec3(.97,.95,.9)*(.72+.28*cos(atan(l.x,l.y-hh+.1)*46.));spk=1.3;}
      else if(abs(Q-11.)<.5){c=vec3(1.,.76,.18)*(.8+.2*cos(atan(l.x,l.y-hh+.1)*60.));spk=1.3;}
    }
  }
  else if(m<2.5){c=W>.5?vec3(1.,.55,.15):vec3(1.,.48,.64);if(W>.5)spk=1.4;if(H>5.5&&H<6.5&&length(l-vec3(0,hh-.04,1.04))<.09){c=vec3(1.,.12,.1);em=.6;}}
  else if(m<3.5){c=EC;spk=1.;if(G>.5)em=.9;}
  else if(m<4.5)c=NC;
  else if(m<5.5)c=vec3(.95);
  else if(m<6.5){c=vec3(.25,.6,1.);em=1.;}
  else if(m<7.5)c=vec3(.9,.1,.14);
  else if(m<8.5){c=vec3(.97);if(K>1.5){float dt=length(l-vec3(.27,hh-.23,1.13));if(dt<.045){c=vec3(1.,.35,.05);em=.8+.4*sin(T*5.);}else if(length(l-vec3(.06,hh-.17,.94))<.1&&l.z>.95)c=vec3(.85,.55,.3);}}
  else if(m<9.5){c=vec3(1.,.76,.18);spk=1.2;}
  else if(m<10.5){c=vec3(.04,.04,.07);spk=1.4;}
  else if(m<12.5)c=vec3(.55,.35,.18);
  else if(m<13.5)c=vec3(.12,.58,.52)*(.85+.15*sin(l.y*70.));
  else if(m<14.5)c=vec3(.95);
  else if(m<15.5)c=vec3(0.,.32,1.);
  else if(m<16.5)c=mod(floor(l.y*16.),2.)<1.?vec3(1.,.45,.62):vec3(1.,.82,.25);
  else if(m<17.5){c=l.x>0.?vec3(.95,.12,.15):vec3(.1,.45,1.);spk=1.4;em=.25;}
  else if(m<18.5){c=vec3(1.,.3,.55);spk=1.4;}
  else if(m<19.5)c=vec3(.32,.2,.12);
  else if(m<20.5){c=vec3(.08,.08,.11);spk=.8;}
  else if(m<21.5){c=vec3(1.,.86,.4);em=.55;spk=1.2;}
  else c=vec3(1.,.82,.9);
  vec3 L=normalize(vec3(-.55,.85,.75));
  float df=clamp(dot(n,L)*.6+.4,0.,1.),occ=0.,sc=1.;
  for(int i=0;i<4;i++){float k=.03+.08*float(i);occ+=(k-map(p+n*k).x)*sc;sc*=.8;}
  occ=clamp(1.-1.6*occ,0.,1.);
  float rim=pow(1.-clamp(dot(n,-rd),0.,1.),3.),sp=pow(max(dot(reflect(-L,n),-rd),0.),24.);
  vec3 col=c*(.3+.9*df*df)*(.45+.55*occ)+rim*vec3(.35,.5,1.)*.45+sp*spk*.7;
  col=mix(col,c*1.25,em);
  if(m>5.5&&m<6.5)col=(W>.5?vec3(1.,.2,.15):vec3(.25,.6,1.))*(1.15+.45*sin(T*(W>.5?9.:6.)))+sp;
  gl_FragColor=vec4(col,1);
}
